import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import * as SkeletonUtils from 'three/examples/jsm/utils/SkeletonUtils.js';

export type Punk3DAnimState = 'idle' | 'walk' | 'attack' | 'hit' | 'ko';

/**
 * Skeletal 3D Street Punk controller for Career Mode Wave 1+.
 * - Loads official CC0 Quaternius Universal Base Character (styled with 13 volumetric Street Punk
 *   outfit primitives + Hair_SimpleParted + 3D scarf/pocket/cuff accents) via GLTFLoader.
 * - Loads official CC0 Quaternius Universal Animation Library (UAL1_Standard.glb in-place clips).
 * - Clones each enemy instance via SkeletonUtils.clone with its own independent THREE.AnimationMixer.
 * - Provides a volumetric articulated 3D procedural fallback (also driven by its own AnimationMixer)
 *   before async GLTF resolution or in headless test environments.
 */
export class Punk3DController {
  public static readonly CHARACTER_GLTF_PATH = '/assets/enemies/punk_3d/punk_character.gltf';
  public static readonly HAIR_GLTF_PATH = '/assets/enemies/punk_3d/Hair_SimpleParted.gltf';
  public static readonly ANIM_GLB_PATH = '/assets/enemies/punk_3d/UAL1_Standard.glb';

  private static loader: GLTFLoader = new GLTFLoader();
  private static templateScene: THREE.Group | null = null;
  private static sharedClips: Map<string, THREE.AnimationClip> = new Map();
  private static preloadPromise: Promise<boolean> | null = null;
  private static fabricTexture: THREE.CanvasTexture | null = null;
  private static sharedFallbackGeos: {
    torso: THREE.BoxGeometry;
    scarf: THREE.TorusGeometry;
    head: THREE.SphereGeometry;
    hair: THREE.ConeGeometry;
    sleeveL: THREE.CylinderGeometry;
    upperSleeveR: THREE.CylinderGeometry;
    bareForearmR: THREE.CylinderGeometry;
    pant: THREE.CylinderGeometry;
    shoe: THREE.BoxGeometry;
  } | null = null;
  private static sharedFallbackClips: Map<string, { clip: THREE.AnimationClip; loop: boolean }> | null = null;

  public readonly root: THREE.Group;
  public mixer: THREE.AnimationMixer;
  public currentState: Punk3DAnimState = 'idle';
  public currentYaw: number = -Math.PI * 0.5;
  public targetYaw: number = -Math.PI * 0.5;
  public isUsingGLTF: boolean = false;

  private modelContainer: THREE.Group;
  private actions: Map<string, THREE.AnimationAction> = new Map();
  private activeAction: THREE.AnimationAction | null = null;
  private attackAlternate: number = 0;
  private guardBones: {
    upperArmL?: THREE.Object3D;
    lowerArmL?: THREE.Object3D;
    upperArmR?: THREE.Object3D;
    lowerArmR?: THREE.Object3D;
    spine?: THREE.Object3D;
  } = {};
  private tintMaterials: { mat: THREE.MeshStandardMaterial; baseColor: THREE.Color }[] = [];
  private isHitFlashing: boolean = false;
  private disposed: boolean = false;

  constructor(initialFacing: 1 | -1 = -1) {
    this.root = new THREE.Group();
    this.root.name = 'punk_3d_root';

    this.currentYaw = initialFacing === 1 ? Math.PI * 0.5 : -Math.PI * 0.5;
    this.targetYaw = this.currentYaw;

    this.modelContainer = new THREE.Group();
    this.modelContainer.name = 'punk_3d_model_container';
    this.modelContainer.rotation.y = this.currentYaw;
    this.root.add(this.modelContainer);

    // If official Quaternius GLTF template is already preloaded, clone directly without temporary fallback churn
    if (Punk3DController.templateScene && Punk3DController.sharedClips.size > 0) {
      this.mixer = new THREE.AnimationMixer(this.modelContainer);
      this.upgradeToClonedGLTF();
      return;
    }

    // Otherwise build volumetric articulated 3D fallback using shared static geometries & clips
    const fallbackGroup = this.buildVolumetricFallbackPunk();
    this.modelContainer.add(fallbackGroup);
    this.mixer = new THREE.AnimationMixer(fallbackGroup);
    this.setupFallbackClips(fallbackGroup);
    this.playState('idle', true);

    // Upgrade to official Quaternius GLTF + SkeletonUtils.clone as soon as loaded
    if (typeof document !== 'undefined' && typeof document.createElementNS === 'function') {
      Punk3DController.preloadAssets().then((ready) => {
        if (ready && !this.disposed && !this.isUsingGLTF) {
          this.upgradeToClonedGLTF();
        }
      });
    }
  }

  public static preloadAssets(): Promise<boolean> {
    if (this.templateScene && this.sharedClips.size > 0) {
      return Promise.resolve(true);
    }
    if (this.preloadPromise) {
      return this.preloadPromise;
    }
    if (typeof document === 'undefined' || typeof document.createElementNS !== 'function') {
      return Promise.resolve(false);
    }

    this.preloadPromise = new Promise<boolean>(async (resolve) => {
      try {
        const [charGltf, hairGltf, animGltf] = await Promise.all([
          this.loadGLTF(this.CHARACTER_GLTF_PATH),
          this.loadGLTF(this.HAIR_GLTF_PATH),
          this.loadGLTF(this.ANIM_GLB_PATH)
        ]);

        const baseScene = charGltf.scene as THREE.Group;
        baseScene.updateMatrixWorld(true);

        // Attach official Quaternius 3D hair + spiky golden punk crown & sculpted 3D outfit details to skeleton bones
        this.decorateTemplateWith3DPunkDetails(baseScene, hairGltf.scene as THREE.Group);

        this.templateScene = baseScene;

        for (const clip of animGltf.animations || []) {
          this.sharedClips.set(clip.name, clip);
        }

        resolve(true);
      } catch (err) {
        console.warn('[Punk3DController] GLTF load failed, retaining volumetric articulated 3D fallback:', err);
        resolve(false);
      }
    });

    return this.preloadPromise;
  }

  private static loadGLTF(url: string): Promise<any> {
    return new Promise((resolve, reject) => {
      this.loader.load(url, (gltf) => resolve(gltf), undefined, (err) => reject(err));
    });
  }

  private static getFabricBumpTexture(): THREE.CanvasTexture | null {
    if (typeof document === 'undefined' || typeof document.createElementNS !== 'function') return null;
    if (this.fabricTexture) return this.fabricTexture;

    const c = document.createElement('canvas');
    c.width = 64;
    c.height = 64;
    const ctx = c.getContext('2d')!;
    ctx.fillStyle = '#e8e8f0';
    ctx.fillRect(0, 0, 64, 64);
    ctx.fillStyle = '#d0d0e0';
    for (let y = 0; y < 64; y += 4) {
      ctx.fillRect(0, y, 64, 1);
    }
    for (let x = 0; x < 64; x += 8) {
      ctx.fillRect(x, 0, 1, 64);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(6, 6);
    tex.needsUpdate = true;
    this.fabricTexture = tex;
    return tex;
  }

  /**
   * Attaches official Quaternius Hair_SimpleParted + golden spiky punk locks,
   * sculpted 3D crimson bandana knot/tails, asymmetric pushed-up right sleeve cuff,
   * and 3D outer-thigh cargo pocket pouches to the bind-pose skeleton bones.
   */
  private static decorateTemplateWith3DPunkDetails(baseScene: THREE.Group, hairScene: THREE.Group): void {
    baseScene.updateMatrixWorld(true);
    const headBone = baseScene.getObjectByName('Head');
    const neckBone = baseScene.getObjectByName('neck_01');
    const spine3Bone = baseScene.getObjectByName('spine_03');
    const upperArmRBone = baseScene.getObjectByName('upperarm_r');
    const thighLBone = baseScene.getObjectByName('thigh_l');
    const thighRBone = baseScene.getObjectByName('thigh_r');

    const goldHairMat = new THREE.MeshStandardMaterial({
      color: 0xfacc15,
      roughness: 0.48,
      metalness: 0.08
    });
    const darkGoldHairMat = new THREE.MeshStandardMaterial({
      color: 0xca8a04,
      roughness: 0.55,
      metalness: 0.05
    });

    if (headBone) {
      const hairClone = hairScene.clone(true);
      hairClone.traverse((child: THREE.Object3D) => {
        if ((child as THREE.Mesh).isMesh) {
          const m = child as THREE.Mesh;
          m.material = goldHairMat;
          m.castShadow = true;
        }
      });
      baseScene.add(hairClone);
      hairClone.updateMatrixWorld(true);
      headBone.attach(hairClone);

      // Spiky punk crown locks on top of the parted hair for unmistakable Street Punk silhouette
      const spikeOffsets: [number, number, number, number, number][] = [
        [0.0, 1.84, 0.01, 0.25, 0.0],
        [-0.038, 1.83, 0.02, 0.28, 0.22],
        [0.038, 1.83, 0.02, 0.28, -0.22],
        [0.0, 1.82, -0.04, -0.25, 0.0],
        [-0.045, 1.80, -0.02, -0.1, 0.35],
        [0.045, 1.80, -0.02, -0.1, -0.35]
      ];
      for (let i = 0; i < spikeOffsets.length; i++) {
        const [sx, sy, sz, rx, rz] = spikeOffsets[i];
        const spike = new THREE.Mesh(
          new THREE.ConeGeometry(0.032, 0.095, 6),
          i % 2 === 0 ? goldHairMat : darkGoldHairMat
        );
        spike.position.set(sx, sy, sz);
        spike.rotation.set(rx, 0, rz);
        spike.castShadow = true;
        baseScene.add(spike);
        spike.updateMatrixWorld(true);
        headBone.attach(spike);
      }
    }

    // Sculpted 3D crimson neck scarf / bandana collar & asymmetric side knot
    if (neckBone) {
      const scarfMat = new THREE.MeshStandardMaterial({
        color: 0xdc2626,
        roughness: 0.55,
        metalness: 0.04
      });
      const scarfTorus = new THREE.Mesh(new THREE.TorusGeometry(0.088, 0.030, 10, 20), scarfMat);
      scarfTorus.position.set(0, 1.485, 0.005);
      scarfTorus.rotation.x = Math.PI * 0.5 + 0.15;
      scarfTorus.castShadow = true;
      baseScene.add(scarfTorus);
      scarfTorus.updateMatrixWorld(true);
      neckBone.attach(scarfTorus);

      // Front V-drape of the crimson bandana
      const vDrape = new THREE.Mesh(new THREE.ConeGeometry(0.068, 0.14, 4), scarfMat);
      vDrape.position.set(0, 1.39, 0.088);
      vDrape.rotation.x = Math.PI + 0.18;
      vDrape.rotation.y = Math.PI * 0.25;
      baseScene.add(vDrape);
      vDrape.updateMatrixWorld(true);
      neckBone.attach(vDrape);

      // Asymmetric bandana knot & tail on right neck/shoulder
      const knot = new THREE.Mesh(new THREE.DodecahedronGeometry(0.032, 0), scarfMat);
      knot.position.set(-0.095, 1.49, -0.02);
      baseScene.add(knot);
      knot.updateMatrixWorld(true);
      neckBone.attach(knot);

      const tail = new THREE.Mesh(new THREE.BoxGeometry(0.038, 0.11, 0.018), scarfMat);
      tail.position.set(-0.125, 1.44, -0.035);
      tail.rotation.z = 0.38;
      baseScene.add(tail);
      tail.updateMatrixWorld(true);
      neckBone.attach(tail);
    }

    // Gold chest emblem badge on left bomber chest
    if (spine3Bone) {
      const badgeMat = new THREE.MeshStandardMaterial({
        color: 0xfacc15,
        roughness: 0.32,
        metalness: 0.45
      });
      const badge = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.012, 12), badgeMat);
      badge.rotation.x = Math.PI * 0.5;
      badge.position.set(0.092, 1.31, 0.118);
      baseScene.add(badge);
      badge.updateMatrixWorld(true);
      spine3Bone.attach(badge);
    }

    // Asymmetric pushed-up purple bomber sleeve cuff bunched at right elbow
    if (upperArmRBone) {
      const cuffMat = new THREE.MeshStandardMaterial({
        color: 0x4c1d95,
        roughness: 0.65,
        metalness: 0.06
      });
      const elbowRoll = new THREE.Mesh(new THREE.TorusGeometry(0.056, 0.020, 8, 16), cuffMat);
      elbowRoll.rotation.y = Math.PI * 0.5;
      elbowRoll.position.set(-0.445, 1.455, -0.068);
      baseScene.add(elbowRoll);
      elbowRoll.updateMatrixWorld(true);
      upperArmRBone.attach(elbowRoll);
    }

    // 3D Outer-thigh cargo pocket boxes on both thighs
    const pocketMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.72,
      metalness: 0.08
    });
    if (thighLBone) {
      const pocketL = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.16, 0.11), pocketMat);
      pocketL.position.set(0.215, 0.70, -0.02);
      baseScene.add(pocketL);
      pocketL.updateMatrixWorld(true);
      thighLBone.attach(pocketL);
    }
    if (thighRBone) {
      const pocketR = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.16, 0.11), pocketMat);
      pocketR.position.set(-0.215, 0.70, -0.02);
      baseScene.add(pocketR);
      pocketR.updateMatrixWorld(true);
      thighRBone.attach(pocketR);
    }
  }

  private upgradeToClonedGLTF(): void {
    if (!Punk3DController.templateScene) return;

    // Clone independent SkinnedMesh + 65-joint Skeleton via SkeletonUtils.clone
    const cloned = SkeletonUtils.clone(Punk3DController.templateScene) as THREE.Group;
    cloned.name = 'punk_quaternius_clone';

    // Scale to match Career Mode fighter height (~1.16x so 1.81m -> ~2.08m street brawler scale)
    cloned.scale.set(1.14, 1.14, 1.14);

    const fabricBump = Punk3DController.getFabricBumpTexture();
    // Dispose any prior fallback per-instance materials before replacing with cloned GLTF materials
    this.disposeTintMaterials();

    // Clone materials per enemy instance so hit-flash tinting never leaks to other punks
    cloned.traverse((child: THREE.Object3D) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;

        const cloneOneMat = (m: THREE.Material): THREE.Material => {
          const cMat = m.clone() as THREE.MeshStandardMaterial;
          cMat.vertexColors = false;
          if (cMat.name && (cMat.name.includes('Jacket') || cMat.name.includes('Pants') || cMat.name.includes('Scarf')) && fabricBump) {
            cMat.bumpMap = fabricBump;
            cMat.bumpScale = 0.008;
          }
          if (cMat.color) {
            this.tintMaterials.push({ mat: cMat, baseColor: cMat.color.clone() });
          }
          return cMat;
        };

        if (Array.isArray(mesh.material)) {
          mesh.material = mesh.material.map(cloneOneMat);
        } else if (mesh.material) {
          mesh.material = cloneOneMat(mesh.material);
        }
      }
    });

    // Cache key upper-body bones for raised fighting-guard posture during idle/walk
    this.guardBones = {
      upperArmL: cloned.getObjectByName('upperarm_l'),
      lowerArmL: cloned.getObjectByName('lowerarm_l'),
      upperArmR: cloned.getObjectByName('upperarm_r'),
      lowerArmR: cloned.getObjectByName('lowerarm_r'),
      spine: cloned.getObjectByName('spine_02')
    };

    // Replace fallback mesh in container and uncache old mixer root
    if (this.mixer) {
      this.mixer.stopAllAction();
      this.mixer.uncacheRoot(this.mixer.getRoot());
    }
    this.modelContainer.clear();
    this.modelContainer.add(cloned);

    // Create dedicated per-enemy AnimationMixer bound to the cloned skeleton
    this.mixer = new THREE.AnimationMixer(cloned);
    this.actions.clear();
    this.activeAction = null;

    const mapClip = (key: string, clipName: string, loop: boolean) => {
      const clip = Punk3DController.sharedClips.get(clipName);
      if (!clip) return;
      const act = this.mixer.clipAction(clip);
      if (loop) {
        act.setLoop(THREE.LoopRepeat, Infinity);
      } else {
        act.setLoop(THREE.LoopOnce, 1);
        act.clampWhenFinished = true;
      }
      this.actions.set(key, act);
    };

    mapClip('idle', 'Idle_Loop', true);
    mapClip('walk', 'Walk_Loop', true);
    mapClip('attack_0', 'Punch_Jab', false);
    mapClip('attack_1', 'Punch_Cross', false);
    mapClip('hit', 'Hit_Chest', false);
    mapClip('ko', 'Death01', false);

    this.isUsingGLTF = true;
    const prevState = this.currentState;
    this.playState(prevState, true);
  }

  public playState(state: Punk3DAnimState, force: boolean = false): void {
    if (this.currentState === state && !force && this.activeAction) return;
    this.currentState = state;

    let actionKey: string = state;
    if (state === 'attack') {
      actionKey = this.attackAlternate % 2 === 0 ? 'attack_0' : 'attack_1';
      this.attackAlternate++;
    }

    const nextAction = this.actions.get(actionKey) || this.actions.get('idle');
    if (!nextAction) return;

    if (this.activeAction === nextAction && force) {
      nextAction.reset().play();
      return;
    }

    nextAction.enabled = true;
    nextAction.reset();

    if (state === 'attack') {
      nextAction.setEffectiveTimeScale(1.45);
    } else if (state === 'hit') {
      nextAction.setEffectiveTimeScale(1.35);
    } else if (state === 'ko') {
      nextAction.setEffectiveTimeScale(1.15);
    } else {
      nextAction.setEffectiveTimeScale(1.0);
    }

    if (this.activeAction && this.activeAction !== nextAction) {
      this.activeAction.crossFadeTo(nextAction, 0.12, false);
    }
    nextAction.play();
    this.activeAction = nextAction;
  }

  public setHitFlash(active: boolean): void {
    if (this.isHitFlashing === active) return;
    this.isHitFlashing = active;
    for (const item of this.tintMaterials) {
      if (active) {
        item.mat.color.setHex(0xff7777);
        item.mat.emissive.setHex(0x551111);
      } else {
        item.mat.color.copy(item.baseColor);
        item.mat.emissive.setHex(0x000000);
      }
    }
  }

  /**
   * Updates per-enemy AnimationMixer, stride-speed timeScale matching,
   * smooth 3D body yaw toward actual horizontal/depth movement, and fighting guard posture.
   */
  public update(dt: number, moveVx: number, moveVz: number, facingPlayerX: 1 | -1): void {
    const planarSpeed = Math.hypot(moveVx, moveVz);

    // Match walk clip speed to actual movement velocity so feet never skate
    if (this.currentState === 'walk' && this.activeAction) {
      const strideScale = Math.max(0.65, Math.min(1.65, planarSpeed / 2.45));
      this.activeAction.setEffectiveTimeScale(strideScale);
    }

    // Advance per-enemy skeletal AnimationMixer
    this.mixer.update(dt);

    // Layer scrappy street-brawler raised fists guard onto lower-arm bones during idle & walk
    if (this.isUsingGLTF && (this.currentState === 'idle' || this.currentState === 'walk')) {
      if (this.guardBones.lowerArmL) {
        this.guardBones.lowerArmL.rotation.z += 0.85;
        this.guardBones.lowerArmL.rotation.x += 0.35;
      }
      if (this.guardBones.lowerArmR) {
        this.guardBones.lowerArmR.rotation.z -= 0.95;
        this.guardBones.lowerArmR.rotation.x += 0.40;
      }
    }

    // Compute real 3D yaw toward actual horizontal/depth movement (model faces +Z in local space)
    if (this.currentState !== 'ko') {
      if (planarSpeed > 0.22 && this.currentState === 'walk') {
        // Turn body toward actual (vx, vz) movement vector
        this.targetYaw = Math.atan2(moveVx, moveVz);
      } else {
        // When idle or attacking, face toward player with slight 3/4 camera readability angle
        this.targetYaw = facingPlayerX === 1 ? Math.PI * 0.44 : -Math.PI * 0.44;
      }

      // Shortest-arc smooth angular interpolation
      let diff = this.targetYaw - this.currentYaw;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      this.currentYaw += diff * Math.min(1.0, dt * 13.5);
      this.modelContainer.rotation.y = this.currentYaw;
    }
  }

  private disposeTintMaterials(): void {
    for (const item of this.tintMaterials) {
      item.mat.dispose();
    }
    this.tintMaterials = [];
    this.isHitFlashing = false;
  }

  public dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    if (this.mixer) {
      this.mixer.stopAllAction();
      this.mixer.uncacheRoot(this.mixer.getRoot());
    }
    this.actions.clear();
    this.activeAction = null;
    this.disposeTintMaterials();
    this.modelContainer.clear();
  }

  // --- VOLUMETRIC ARTICULATED 3D FALLBACK (Before async GLTF resolve or in headless Node tests) ---

  private static getOrBuildFallbackGeometries() {
    if (!this.sharedFallbackGeos) {
      this.sharedFallbackGeos = {
        torso: new THREE.BoxGeometry(0.44, 0.52, 0.26),
        scarf: new THREE.TorusGeometry(0.14, 0.045, 8, 14),
        head: new THREE.SphereGeometry(0.16, 12, 12),
        hair: new THREE.ConeGeometry(0.17, 0.22, 7),
        sleeveL: new THREE.CylinderGeometry(0.07, 0.06, 0.48, 8),
        upperSleeveR: new THREE.CylinderGeometry(0.075, 0.07, 0.24, 8),
        bareForearmR: new THREE.CylinderGeometry(0.058, 0.05, 0.24, 8),
        pant: new THREE.CylinderGeometry(0.095, 0.075, 0.78, 8),
        shoe: new THREE.BoxGeometry(0.15, 0.16, 0.26)
      };
    }
    return this.sharedFallbackGeos;
  }

  private buildVolumetricFallbackPunk(): THREE.Group {
    const geos = Punk3DController.getOrBuildFallbackGeometries();
    const g = new THREE.Group();
    g.name = 'punk_volumetric_fallback';

    const skinMat = new THREE.MeshStandardMaterial({ color: 0xf1c29b, roughness: 0.6 });
    const jacketMat = new THREE.MeshStandardMaterial({ color: 0x7c3aed, roughness: 0.5 });
    const scarfMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.55 });
    const hairMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.45 });
    const pantsMat = new THREE.MeshStandardMaterial({ color: 0x273248, roughness: 0.7 });
    const shoeMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.5 });

    for (const m of [skinMat, jacketMat, scarfMat, hairMat, pantsMat, shoeMat]) {
      this.tintMaterials.push({ mat: m, baseColor: m.color.clone() });
    }

    const hips = new THREE.Group();
    hips.name = 'fb_hips';
    hips.position.set(0, 0.98, 0);
    g.add(hips);

    const torso = new THREE.Mesh(geos.torso, jacketMat);
    torso.name = 'fb_torso';
    torso.position.set(0, 0.28, 0);
    hips.add(torso);

    const scarf = new THREE.Mesh(geos.scarf, scarfMat);
    scarf.rotation.x = Math.PI * 0.5;
    scarf.position.set(0, 0.56, 0.02);
    hips.add(scarf);

    const head = new THREE.Mesh(geos.head, skinMat);
    head.position.set(0, 0.72, 0);
    hips.add(head);

    const hair = new THREE.Mesh(geos.hair, hairMat);
    hair.position.set(0, 0.86, -0.01);
    hips.add(hair);

    // Asymmetric arms: Left full purple sleeve, Right pushed-up elbow + bare forearm
    const armL = new THREE.Group();
    armL.name = 'fb_arm_l';
    armL.position.set(0.28, 0.48, 0);
    const sleeveL = new THREE.Mesh(geos.sleeveL, jacketMat);
    sleeveL.position.y = -0.22;
    armL.add(sleeveL);
    hips.add(armL);

    const armR = new THREE.Group();
    armR.name = 'fb_arm_r';
    armR.position.set(-0.28, 0.48, 0);
    const upperSleeveR = new THREE.Mesh(geos.upperSleeveR, jacketMat);
    upperSleeveR.position.y = -0.10;
    const bareForearmR = new THREE.Mesh(geos.bareForearmR, skinMat);
    bareForearmR.position.y = -0.32;
    armR.add(upperSleeveR, bareForearmR);
    hips.add(armR);

    const legL = new THREE.Group();
    legL.name = 'fb_leg_l';
    legL.position.set(0.13, 0, 0);
    const pantL = new THREE.Mesh(geos.pant, pantsMat);
    pantL.position.y = -0.39;
    const shoeL = new THREE.Mesh(geos.shoe, shoeMat);
    shoeL.position.set(0, -0.86, 0.04);
    legL.add(pantL, shoeL);
    hips.add(legL);

    const legR = new THREE.Group();
    legR.name = 'fb_leg_r';
    legR.position.set(-0.13, 0, 0);
    const pantR = new THREE.Mesh(geos.pant, pantsMat);
    pantR.position.y = -0.39;
    const shoeR = new THREE.Mesh(geos.shoe, shoeMat);
    shoeR.position.set(0, -0.86, 0.04);
    legR.add(pantR, shoeR);
    hips.add(legR);

    return g;
  }

  private static getOrBuildFallbackClips(): Map<string, { clip: THREE.AnimationClip; loop: boolean }> {
    if (!this.sharedFallbackClips) {
      const q = (rx: number, ry: number, rz: number) => {
        const qq = new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz));
        return [qq.x, qq.y, qq.z, qq.w];
      };

      const idleClip = new THREE.AnimationClip('fb_idle', 1.0, [
        new THREE.QuaternionKeyframeTrack('fb_arm_l.quaternion', [0, 0.5, 1.0], [...q(-0.7, 0, 0), ...q(-0.8, 0, 0), ...q(-0.7, 0, 0)]),
        new THREE.QuaternionKeyframeTrack('fb_arm_r.quaternion', [0, 0.5, 1.0], [...q(-0.8, 0, 0), ...q(-0.7, 0, 0), ...q(-0.8, 0, 0)])
      ]);

      const walkClip = new THREE.AnimationClip('fb_walk', 0.8, [
        new THREE.QuaternionKeyframeTrack('fb_leg_l.quaternion', [0, 0.2, 0.4, 0.6, 0.8], [...q(0,0,0), ...q(-0.5,0,0), ...q(0,0,0), ...q(0.5,0,0), ...q(0,0,0)]),
        new THREE.QuaternionKeyframeTrack('fb_leg_r.quaternion', [0, 0.2, 0.4, 0.6, 0.8], [...q(0,0,0), ...q(0.5,0,0), ...q(0,0,0), ...q(-0.5,0,0), ...q(0,0,0)]),
        new THREE.QuaternionKeyframeTrack('fb_arm_l.quaternion', [0, 0.2, 0.4, 0.6, 0.8], [...q(-0.6,0,0), ...q(-0.3,0,0), ...q(-0.6,0,0), ...q(-0.9,0,0), ...q(-0.6,0,0)]),
        new THREE.QuaternionKeyframeTrack('fb_arm_r.quaternion', [0, 0.2, 0.4, 0.6, 0.8], [...q(-0.6,0,0), ...q(-0.9,0,0), ...q(-0.6,0,0), ...q(-0.3,0,0), ...q(-0.6,0,0)])
      ]);

      const atkClip = new THREE.AnimationClip('fb_attack', 0.4, [
        new THREE.QuaternionKeyframeTrack('fb_arm_r.quaternion', [0, 0.12, 0.24, 0.4], [...q(-0.6,0,0), ...q(-0.2,0,0), ...q(-1.55,0,0), ...q(-0.6,0,0)])
      ]);

      const hitClip = new THREE.AnimationClip('fb_hit', 0.3, [
        new THREE.QuaternionKeyframeTrack('fb_hips.quaternion', [0, 0.12, 0.3], [...q(0,0,0), ...q(-0.35,0,0), ...q(0,0,0)])
      ]);

      const koClip = new THREE.AnimationClip('fb_ko', 0.6, [
        new THREE.QuaternionKeyframeTrack('fb_hips.quaternion', [0, 0.6], [...q(0,0,0), ...q(-1.48,0,0)]),
        new THREE.VectorKeyframeTrack('fb_hips.position', [0, 0.6], [0, 0.98, 0, 0, 0.22, 0])
      ]);

      this.sharedFallbackClips = new Map([
        ['idle', { clip: idleClip, loop: true }],
        ['walk', { clip: walkClip, loop: true }],
        ['attack_0', { clip: atkClip, loop: false }],
        ['attack_1', { clip: atkClip, loop: false }],
        ['hit', { clip: hitClip, loop: false }],
        ['ko', { clip: koClip, loop: false }]
      ]);
    }
    return this.sharedFallbackClips;
  }

  private setupFallbackClips(root: THREE.Group): void {
    const clips = Punk3DController.getOrBuildFallbackClips();
    for (const [key, entry] of clips.entries()) {
      const act = this.mixer.clipAction(entry.clip, root);
      if (entry.loop) {
        act.setLoop(THREE.LoopRepeat, Infinity);
      } else {
        act.setLoop(THREE.LoopOnce, 1);
        act.clampWhenFinished = true;
      }
      this.actions.set(key, act);
    }
  }
}
