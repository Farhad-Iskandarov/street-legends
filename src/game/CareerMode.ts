import * as THREE from 'three';
import { CharacterConfig } from '../characters/CharacterConfig';
import { Fighter } from '../characters/Fighter';
import { Aynur2DRig, WeaponGripConfig } from '../characters/Aynur2DRig';
import { Punk3DController } from '../characters/Punk3DController';
import { AudioManager } from './AudioManager';
import { VFXManager } from './VFXManager';

export type CareerWeaponType = 'pipe' | 'knife';

export interface CareerWeaponState {
  type: CareerWeaponType;
  usesLeft: number;
  maxUses: number;
}

export type CareerStatus = 'playing' | 'victory' | 'defeat';

export interface CareerActions {
  moveLeft: boolean;
  moveRight: boolean;
  moveUp: boolean;
  moveDown: boolean;
  jumpTriggered: boolean;
  punchTriggered: boolean;
  kickTriggered: boolean;
  backupTriggered: boolean;
}

export type CareerMissionId = 'mission_1' | 'mission_2';

export interface CareerHUDState {
  missionId: CareerMissionId;
  missionTitle: string;
  fighterName: string;
  hp: number;
  maxHp: number;
  score: number;
  waveIndex: number;
  totalWaves: number;
  waveLabel: string;
  goPrompt: boolean;
  weapon: CareerWeaponState | null;
  backupCharges: number;
  backupActiveTimer: number;
  bossName: string | null;
  bossHp: number;
  bossMaxHp: number;
  enemiesDefeated: number;
  status: CareerStatus;
}

type EnemyArchetype = 'punk' | 'striker' | 'bruiser' | 'boss' | 'boss_railyard';

export interface CareerEnemy {
  id: string;
  name: string;
  archetype: EnemyArchetype;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  radiusX: number;
  radiusZ: number;
  facing: 1 | -1;
  hp: number;
  maxHp: number;
  speed: number;
  damage: number;
  attackRange: number;
  attackCooldown: number;
  attackWindup: number;
  attackWindupMax: number;
  attackRecoveryTimer: number;
  isAttacking: boolean;
  hasHitPlayerThisSwing: boolean;
  hitStunTimer: number;
  hitFlashTimer: number;
  isKO: boolean;
  koTimer: number;
  animTime: number;
  scoreValue: number;
  mesh: THREE.Group;
  hpFillMesh: THREE.Mesh;
  spriteMesh?: THREE.Mesh;
  windupRingMesh?: THREE.Mesh;
  moveVx: number;
  moveVz: number;
  detourCrateId: string | null;
  detourDirZ: -1 | 1 | 0;
  punk3d?: Punk3DController;
}

export interface CareerCrate {
  id: string;
  x: number;
  z: number;
  halfX: number;
  halfZ: number;
  height: number;
  hp: number;
  broken: boolean;
  dropWeapon: CareerWeaponType;
  mesh: THREE.Group;
}

export interface CareerPickup {
  id: string;
  type: CareerWeaponType;
  uses: number;
  x: number;
  z: number;
  collected: boolean;
  bobTime: number;
  mesh: THREE.Group;
}

export interface PoliceOfficer {
  id: number;
  x: number;
  z: number;
  facing: 1 | -1;
  fireCooldown: number;
  muzzleTimer: number;
  mesh: THREE.Group;
  muzzleMesh: THREE.Mesh;
}

interface BulletTracer {
  mesh: THREE.Mesh;
  life: number;
}

interface WaveDef {
  id: number;
  label: string;
  triggerX: number;
  lockMinX: number;
  lockMaxX: number;
  isBoss?: boolean;
  spawns: {
    name: string;
    archetype: EnemyArchetype;
    offsetX: number;
    z: number;
  }[];
}

interface CrateDef {
  id: string;
  x: number;
  z: number;
  dropWeapon: CareerWeaponType;
}

export interface CareerMissionDef {
  id: CareerMissionId;
  number: 1 | 2;
  title: string;
  subtitle: string;
  description: string;
  envTheme: 'street' | 'railyard';
  streetLength: number;
  waves: WaveDef[];
  crates: CrateDef[];
}

export const CAREER_FLOOR_MIN_Z = -2.35;
export const CAREER_FLOOR_MAX_Z = 2.15;
export const CAREER_DEPTH_TOLERANCE = 0.82;
export const CAREER_CRATE_HALF_X = 0.495;
export const CAREER_CRATE_HALF_Z = 0.495;
export const CAREER_CRATE_HEIGHT = 0.95;
export const CAREER_FIGHTER_CRATE_DEPTH_RADIUS = 0.085;
export const CAREER_BACKUP_DURATION = 8.0;
export const CAREER_PROGRESS_STORAGE_KEY = 'street_legends_career_progress_v1';

export interface CareerProgressData {
  version: number;
  mission1Cleared: boolean;
  mission2Unlocked: boolean;
  mission2Cleared: boolean;
}

const STREET_LENGTH = 72;

export const CAREER_MISSIONS: Record<CareerMissionId, CareerMissionDef> = {
  mission_1: {
    id: 'mission_1',
    number: 1,
    title: 'NEON STREET SWEEP',
    subtitle: 'MISSION 1 • DOWNTOWN ALLEY & DOCKS',
    description:
      'Clear 3 street waves and defeat Syndicate Enforcer Viktor Kane. Smash crates for Pipe/Knife pickups and call Police Backup once per mission.',
    envTheme: 'street',
    streetLength: 72,
    waves: [
      {
        id: 1,
        label: 'WAVE 1 • ALLEY AMBUSH',
        triggerX: 7.5,
        lockMinX: 1.5,
        lockMaxX: 19.0,
        spawns: [
          { name: 'RAVEN', archetype: 'punk', offsetX: 10.5, z: -0.7 },
          { name: 'VEX', archetype: 'punk', offsetX: 12.2, z: 0.9 }
        ]
      },
      {
        id: 2,
        label: 'WAVE 2 • NEON CROSSING',
        triggerX: 25.5,
        lockMinX: 19.5,
        lockMaxX: 37.0,
        spawns: [
          { name: 'SHIV', archetype: 'striker', offsetX: 10.0, z: -1.1 },
          { name: 'KNOX', archetype: 'bruiser', offsetX: 12.4, z: 0.2 },
          { name: 'DART', archetype: 'punk', offsetX: -8.5, z: 1.1 }
        ]
      },
      {
        id: 3,
        label: 'WAVE 3 • DOCKSIDE BLOCKADE',
        triggerX: 43.5,
        lockMinX: 37.5,
        lockMaxX: 55.0,
        spawns: [
          { name: 'BLADE', archetype: 'striker', offsetX: 10.2, z: -0.9 },
          { name: 'SLEDGE', archetype: 'bruiser', offsetX: 12.2, z: 0.8 },
          { name: 'GRIT', archetype: 'punk', offsetX: -8.8, z: -0.2 }
        ]
      },
      {
        id: 4,
        label: 'BOSS • VIKTOR KANE',
        triggerX: 58.0,
        lockMinX: 52.0,
        lockMaxX: 70.0,
        isBoss: true,
        spawns: [
          { name: 'VIKTOR KANE', archetype: 'boss', offsetX: 10.8, z: 0.0 },
          { name: 'ENFORCER', archetype: 'striker', offsetX: 12.5, z: -1.2 }
        ]
      }
    ],
    crates: [
      { id: 'crate_1', x: 9.5, z: -1.45, dropWeapon: 'pipe' },
      { id: 'crate_2', x: 28.0, z: 1.25, dropWeapon: 'knife' },
      { id: 'crate_3', x: 46.5, z: -1.35, dropWeapon: 'pipe' },
      { id: 'crate_4', x: 57.5, z: 1.25, dropWeapon: 'knife' }
    ]
  },

  mission_2: {
    id: 'mission_2',
    number: 2,
    title: 'RAIL YARD LOCKDOWN',
    subtitle: 'MISSION 2 • FREIGHT SIDING & TURNTABLE',
    description:
      'Break through the night freight yard lockdown: clear the opening siding patrol, survive the multi-lane freight ambush, and defeat Iron Warden Kross.',
    envTheme: 'railyard',
    streetLength: 62,
    waves: [
      {
        id: 1,
        label: 'STAGE 1 • SIDING PATROL',
        triggerX: 7.5,
        lockMinX: 1.5,
        lockMaxX: 19.5,
        spawns: [
          { name: 'SPARK', archetype: 'punk', offsetX: 9.8, z: -0.95 },
          { name: 'COIL', archetype: 'punk', offsetX: 11.4, z: 0.95 },
          { name: 'AXLE', archetype: 'striker', offsetX: 12.6, z: 0.0 }
        ]
      },
      {
        id: 2,
        label: 'STAGE 2 • FREIGHT JUNCTION AMBUSH',
        triggerX: 25.5,
        lockMinX: 19.5,
        lockMaxX: 37.5,
        spawns: [
          { name: 'CRANK', archetype: 'bruiser', offsetX: 10.5, z: 0.25 },
          { name: 'RAZOR', archetype: 'striker', offsetX: 12.2, z: -1.35 },
          { name: 'BOLT', archetype: 'punk', offsetX: -8.6, z: 1.30 },
          { name: 'SPIKE', archetype: 'punk', offsetX: 9.2, z: 1.40 }
        ]
      },
      {
        id: 3,
        label: 'BOSS • WARDEN KROSS',
        triggerX: 43.5,
        lockMinX: 37.5,
        lockMaxX: 56.5,
        isBoss: true,
        spawns: [
          { name: 'WARDEN KROSS', archetype: 'boss_railyard', offsetX: 10.6, z: 0.0 },
          { name: 'RAIL GUARD', archetype: 'punk', offsetX: 12.2, z: -1.25 },
          { name: 'YARD ENFORCER', archetype: 'striker', offsetX: -8.4, z: 1.15 }
        ]
      }
    ],
    crates: [
      { id: 'ry_crate_1', x: 9.2, z: -1.45, dropWeapon: 'pipe' },
      { id: 'ry_crate_2', x: 24.8, z: 1.25, dropWeapon: 'knife' },
      { id: 'ry_crate_3', x: 31.5, z: -1.35, dropWeapon: 'pipe' },
      { id: 'ry_crate_4', x: 43.0, z: 1.25, dropWeapon: 'knife' }
    ]
  }
};

export const CAREER_MISSION_LIST: CareerMissionDef[] = [
  CAREER_MISSIONS.mission_1,
  CAREER_MISSIONS.mission_2
];

export class CareerMode {
  public readonly root: THREE.Group;
  public readonly missionDef: CareerMissionDef;
  public readonly missionId: CareerMissionId;
  public player: Fighter;
  public playerZ: number = 0;
  public score: number = 0;
  public enemiesDefeated: number = 0;
  public status: CareerStatus = 'playing';

  public currentWaveIdx: number = 0;
  public waveActive: boolean = false;
  public waveClearedCount: number = 0;
  public scrollMinX: number = 0;
  public scrollMaxX: number = 19.0;
  public cameraX: number = 4.0;
  public goPrompt: boolean = false;

  public weapon: CareerWeaponState | null = null;
  public backupCharges: number = 1;
  public backupActiveTimer: number = 0;

  public enemies: CareerEnemy[] = [];
  public crates: CareerCrate[] = [];
  public pickups: CareerPickup[] = [];
  public officers: PoliceOfficer[] = [];
  private tracers: BulletTracer[] = [];

  private config: CharacterConfig;
  private audio: AudioManager;
  private vfx: VFXManager;
  private onEnd?: (status: 'victory' | 'defeat', hud: CareerHUDState) => void;

  private envGroup: THREE.Group;
  private entityGroup: THREE.Group;
  private weaponVisualMesh: THREE.Group | null = null;
  private builtWeaponType: CareerWeaponType | null = null;
  private playerAvatarGroup: THREE.Object3D | undefined;
  private playerRigGroup: THREE.Object3D | undefined;
  private playerTurnFrontMesh: THREE.Object3D | undefined;
  private playerRigGrip: THREE.Object3D | undefined;
  private playerFallbackGrip: THREE.Object3D | undefined;
  private policeStrobeMesh: THREE.Mesh | null = null;
  private policeStrobeTime: number = 0;
  private playerAttackHitIds: Set<string> = new Set();
  private playerInvulnTimer: number = 0;
  private endTriggered: boolean = false;

  public static readonly ENEMY_ART_PATHS: Record<EnemyArchetype, string> = {
    punk: '/assets/enemies/punk.png',
    striker: '/assets/enemies/striker.png',
    bruiser: '/assets/enemies/bruiser.png',
    boss: '/assets/enemies/boss.png',
    boss_railyard: '/assets/enemies/boss_railyard.png'
  };

  private static textureCache: Map<string, THREE.CanvasTexture> = new Map();
  private static externalEnemyTextures: Map<EnemyArchetype, THREE.Texture> = new Map();
  private static sharedAssets: {
    crateBoxGeo: THREE.BoxGeometry;
    crateBoxMat: THREE.MeshStandardMaterial;
    crateBandGeo: THREE.BoxGeometry;
    crateBandMat: THREE.MeshStandardMaterial;
    pickupPipeGeo: THREE.CylinderGeometry;
    pickupPipeMat: THREE.MeshBasicMaterial;
    pickupPipeRingMat: THREE.MeshBasicMaterial;
    pickupKnifeGeo: THREE.BoxGeometry;
    pickupKnifeMat: THREE.MeshBasicMaterial;
    pickupKnifeRingMat: THREE.MeshBasicMaterial;
    pickupRingGeo: THREE.RingGeometry;
    heldPipeShaftGeo: THREE.CylinderGeometry;
    heldPipeShaftMat: THREE.MeshStandardMaterial;
    heldPipeGripGeo: THREE.CylinderGeometry;
    heldPipeGripMat: THREE.MeshStandardMaterial;
    heldPipeCapGeo: THREE.CylinderGeometry;
    heldPipeCapMat: THREE.MeshStandardMaterial;
    heldKnifeHandleGeo: THREE.BoxGeometry;
    heldKnifeHandleMat: THREE.MeshStandardMaterial;
    heldKnifeGuardGeo: THREE.BoxGeometry;
    heldKnifeGuardMat: THREE.MeshStandardMaterial;
    heldKnifeBladeGeo: THREE.BoxGeometry;
    heldKnifeBladeMat: THREE.MeshStandardMaterial;
    officerPlaneGeo: THREE.PlaneGeometry;
    officerMuzzleGeo: THREE.SphereGeometry;
    officerMuzzleMat: THREE.MeshBasicMaterial;
    tracerUnitGeo: THREE.BoxGeometry;
    tracerMat: THREE.MeshBasicMaterial;
    enemySpriteGeos: Map<EnemyArchetype, THREE.PlaneGeometry>;
    enemyShadowGeos: Map<EnemyArchetype, THREE.CircleGeometry>;
    enemyShadowMat: THREE.MeshBasicMaterial;
    bossWindupRingGeo: THREE.RingGeometry;
    bossWindupRingMatRed: THREE.MeshBasicMaterial;
    bossWindupRingMatAmber: THREE.MeshBasicMaterial;
    enemyHpBgGeo: THREE.PlaneGeometry;
    enemyHpBgMat: THREE.MeshBasicMaterial;
    enemyHpFillGeo: THREE.PlaneGeometry;
    enemyHpFillMatNormal: THREE.MeshBasicMaterial;
    enemyHpFillMatBoss: THREE.MeshBasicMaterial;
  } | null = null;

  private static getSharedAssets() {
    if (!this.sharedAssets) {
      const pickupRingGeo = new THREE.RingGeometry(0.32, 0.44, 16);
      const bossWindupRingGeo = new THREE.RingGeometry(0.62, 0.80, 24);
      this.sharedAssets = {
        crateBoxGeo: new THREE.BoxGeometry(0.95, 0.95, 0.95),
        crateBoxMat: new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.85 }),
        crateBandGeo: new THREE.BoxGeometry(0.99, 0.16, 0.99),
        crateBandMat: new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.5, metalness: 0.3 }),
        pickupPipeGeo: new THREE.CylinderGeometry(0.07, 0.07, 0.95, 8),
        pickupPipeMat: new THREE.MeshBasicMaterial({ color: 0x93c5fd }),
        pickupPipeRingMat: new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide }),
        pickupKnifeGeo: new THREE.BoxGeometry(0.62, 0.14, 0.06),
        pickupKnifeMat: new THREE.MeshBasicMaterial({ color: 0xfde047 }),
        pickupKnifeRingMat: new THREE.MeshBasicMaterial({ color: 0xfacc15, side: THREE.DoubleSide }),
        pickupRingGeo,
        heldPipeShaftGeo: new THREE.CylinderGeometry(0.042, 0.042, 0.96, 10),
        heldPipeShaftMat: new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.85, roughness: 0.25 }),
        heldPipeGripGeo: new THREE.CylinderGeometry(0.047, 0.047, 0.22, 10),
        heldPipeGripMat: new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.85 }),
        heldPipeCapGeo: new THREE.CylinderGeometry(0.048, 0.048, 0.06, 10),
        heldPipeCapMat: new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.9, roughness: 0.2 }),
        heldKnifeHandleGeo: new THREE.BoxGeometry(0.16, 0.055, 0.045),
        heldKnifeHandleMat: new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.8 }),
        heldKnifeGuardGeo: new THREE.BoxGeometry(0.03, 0.13, 0.055),
        heldKnifeGuardMat: new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.7, roughness: 0.3 }),
        heldKnifeBladeGeo: new THREE.BoxGeometry(0.38, 0.085, 0.025),
        heldKnifeBladeMat: new THREE.MeshStandardMaterial({ color: 0xf1f5f9, metalness: 0.92, roughness: 0.14 }),
        officerPlaneGeo: new THREE.PlaneGeometry(1.45, 2.05),
        officerMuzzleGeo: new THREE.SphereGeometry(0.18, 8, 8),
        officerMuzzleMat: new THREE.MeshBasicMaterial({ color: 0xfef08a }),
        tracerUnitGeo: new THREE.BoxGeometry(1.0, 0.05, 0.05),
        tracerMat: new THREE.MeshBasicMaterial({ color: 0xfef08a }),
        enemySpriteGeos: new Map(),
        enemyShadowGeos: new Map(),
        enemyShadowMat: new THREE.MeshBasicMaterial({
          color: 0x05070d,
          transparent: true,
          opacity: 0.42,
          depthWrite: false
        }),
        bossWindupRingGeo,
        bossWindupRingMatRed: new THREE.MeshBasicMaterial({
          color: 0xef4444,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.78
        }),
        bossWindupRingMatAmber: new THREE.MeshBasicMaterial({
          color: 0xf59e0b,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.78
        }),
        enemyHpBgGeo: new THREE.PlaneGeometry(0.94, 0.10),
        enemyHpBgMat: new THREE.MeshBasicMaterial({ color: 0x0f172a, side: THREE.DoubleSide }),
        enemyHpFillGeo: new THREE.PlaneGeometry(0.90, 0.07),
        enemyHpFillMatNormal: new THREE.MeshBasicMaterial({ color: 0xef4444, side: THREE.DoubleSide }),
        enemyHpFillMatBoss: new THREE.MeshBasicMaterial({ color: 0xf59e0b, side: THREE.DoubleSide })
      };
    }
    return this.sharedAssets;
  }

  // In-memory fallback when localStorage is unavailable (e.g. headless Node tests)
  private static memoryProgress: CareerProgressData = {
    version: 1,
    mission1Cleared: false,
    mission2Unlocked: false,
    mission2Cleared: false
  };

  public static loadProgress(rawOverride?: string | null): CareerProgressData {
    const defaultData: CareerProgressData = {
      version: 1,
      mission1Cleared: false,
      mission2Unlocked: false,
      mission2Cleared: false
    };

    try {
      let raw: string | null = null;
      if (rawOverride !== undefined) {
        raw = rawOverride;
      } else if (typeof window !== 'undefined' && window.localStorage) {
        raw = window.localStorage.getItem(CAREER_PROGRESS_STORAGE_KEY);
      } else {
        return { ...this.memoryProgress };
      }

      if (!raw || typeof raw !== 'string') {
        return defaultData;
      }

      const trimmed = raw.trim();
      // Support older legacy boolean/string formats gracefully
      if (trimmed === 'true' || trimmed === '1' || trimmed === 'mission_2') {
        return { version: 1, mission1Cleared: true, mission2Unlocked: true, mission2Cleared: false };
      }

      const parsed = JSON.parse(trimmed);
      if (!parsed || typeof parsed !== 'object') {
        return defaultData;
      }

      const m1Cleared = Boolean(
        parsed.mission1Cleared ||
        parsed.mission2Unlocked ||
        parsed.m1Cleared ||
        (Array.isArray(parsed.clearedMissions) && parsed.clearedMissions.includes('mission_1')) ||
        (Array.isArray(parsed.unlockedMissions) && parsed.unlockedMissions.includes('mission_2'))
      );
      const m2Cleared = Boolean(
        parsed.mission2Cleared ||
        parsed.m2Cleared ||
        (Array.isArray(parsed.clearedMissions) && parsed.clearedMissions.includes('mission_2'))
      );

      return {
        version: 1,
        mission1Cleared: m1Cleared,
        mission2Unlocked: m1Cleared || Boolean(parsed.mission2Unlocked),
        mission2Cleared: m2Cleared
      };
    } catch {
      return defaultData;
    }
  }

  public static saveProgress(progress: Partial<CareerProgressData>): CareerProgressData {
    const current = this.loadProgress();
    const updated: CareerProgressData = {
      version: 1,
      mission1Cleared: current.mission1Cleared || Boolean(progress.mission1Cleared),
      mission2Unlocked:
        current.mission2Unlocked ||
        current.mission1Cleared ||
        Boolean(progress.mission1Cleared) ||
        Boolean(progress.mission2Unlocked),
      mission2Cleared: current.mission2Cleared || Boolean(progress.mission2Cleared)
    };
    this.memoryProgress = { ...updated };

    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem(CAREER_PROGRESS_STORAGE_KEY, JSON.stringify(updated));
      }
    } catch {
      // Ignore storage quota / security errors safely
    }
    return updated;
  }

  public static resetProgress(): CareerProgressData {
    const fresh: CareerProgressData = {
      version: 1,
      mission1Cleared: false,
      mission2Unlocked: false,
      mission2Cleared: false
    };
    this.memoryProgress = { ...fresh };
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.removeItem(CAREER_PROGRESS_STORAGE_KEY);
      }
    } catch {
      // Ignore
    }
    return fresh;
  }

  public static isMissionUnlocked(missionId: CareerMissionId): boolean {
    if (missionId === 'mission_1') return true;
    return this.loadProgress().mission2Unlocked;
  }

  constructor(
    config: CharacterConfig,
    audio: AudioManager,
    vfx: VFXManager,
    onEnd?: (status: 'victory' | 'defeat', hud: CareerHUDState) => void,
    missionId: CareerMissionId = 'mission_1'
  ) {
    this.config = config;
    this.audio = audio;
    this.vfx = vfx;
    this.onEnd = onEnd;
    this.missionId = CAREER_MISSIONS[missionId] ? missionId : 'mission_1';
    this.missionDef = CAREER_MISSIONS[this.missionId];

    this.root = new THREE.Group();
    this.root.name = 'career_mode_root';

    this.envGroup = new THREE.Group();
    this.envGroup.name = 'career_street_env';
    this.root.add(this.envGroup);

    this.entityGroup = new THREE.Group();
    this.entityGroup.name = 'career_entities';
    this.root.add(this.entityGroup);

    this.buildEnvironment();
    this.preloadEnemyArtworks();

    this.player = new Fighter(1, this.config);
    this.entityGroup.add(this.player.root);
    this.attachPlayerWeaponVisual();

    this.resetMission();
  }

  private disposeEnemy(e: CareerEnemy): void {
    e.punk3d?.dispose();
    if (e.spriteMesh && e.spriteMesh.material) {
      (e.spriteMesh.material as THREE.Material).dispose();
    }
    this.entityGroup.remove(e.mesh);
  }

  public resetMission(): void {
    // Clear & dispose previous entities and skeletal mixers
    for (const e of this.enemies) {
      this.disposeEnemy(e);
    }
    for (const c of this.crates) this.entityGroup.remove(c.mesh);
    for (const p of this.pickups) this.entityGroup.remove(p.mesh);
    for (const o of this.officers) {
      const plane = o.mesh.children[0] as THREE.Mesh | undefined;
      if (plane && plane.material) {
        (plane.material as THREE.Material).dispose();
      }
      this.entityGroup.remove(o.mesh);
    }
    for (const t of this.tracers) this.entityGroup.remove(t.mesh);

    this.enemies = [];
    this.crates = [];
    this.pickups = [];
    this.officers = [];
    this.tracers = [];

    this.score = 0;
    this.enemiesDefeated = 0;
    this.status = 'playing';
    this.endTriggered = false;

    this.currentWaveIdx = 0;
    this.waveActive = false;
    this.waveClearedCount = 0;
    this.scrollMinX = 0;
    this.scrollMaxX = this.missionDef.waves[0].lockMaxX;
    this.cameraX = 4.5;
    this.goPrompt = true;

    this.weapon = null;
    this.backupCharges = 1;
    this.backupActiveTimer = 0;
    this.playerInvulnTimer = 0;
    this.playerAttackHitIds.clear();

    this.player.resetForRound(3.5, 1);
    this.playerZ = 0;
    this.player.position.set(3.5, 0, 0);
    this.player.root.position.set(3.5, 0, 0);
    this.updatePlayerWeaponVisual();

    if (this.policeStrobeMesh) {
      this.policeStrobeMesh.visible = false;
    }

    // Spawn breakable crates along the route
    for (const def of this.missionDef.crates) {
      const mesh = this.createCrateMesh();
      mesh.position.set(def.x, 0, def.z);
      this.entityGroup.add(mesh);
      this.crates.push({
        id: def.id,
        x: def.x,
        z: def.z,
        halfX: CAREER_CRATE_HALF_X,
        halfZ: CAREER_CRATE_HALF_Z,
        height: CAREER_CRATE_HEIGHT,
        hp: 1,
        broken: false,
        dropWeapon: def.dropWeapon,
        mesh
      });
    }
  }

  public dispose(): void {
    this.resetMission();
    this.root.clear();
  }

  public update(dt: number, actions: CareerActions): void {
    if (this.status !== 'playing') {
      this.player.anim.update(dt);
      return;
    }

    if (this.playerInvulnTimer > 0) {
      this.playerInvulnTimer = Math.max(0, this.playerInvulnTimer - dt);
    }

    // 1. Player Movement (Left/Right + Up/Down depth with diagonal normalization) & Separate Jump
    this.updatePlayer(dt, actions);

    // 2. Wave Trigger & Gating
    this.updateWaves();

    // 3. Player Melee / Weapon / Crate / Pickup Resolution
    this.updatePlayerAttacks();

    // 4. Police Backup Call & Allied Officers
    if (actions.backupTriggered) {
      this.triggerPoliceBackup();
    }
    this.updatePoliceBackup(dt);

    // 5. Update Pickups & Tracers
    this.updatePickups(dt);
    this.updateTracers(dt);

    // 6. Update Enemy NPCs & Depth-Aware AI
    this.updateEnemies(dt);

    // 7. Depth-Aware Soft Separation (prevent exact stacking)
    this.resolveSoftOverlap();

    // 8. Smooth Scrolling Camera Clamp
    const targetCamX = Math.max(this.scrollMinX + 4.5, Math.min(this.scrollMaxX - 4.5, this.player.position.x + 1.2));
    this.cameraX += (targetCamX - this.cameraX) * Math.min(1, dt * 6.0);

    // 9. Check Defeat / Victory
    if (this.player.health <= 0 && !this.endTriggered) {
      this.status = 'defeat';
      this.player.isKnockedOut = true;
      this.player.anim.play('ko', true);
      this.endTriggered = true;
      this.audio.playKO();
      this.onEnd?.('defeat', this.getHUDState());
    } else if (this.waveClearedCount >= this.missionDef.waves.length && !this.endTriggered) {
      this.status = 'victory';
      this.player.triggerVictory();
      this.endTriggered = true;
      if (this.missionId === 'mission_1') {
        CareerMode.saveProgress({ mission1Cleared: true, mission2Unlocked: true });
      } else if (this.missionId === 'mission_2') {
        CareerMode.saveProgress({ mission1Cleared: true, mission2Unlocked: true, mission2Cleared: true });
      }
      this.audio.playVictory();
      this.onEnd?.('victory', this.getHUDState());
    }
  }

  private updatePlayer(dt: number, actions: CareerActions): void {
    const p = this.player;
    const prevAttacking = p.isAttacking;
    const prevX = p.position.x;
    const prevZ = this.playerZ;

    // Reset hit tracking when a new attack begins or ends
    if (!p.isAttacking) {
      this.playerAttackHitIds.clear();
    }

    // Attacks & Weapon Pickup
    if (actions.punchTriggered && !p.isHitStunned && !p.isKnockedOut && !p.isAttacking) {
      // Check if standing near a pickup first
      if (this.tryPickupWeaponNearPlayer()) {
        // Picked up weapon cleanly without wasting a swing
      } else {
        p.punchLight();
        this.audio.playMenuHover();
      }
    } else if (actions.kickTriggered && !p.isHitStunned && !p.isKnockedOut && !p.isAttacking) {
      p.kickLight();
      this.audio.playMenuHover();
    }

    // Separate Jump Control
    if (actions.jumpTriggered && p.isGrounded && !p.isHitStunned && !p.isKnockedOut && !p.isAttacking) {
      p.jump();
      this.audio.playJump();
    }

    // 8-Way Floor Movement (Left/Right + Up/Down depth, normalized diagonals)
    let dx = 0;
    let dz = 0;
    if (actions.moveLeft) dx -= 1;
    if (actions.moveRight) dx += 1;
    if (actions.moveUp) dz -= 1;
    if (actions.moveDown) dz += 1;

    let actualVz = 0;
    const canMove = !p.isHitStunned && !p.isKnockedOut && !p.isVictorious && (!p.isAttacking || !p.isGrounded);
    if (canMove && (dx !== 0 || dz !== 0)) {
      const len = Math.hypot(dx, dz);
      const nx = dx / len;
      const nz = dz / len;
      const speedX = p.config.stats.moveSpeed * 0.92;
      const speedZ = p.config.stats.moveSpeed * 0.58;

      p.velocity.x = nx * speedX;
      actualVz = nz * speedZ;
      this.playerZ = Math.max(CAREER_FLOOR_MIN_Z, Math.min(CAREER_FLOOR_MAX_Z, this.playerZ + actualVz * dt));

      // Update facing when moving horizontally
      if (dx !== 0) {
        const newFacing: 1 | -1 = dx > 0 ? 1 : -1;
        if (p.facing !== newFacing) {
          p.facing = newFacing;
          if (this.playerAvatarGroup && this.playerRigGroup) {
            p.root.rotation.y = 0;
            p.anim.triggerVisualTurn(p.facing);
          } else {
            p.updateFacing();
          }
        }
      }

      if (p.isGrounded && !p.isAttacking) {
        p.anim.play('walk_forward');
      }
    } else if (p.isGrounded && !p.isAttacking && !p.isHitStunned && !p.isKnockedOut) {
      p.stopMoving();
    }

    // Let Fighter run its gravity, attack timer, hitstun, and AnimationController with Career depth telemetry
    p.update(dt, this.missionDef.streetLength, { vz: actualVz, mode: 'career' });

    // Clamp player inside active scroll zone & floor depth
    const minX = this.scrollMinX + 0.65;
    const maxX = this.scrollMaxX - 0.65;
    p.position.x = Math.max(minX, Math.min(maxX, p.position.x));

    // Resolve grounded / low-air player collision against intact breakable crates (with smooth edge sliding & anti-stuck depenetration)
    this.resolvePlayerCrateCollisions(prevX, prevZ, minX, maxX);

    p.position.z = this.playerZ;
    p.root.position.set(p.position.x, p.position.y, this.playerZ);

    // Auto-pickup weapon if unarmed and walking directly over a ground pickup
    if (!this.weapon) {
      this.tryPickupWeaponNearPlayer(0.75);
    }

    if (prevAttacking && !p.isAttacking) {
      this.playerAttackHitIds.clear();
    }

    this.updatePlayerWeaponVisual();
  }

  private resolvePlayerCrateCollisions(
    prevX: number,
    prevZ: number,
    minX: number,
    maxX: number
  ): void {
    const p = this.player;
    const res = this.resolveEntityCrateCollisions(
      prevX,
      prevZ,
      p.position.x,
      this.playerZ,
      p.position.y,
      p.hurtboxRadius,
      CAREER_FIGHTER_CRATE_DEPTH_RADIUS,
      minX,
      maxX
    );
    p.position.x = res.x;
    this.playerZ = res.z;
    if (res.blockedX) {
      p.velocity.x = 0;
    }
  }

  private resolveEnemyCrateCollisions(
    e: CareerEnemy,
    prevX: number,
    prevZ: number
  ): { blockedX: boolean; blockedZ: boolean } {
    const minX = this.scrollMinX + 0.6;
    const maxX = this.scrollMaxX - 0.6;
    const res = this.resolveEntityCrateCollisions(
      prevX,
      prevZ,
      e.x,
      e.z,
      e.y,
      e.radiusX,
      e.radiusZ,
      minX,
      maxX
    );
    e.x = res.x;
    e.z = res.z;
    if (res.blockedX) {
      e.vx = 0;
    }
    return { blockedX: res.blockedX, blockedZ: res.blockedZ };
  }

  private resolveEntityCrateCollisions(
    prevX: number,
    prevZ: number,
    targetX: number,
    targetZ: number,
    posY: number,
    radiusX: number,
    radiusZ: number,
    minX: number,
    maxX: number
  ): { x: number; z: number; blockedX: boolean; blockedZ: boolean } {
    let curX = Math.max(minX, Math.min(maxX, targetX));
    let curZ = Math.max(CAREER_FLOOR_MIN_Z, Math.min(CAREER_FLOOR_MAX_Z, targetZ));
    let blockedX = false;
    let blockedZ = false;
    const eps = 1e-5;

    for (const crate of this.crates) {
      if (crate.broken) continue;
      // Only block horizontal movement when entity's feet are below crate top (grounded or low jump/landing)
      if (posY >= crate.height - 0.02) continue;

      const extX = crate.halfX + radiusX;
      const extZ = crate.halfZ + radiusZ;
      const leftX = crate.x - extX;
      const rightX = crate.x + extX;
      const backZ = crate.z - extZ;
      const frontZ = crate.z + extZ;

      const prevInsideX = prevX > leftX + eps && prevX < rightX - eps;
      const prevInsideZ = prevZ > backZ + eps && prevZ < frontZ - eps;

      if (prevInsideX && prevInsideZ) {
        // Entity started inside footprint (e.g. descending/landing from a jump onto crate or reset/spawn overlap):
        // Push out to nearest valid boundary within stage limits so entity is never left stuck.
        const candidates: { x: number; z: number; dist: number; isX: boolean }[] = [];
        if (leftX >= minX) {
          candidates.push({ x: leftX, z: curZ, dist: Math.abs(curX - leftX), isX: true });
        }
        if (rightX <= maxX) {
          candidates.push({ x: rightX, z: curZ, dist: Math.abs(curX - rightX), isX: true });
        }
        if (backZ >= CAREER_FLOOR_MIN_Z) {
          candidates.push({ x: curX, z: backZ, dist: Math.abs(curZ - backZ), isX: false });
        }
        if (frontZ <= CAREER_FLOOR_MAX_Z) {
          candidates.push({ x: curX, z: frontZ, dist: Math.abs(curZ - frontZ), isX: false });
        }
        if (candidates.length > 0) {
          candidates.sort((a, b) => a.dist - b.dist);
          curX = candidates[0].x;
          curZ = candidates[0].z;
          if (candidates[0].isX) blockedX = true;
          else blockedZ = true;
        }
        continue;
      }

      // Axis-separated swept resolution with smooth edge sliding:
      if (prevInsideZ && !prevInsideX) {
        // Approaching Left or Right X face while within Z span: block X entry, allow Z to slide freely along vertical edge
        if (prevX <= leftX + eps && curX > leftX) {
          curX = leftX;
          blockedX = true;
        } else if (prevX >= rightX - eps && curX < rightX) {
          curX = rightX;
          blockedX = true;
        }
      } else if (prevInsideX && !prevInsideZ) {
        // Approaching Front or Back Z face while within X span: block Z entry, allow X to slide freely along horizontal edge
        if (prevZ <= backZ + eps && curZ > backZ) {
          curZ = backZ;
          blockedZ = true;
        } else if (prevZ >= frontZ - eps && curZ < frontZ) {
          curZ = frontZ;
          blockedZ = true;
        }
      } else {
        // Approaching diagonally from outside both X and Z spans (corner approach or large low-FPS dt step):
        const segDx = curX - prevX;
        const segDz = curZ - prevZ;
        let tEntryX = -Infinity;
        let tExitX = Infinity;
        let tEntryZ = -Infinity;
        let tExitZ = Infinity;
        let hitPossible = true;

        if (Math.abs(segDx) < 1e-8) {
          if (prevX <= leftX + eps || prevX >= rightX - eps) hitPossible = false;
        } else {
          const tx1 = (leftX - prevX) / segDx;
          const tx2 = (rightX - prevX) / segDx;
          tEntryX = Math.min(tx1, tx2);
          tExitX = Math.max(tx1, tx2);
        }

        if (Math.abs(segDz) < 1e-8) {
          if (prevZ <= backZ + eps || prevZ >= frontZ - eps) hitPossible = false;
        } else {
          const tz1 = (backZ - prevZ) / segDz;
          const tz2 = (frontZ - prevZ) / segDz;
          tEntryZ = Math.min(tz1, tz2);
          tExitZ = Math.max(tz1, tz2);
        }

        if (hitPossible) {
          const tEntry = Math.max(tEntryX, tEntryZ);
          const tExit = Math.min(tExitX, tExitZ);
          if (tEntry < tExit - eps && tEntry < 1.0 - eps && tExit > eps) {
            if (tEntryX >= tEntryZ) {
              // Impacted X face first: clamp X, let Z slide
              curX = prevX <= crate.x ? leftX : rightX;
              blockedX = true;
            } else {
              // Impacted Z face first: clamp Z, let X slide
              curZ = prevZ <= crate.z ? backZ : frontZ;
              blockedZ = true;
            }
          }
        }
      }

      // Final safety depenetration clamp if still strictly inside expanded AABB
      if (curX > leftX + eps && curX < rightX - eps && curZ > backZ + eps && curZ < frontZ - eps) {
        const penLeft = Math.abs(curX - leftX);
        const penRight = Math.abs(rightX - curX);
        const penBack = Math.abs(curZ - backZ);
        const penFront = Math.abs(frontZ - curZ);
        const minPen = Math.min(penLeft, penRight, penBack, penFront);
        if (minPen === penLeft && leftX >= minX) {
          curX = leftX;
          blockedX = true;
        } else if (minPen === penRight && rightX <= maxX) {
          curX = rightX;
          blockedX = true;
        } else if (minPen === penBack && backZ >= CAREER_FLOOR_MIN_Z) {
          curZ = backZ;
          blockedZ = true;
        } else if (frontZ <= CAREER_FLOOR_MAX_Z) {
          curZ = frontZ;
          blockedZ = true;
        }
      }
    }

    return {
      x: Math.max(minX, Math.min(maxX, curX)),
      z: Math.max(CAREER_FLOOR_MIN_Z, Math.min(CAREER_FLOOR_MAX_Z, curZ)),
      blockedX,
      blockedZ
    };
  }

  private static segmentIntersectsAABB(
    x1: number,
    z1: number,
    x2: number,
    z2: number,
    minX: number,
    maxX: number,
    minZ: number,
    maxZ: number
  ): boolean {
    const dx = x2 - x1;
    const dz = z2 - z1;
    let tMin = 0;
    let tMax = 1;

    if (Math.abs(dx) < 1e-8) {
      if (x1 <= minX || x1 >= maxX) return false;
    } else {
      const tx1 = (minX - x1) / dx;
      const tx2 = (maxX - x1) / dx;
      tMin = Math.max(tMin, Math.min(tx1, tx2));
      tMax = Math.min(tMax, Math.max(tx1, tx2));
      if (tMin >= tMax) return false;
    }

    if (Math.abs(dz) < 1e-8) {
      if (z1 <= minZ || z1 >= maxZ) return false;
    } else {
      const tz1 = (minZ - z1) / dz;
      const tz2 = (maxZ - z1) / dz;
      tMin = Math.max(tMin, Math.min(tz1, tz2));
      tMax = Math.min(tMax, Math.max(tz1, tz2));
      if (tMin >= tMax) return false;
    }

    return tMax > 1e-5 && tMin < 1 - 1e-5;
  }

  public isCrateBetweenEnemyAndPlayer(e: CareerEnemy): boolean {
    const px = this.player.position.x;
    const pz = this.playerZ;
    for (const crate of this.crates) {
      if (crate.broken) continue;
      if (this.player.position.y >= crate.height - 0.02) continue;

      // If both enemy and player lie entirely on the same outer side of the crate, the crate does not separate them
      if (e.x <= crate.x - crate.halfX && px <= crate.x - crate.halfX) continue;
      if (e.x >= crate.x + crate.halfX && px >= crate.x + crate.halfX) continue;
      if (e.z <= crate.z - crate.halfZ && pz <= crate.z - crate.halfZ) continue;
      if (e.z >= crate.z + crate.halfZ && pz >= crate.z + crate.halfZ) continue;

      const padX = crate.halfX + Math.min(e.radiusX, this.player.hurtboxRadius) * 0.55;
      const padZ = crate.halfZ + Math.min(e.radiusZ, CAREER_FIGHTER_CRATE_DEPTH_RADIUS) * 0.65;
      if (
        CareerMode.segmentIntersectsAABB(
          e.x,
          e.z,
          px,
          pz,
          crate.x - padX,
          crate.x + padX,
          crate.z - padZ,
          crate.z + padZ
        )
      ) {
        return true;
      }
    }
    return false;
  }

  private clampEnemyVisualOffsetX(e: CareerEnemy, offsetX: number): number {
    if (Math.abs(offsetX) < 1e-4) return 0;
    let clampedWorldX = e.x + offsetX;
    for (const crate of this.crates) {
      if (crate.broken) continue;
      const extX = crate.halfX + e.radiusX;
      const extZ = crate.halfZ + e.radiusZ;
      if (Math.abs(e.z - crate.z) < extZ) {
        if (e.x <= crate.x - extX + 1e-3 && clampedWorldX > crate.x - extX) {
          clampedWorldX = crate.x - extX;
        } else if (e.x >= crate.x + extX - 1e-3 && clampedWorldX < crate.x + extX) {
          clampedWorldX = crate.x + extX;
        }
      }
    }
    return clampedWorldX - e.x;
  }

  private computeEnemyChaseTarget(
    e: CareerEnemy
  ): { targetX: number; targetZ: number; isDetouring: boolean } {
    const px = this.player.position.x;
    const pz = this.playerZ;
    const dirToPlayerX: 1 | -1 = px >= e.x ? 1 : -1;
    let goalX = px - dirToPlayerX * (e.attackRange * 0.85);
    const goalZ = pz;

    // 1. If default stand X falls inside an intact crate or leaves the crate between goalX and the player,
    // place goalX on the player's side of the crate so the enemy detours all the way around to engage.
    for (const crate of this.crates) {
      if (crate.broken) continue;
      const extX = crate.halfX + e.radiusX;
      const extZ = crate.halfZ + e.radiusZ;
      const goalInZ = Math.abs(goalZ - crate.z) < extZ + 0.04;
      const goalInX = Math.abs(goalX - crate.x) < extX + 0.04;
      const crateBetweenGoalAndPlayerX =
        goalInZ &&
        ((px <= crate.x - crate.halfX && goalX > crate.x - extX - 0.04) ||
          (px >= crate.x + crate.halfX && goalX < crate.x + extX + 0.04));

      if ((goalInX && goalInZ) || crateBetweenGoalAndPlayerX) {
        if (px < crate.x) {
          goalX = crate.x - extX - 0.08;
        } else {
          goalX = crate.x + extX + 0.08;
        }
      }
    }

    goalX = Math.max(this.scrollMinX + 0.6, Math.min(this.scrollMaxX - 0.6, goalX));

    // 2. Find nearest intact crate obstructing the chase path
    let blockingCrate: CareerCrate | null = null;
    let minCrateDist = Infinity;

    for (const crate of this.crates) {
      if (crate.broken) continue;
      const extX = crate.halfX + e.radiusX;
      const extZ = crate.halfZ + e.radiusZ;

      const intersectsGoal = CareerMode.segmentIntersectsAABB(
        e.x,
        e.z,
        goalX,
        goalZ,
        crate.x - extX - 0.02,
        crate.x + extX + 0.02,
        crate.z - extZ - 0.02,
        crate.z + extZ + 0.02
      );
      const intersectsPlayer = CareerMode.segmentIntersectsAABB(
        e.x,
        e.z,
        px,
        pz,
        crate.x - extX - 0.02,
        crate.x + extX + 0.02,
        crate.z - extZ - 0.02,
        crate.z + extZ + 0.02
      );
      const passingCrateX =
        e.detourCrateId === crate.id &&
        Math.abs(e.x - crate.x) < extX + 0.06 &&
        ((px < crate.x && e.x > crate.x - extX - 0.02) ||
          (px >= crate.x && e.x < crate.x + extX + 0.02));

      if (intersectsGoal || intersectsPlayer || passingCrateX) {
        const d = Math.hypot(crate.x - e.x, crate.z - e.z);
        if (d < minCrateDist) {
          minCrateDist = d;
          blockingCrate = crate;
        }
      }
    }

    if (!blockingCrate) {
      e.detourCrateId = null;
      e.detourDirZ = 0;
      return { targetX: goalX, targetZ: goalZ, isDetouring: false };
    }

    const c = blockingCrate;
    const extX = c.halfX + e.radiusX;
    const extZ = c.halfZ + e.radiusZ;

    // Check if enemy is against the front/back Z face while player is across the crate in Z
    const enemyInCrateXSpan = Math.abs(e.x - c.x) < extX + 0.03;
    const enemyOutsideCrateZ = Math.abs(e.z - c.z) >= extZ - 0.01;
    const oppositeSidesZ = (e.z - c.z) * (pz - c.z) < 0;

    if (enemyInCrateXSpan && enemyOutsideCrateZ && oppositeSidesZ) {
      const leftClearX = c.x - extX - 0.08;
      const rightClearX = c.x + extX + 0.08;
      const canGoLeft = leftClearX >= this.scrollMinX + 0.6;
      const canGoRight = rightClearX <= this.scrollMaxX - 0.6;
      const costLeft = canGoLeft ? Math.abs(e.x - leftClearX) + 0.6 * Math.abs(px - leftClearX) : 999;
      const costRight = canGoRight ? Math.abs(e.x - rightClearX) + 0.6 * Math.abs(px - rightClearX) : 999;
      const detourX = costLeft <= costRight ? leftClearX : rightClearX;
      const safeZ = e.z < c.z ? Math.min(e.z, c.z - extZ - 0.04) : Math.max(e.z, c.z + extZ + 0.04);
      return { targetX: detourX, targetZ: safeZ, isDetouring: true };
    }

    // Steer around available front (+Z) or back (-Z) gap with locked direction to prevent jitter
    const backGapZ = Math.max(CAREER_FLOOR_MIN_Z + 0.03, c.z - extZ - 0.08);
    const frontGapZ = Math.min(CAREER_FLOOR_MAX_Z - 0.03, c.z + extZ + 0.08);
    const backAvailable = c.z - extZ - 0.01 >= CAREER_FLOOR_MIN_Z;
    const frontAvailable = c.z + extZ + 0.01 <= CAREER_FLOOR_MAX_Z;

    if (e.detourCrateId !== c.id || e.detourDirZ === 0) {
      const backCost = backAvailable
        ? Math.abs(e.z - backGapZ) + 0.7 * Math.abs(pz - backGapZ) - (c.z > 0 ? 0.16 : 0)
        : 999;
      const frontCost = frontAvailable
        ? Math.abs(e.z - frontGapZ) + 0.7 * Math.abs(pz - frontGapZ) - (c.z < 0 ? 0.16 : 0)
        : 999;
      e.detourCrateId = c.id;
      e.detourDirZ = backCost <= frontCost ? -1 : 1;
    }

    const detourZ = e.detourDirZ < 0 ? backGapZ : frontGapZ;
    const clearedZ =
      e.detourDirZ < 0 ? e.z <= c.z - extZ - 0.025 : e.z >= c.z + extZ + 0.025;

    if (!clearedZ) {
      // Phase 1: Steer to the open front/back gap corner on the enemy's current X side
      const cornerX =
        e.x >= c.x
          ? Math.max(goalX, c.x + extX + 0.03)
          : Math.min(goalX, c.x - extX - 0.03);
      return { targetX: cornerX, targetZ: detourZ, isDetouring: true };
    }

    // Phase 2: In the open Z gap — traverse horizontally past the crate while holding safe Z
    const safeGapZ =
      e.detourDirZ < 0 ? Math.min(goalZ, detourZ) : Math.max(goalZ, detourZ);
    return { targetX: goalX, targetZ: safeGapZ, isDetouring: true };
  }

  private tryPickupWeaponNearPlayer(maxDist: number = 1.25): boolean {
    for (const pickup of this.pickups) {
      if (pickup.collected) continue;
      const dx = Math.abs(this.player.position.x - pickup.x);
      const dz = Math.abs(this.playerZ - pickup.z);
      if (dx <= maxDist && dz <= CAREER_DEPTH_TOLERANCE) {
        pickup.collected = true;
        pickup.mesh.visible = false;
        this.weapon = {
          type: pickup.type,
          usesLeft: pickup.uses,
          maxUses: pickup.uses
        };
        this.score += 50;
        this.audio.playMenuSelect();
        this.updatePlayerWeaponVisual();
        return true;
      }
    }
    return false;
  }

  private updateWaves(): void {
    const waves = this.missionDef.waves;
    if (this.waveClearedCount >= waves.length) return;

    const wave = waves[this.currentWaveIdx];
    if (!wave) return;

    if (!this.waveActive) {
      if (this.player.position.x >= wave.triggerX) {
        this.spawnWave(wave);
      }
    } else {
      let hasAlive = false;
      for (let i = 0; i < this.enemies.length; i++) {
        if (!this.enemies[i].isKO) {
          hasAlive = true;
          break;
        }
      }
      if (!hasAlive) {
        this.waveActive = false;
        this.waveClearedCount++;
        this.score += wave.isBoss ? 1000 : 250;
        this.currentWaveIdx++;

        if (this.currentWaveIdx < waves.length) {
          this.scrollMaxX = waves[this.currentWaveIdx].lockMaxX;
          this.goPrompt = true;
          this.audio.playComboComplete();
        } else {
          this.goPrompt = false;
        }
      }
    }
  }

  private spawnWave(wave: WaveDef): void {
    this.waveActive = true;
    this.goPrompt = false;
    this.scrollMinX = wave.lockMinX;
    this.scrollMaxX = wave.lockMaxX;

    for (let i = 0; i < wave.spawns.length; i++) {
      const s = wave.spawns[i];
      const spawnX = Math.max(wave.lockMinX + 0.8, Math.min(wave.lockMaxX - 0.8, wave.triggerX + s.offsetX));
      const enemy = this.createEnemy(`${wave.id}_${i}_${s.name}`, s.name, s.archetype, spawnX, s.z);
      this.resolveEnemyCrateCollisions(enemy, enemy.x, enemy.z);
      enemy.mesh.position.set(enemy.x, enemy.y, enemy.z);
      this.enemies.push(enemy);
      this.entityGroup.add(enemy.mesh);
    }
  }

  private updatePlayerAttacks(): void {
    const p = this.player;
    if (!p.isAttacking || !p.currentAttack) return;

    const atk = p.currentAttack;
    if (p.attackTimer < atk.activeStart || p.attackTimer > atk.activeEnd) return;

    const isPunch = atk.type.startsWith('punch');
    const usingWeapon = isPunch && this.weapon !== null;
    const range = usingWeapon
      ? (this.weapon!.type === 'pipe' ? 2.35 : 1.95)
      : atk.range + 0.35;
    const damage = usingWeapon
      ? (this.weapon!.type === 'pipe' ? 22 : 20)
      : (isPunch ? 12 : 16);

    let weaponHitSomething = false;

    // 1. Check breakable crates (hittable from immediately outside all 4 collision faces)
    for (const crate of this.crates) {
      if (crate.broken || this.playerAttackHitIds.has(crate.id)) continue;
      const dx = crate.x - p.position.x;
      const dz = Math.abs(crate.z - this.playerZ);
      const backMargin = crate.halfX + 0.25;
      const maxHitDz = Math.max(
        CAREER_DEPTH_TOLERANCE + 0.15,
        crate.halfZ + CAREER_FIGHTER_CRATE_DEPTH_RADIUS + 0.22
      );
      const facingOk =
        (p.facing === 1 && dx >= -backMargin && dx <= range) ||
        (p.facing === -1 && dx <= backMargin && -dx <= range);
      if (facingOk && dz <= maxHitDz) {
        this.playerAttackHitIds.add(crate.id);
        this.breakCrate(crate);
        weaponHitSomething = true;
      }
    }

    // 2. Check enemy NPCs (strict depth-aware hit detection)
    for (const enemy of this.enemies) {
      if (enemy.isKO || this.playerAttackHitIds.has(enemy.id)) continue;
      const dx = enemy.x - p.position.x;
      const dz = Math.abs(enemy.z - this.playerZ);
      const dy = Math.abs(enemy.y - p.position.y);
      const facingOk = (p.facing === 1 && dx > -0.35 && dx <= range) || (p.facing === -1 && dx < 0.35 && -dx <= range);

      if (facingOk && dz <= CAREER_DEPTH_TOLERANCE && dy <= 1.65) {
        this.playerAttackHitIds.add(enemy.id);
        this.damageEnemy(enemy, damage, p.facing * (usingWeapon ? 4.2 : 2.8));
        weaponHitSomething = true;
      }
    }

    // Decrement limited-use weapon durability once per swing that connects
    if (usingWeapon && weaponHitSomething && this.weapon) {
      this.weapon.usesLeft = Math.max(0, this.weapon.usesLeft - 1);
      if (this.weapon.usesLeft <= 0) {
        this.weapon = null;
      }
      this.updatePlayerWeaponVisual();
    }
  }

  private breakCrate(crate: CareerCrate): void {
    crate.broken = true;
    crate.mesh.visible = false;
    this.score += 100;
    this.audio.playPunchImpact(true);
    this.vfx.spawnHitSparks(new THREE.Vector3(crate.x, 0.7, crate.z), 0xd97706, 16);

    const uses = crate.dropWeapon === 'pipe' ? 5 : 4;
    const pickupMesh = this.createPickupMesh(crate.dropWeapon);
    pickupMesh.position.set(crate.x, 0.32, crate.z);
    this.entityGroup.add(pickupMesh);
    this.pickups.push({
      id: `pickup_${crate.id}`,
      type: crate.dropWeapon,
      uses,
      x: crate.x,
      z: crate.z,
      collected: false,
      bobTime: 0,
      mesh: pickupMesh
    });
  }

  private static isBossArchetype(archetype: EnemyArchetype): boolean {
    return archetype === 'boss' || archetype === 'boss_railyard';
  }

  public damageEnemy(enemy: CareerEnemy, damage: number, knockbackX: number): void {
    if (enemy.isKO) return;
    const isBoss = CareerMode.isBossArchetype(enemy.archetype);
    enemy.hp = Math.max(0, enemy.hp - damage);
    enemy.vx = knockbackX;
    enemy.hitStunTimer = isBoss ? 0.16 : 0.28;
    enemy.hitFlashTimer = 0.14;
    enemy.isAttacking = false;
    enemy.attackWindup = 0;
    enemy.attackRecoveryTimer = 0;
    if (enemy.windupRingMesh) enemy.windupRingMesh.visible = false;
    this.score += 25;

    this.audio.playPunchImpact(damage >= 16);
    this.vfx.spawnHitSparks(new THREE.Vector3(enemy.x, 1.15, enemy.z), damage >= 20 ? 0xff4500 : 0xffe600, 12);

    const hpRatio = Math.max(0.001, enemy.hp / enemy.maxHp);
    enemy.hpFillMesh.scale.x = hpRatio;
    enemy.hpFillMesh.position.x = -(1 - hpRatio) * 0.45;

    if (enemy.hp <= 0) {
      enemy.isKO = true;
      enemy.koTimer = enemy.punk3d ? 1.25 : 0.85;
      enemy.punk3d?.playState('ko', true);
      this.enemiesDefeated++;
      this.score += enemy.scoreValue;
      this.vfx.triggerScreenShake(isBoss ? 0.45 : 0.16);
    } else {
      enemy.punk3d?.playState('hit', true);
    }
  }

  public triggerPoliceBackup(): boolean {
    if (this.status !== 'playing') return false;
    if (this.backupCharges <= 0 || this.backupActiveTimer > 0) return false;

    this.backupCharges = 0;
    this.backupActiveTimer = CAREER_BACKUP_DURATION;
    this.policeStrobeTime = 0;
    this.audio.playSpecialByCharacter('thunder_kick');
    this.vfx.triggerScreenShake(0.22);

    // Spawn 2 allied police officers flanking the player
    const offsets: [number, number][] = [
      [-1.8, -0.85],
      [-2.4, 0.85]
    ];

    for (let i = 0; i < 2; i++) {
      const ox = Math.max(this.scrollMinX + 0.8, Math.min(this.scrollMaxX - 0.8, this.player.position.x + offsets[i][0]));
      const oz = Math.max(CAREER_FLOOR_MIN_Z + 0.2, Math.min(CAREER_FLOOR_MAX_Z - 0.2, this.playerZ + offsets[i][1]));
      const { group, muzzle } = this.createOfficerMesh(i);
      group.position.set(ox, 0, oz);
      this.entityGroup.add(group);
      this.officers.push({
        id: i + 1,
        x: ox,
        z: oz,
        facing: 1,
        fireCooldown: 0.25 + i * 0.22,
        muzzleTimer: 0,
        mesh: group,
        muzzleMesh: muzzle
      });
    }

    if (this.policeStrobeMesh) {
      this.policeStrobeMesh.visible = true;
    }
    return true;
  }

  private updatePoliceBackup(dt: number): void {
    if (this.backupActiveTimer <= 0) return;

    this.backupActiveTimer = Math.max(0, this.backupActiveTimer - dt);
    this.policeStrobeTime += dt;

    if (this.policeStrobeMesh) {
      this.policeStrobeMesh.position.set(this.cameraX, 4.6, -2.5);
      const mat = this.policeStrobeMesh.material as THREE.MeshBasicMaterial;
      mat.color.setHex(Math.floor(this.policeStrobeTime * 10) % 2 === 0 ? 0x2563eb : 0xef4444);
    }

    if (this.backupActiveTimer <= 0) {
      // Allied officers leave cleanly
      for (const o of this.officers) {
        const plane = o.mesh.children[0] as THREE.Mesh | undefined;
        if (plane && plane.material) {
          (plane.material as THREE.Material).dispose();
        }
        this.entityGroup.remove(o.mesh);
      }
      this.officers = [];
      if (this.policeStrobeMesh) {
        this.policeStrobeMesh.visible = false;
      }
      return;
    }

    for (let idx = 0; idx < this.officers.length; idx++) {
      const officer = this.officers[idx];

      if (officer.muzzleTimer > 0) {
        officer.muzzleTimer = Math.max(0, officer.muzzleTimer - dt);
        officer.muzzleMesh.visible = officer.muzzleTimer > 0;
      }

      // Gently escort near player's left flank while staying inside scroll bounds
      const desiredX = Math.max(this.scrollMinX + 0.9, Math.min(this.scrollMaxX - 0.9, this.player.position.x - (1.7 + idx * 0.7)));
      const desiredZ = idx === 0 ? -0.9 : 0.9;
      officer.x += (desiredX - officer.x) * Math.min(1, dt * 3.2);
      officer.z += (desiredZ - officer.z) * Math.min(1, dt * 3.2);

      // Find nearest living enemy NPC within firing range (NEVER targets the player!)
      let nearest: CareerEnemy | null = null;
      let nearestDist = 11.5;
      for (let eIdx = 0; eIdx < this.enemies.length; eIdx++) {
        const enemy = this.enemies[eIdx];
        if (enemy.isKO) continue;
        const d = Math.hypot(enemy.x - officer.x, enemy.z - officer.z);
        if (d < nearestDist) {
          nearestDist = d;
          nearest = enemy;
        }
      }

      if (nearest) {
        officer.facing = nearest.x >= officer.x ? 1 : -1;
        officer.fireCooldown -= dt;
        if (officer.fireCooldown <= 0) {
          officer.fireCooldown = 0.62;
          officer.muzzleTimer = 0.08;
          officer.muzzleMesh.visible = true;
          this.spawnBulletTracer(officer.x + officer.facing * 0.45, 1.25, officer.z, nearest.x, 1.15, nearest.z);
          this.damageEnemy(nearest, 11, officer.facing * 1.4);
        }
      } else {
        officer.facing = this.player.facing;
      }

      officer.mesh.position.set(officer.x, 0, officer.z);
      officer.mesh.scale.x = officer.facing;
    }
  }

  private spawnBulletTracer(x1: number, y1: number, z1: number, x2: number, y2: number, z2: number): void {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const dz = z2 - z1;
    const len = Math.max(0.2, Math.hypot(dx, dy, dz));
    const shared = CareerMode.getSharedAssets();
    const mesh = new THREE.Mesh(shared.tracerUnitGeo, shared.tracerMat);
    mesh.scale.set(len, 1, 1);
    mesh.position.set((x1 + x2) * 0.5, (y1 + y2) * 0.5, (z1 + z2) * 0.5);
    mesh.rotation.y = -Math.atan2(dz, dx);
    this.entityGroup.add(mesh);
    this.tracers.push({ mesh, life: 0.09 });
  }

  private updateTracers(dt: number): void {
    for (let i = this.tracers.length - 1; i >= 0; i--) {
      this.tracers[i].life -= dt;
      if (this.tracers[i].life <= 0) {
        this.entityGroup.remove(this.tracers[i].mesh);
        this.tracers.splice(i, 1);
      }
    }
  }

  private updatePickups(dt: number): void {
    for (const p of this.pickups) {
      if (p.collected) continue;
      p.bobTime += dt * 4.2;
      p.mesh.position.y = 0.32 + Math.sin(p.bobTime) * 0.08;
      p.mesh.rotation.y += dt * 1.8;
    }
  }

  private updateEnemies(dt: number): void {
    const p = this.player;

    for (let i = this.enemies.length - 1; i >= 0; i--) {
      const e = this.enemies[i];
      e.animTime += dt;

      if (e.isKO) {
        e.koTimer -= dt;
        if (e.punk3d) {
          e.punk3d.setHitFlash(false);
          e.punk3d.update(dt, 0, 0, e.facing);
        } else {
          e.mesh.rotation.z = e.facing * Math.min(1.45, (0.85 - e.koTimer) * 4.0);
          e.mesh.position.y = Math.max(-0.2, e.mesh.position.y - dt * 0.5);
        }
        if (e.koTimer <= 0) {
          this.disposeEnemy(e);
          this.enemies.splice(i, 1);
        }
        continue;
      }

      if (e.hitFlashTimer > 0) {
        e.hitFlashTimer = Math.max(0, e.hitFlashTimer - dt);
        if (e.punk3d) {
          e.punk3d.setHitFlash(e.hitFlashTimer > 0);
        } else if (e.spriteMesh) {
          (e.spriteMesh.material as THREE.MeshBasicMaterial).color.setHex(e.hitFlashTimer > 0 ? 0xff9999 : 0xffffff);
        }
      }

      e.moveVx = 0;
      e.moveVz = 0;
      const prevX = e.x;
      const prevZ = e.z;
      let isChasing = false;

      if (e.hitStunTimer > 0) {
        e.hitStunTimer = Math.max(0, e.hitStunTimer - dt);
        e.x += e.vx * dt;
        e.vx *= 0.86;
        e.punk3d?.playState('hit');
      } else {
        const dx = p.position.x - e.x;
        const dz = this.playerZ - e.z;
        e.facing = dx >= 0 ? 1 : -1;
        const isBoss = CareerMode.isBossArchetype(e.archetype);
        const sprite = e.spriteMesh;
        const windupRing = e.windupRingMesh;

        if (e.attackCooldown > 0) {
          e.attackCooldown = Math.max(0, e.attackCooldown - dt);
        }
        if (e.attackRecoveryTimer > 0) {
          e.attackRecoveryTimer = Math.max(0, e.attackRecoveryTimer - dt);
        }

        if (e.isAttacking) {
          e.attackWindup -= dt;
          e.punk3d?.playState('attack');
          // Clear visual windup brace & forward strike lunge (clamped against intact crates)
          if (sprite && !e.punk3d) {
            if (e.attackWindup >= 0.14) {
              // Windup telegraph: brace back & slight coil
              const windupP = Math.min(1, (e.attackWindupMax - e.attackWindup) / Math.max(0.05, e.attackWindupMax - 0.14));
              sprite.position.x = this.clampEnemyVisualOffsetX(e, -e.facing * (isBoss ? 0.22 : 0.10) * windupP);
              sprite.rotation.z = e.facing * (isBoss ? 0.11 : 0.04) * windupP;
              if (e.hitFlashTimer <= 0 && isBoss) {
                (sprite.material as THREE.MeshBasicMaterial).color.setHex(0xffd166);
              }
              if (windupRing) {
                windupRing.visible = true;
                const s = 0.75 + windupP * 0.45;
                windupRing.scale.set(s, s, 1);
              }
            } else {
              // Active strike lunge (clamped so visual lunge never penetrates an intact crate)
              sprite.position.x = this.clampEnemyVisualOffsetX(e, e.facing * (isBoss ? 0.36 : 0.24));
              sprite.rotation.z = -e.facing * (isBoss ? 0.12 : 0.05);
              if (e.hitFlashTimer <= 0) {
                (sprite.material as THREE.MeshBasicMaterial).color.setHex(0xffffff);
              }
              if (windupRing) windupRing.visible = false;
            }
          }

          if (e.attackWindup <= 0.14 && !e.hasHitPlayerThisSwing) {
            e.hasHitPlayerThisSwing = true;
            const hitDx = Math.abs(p.position.x - e.x);
            const hitDz = Math.abs(this.playerZ - e.z);
            const hitDy = Math.abs(p.position.y - e.y);
            if (
              hitDx <= e.attackRange + 0.25 &&
              hitDz <= CAREER_DEPTH_TOLERANCE &&
              hitDy <= 1.2 &&
              this.playerInvulnTimer <= 0 &&
              !this.isCrateBetweenEnemyAndPlayer(e)
            ) {
              p.takeDamage(e.damage, e.facing, isBoss ? 4.4 : 2.5, 'mid');
              this.playerInvulnTimer = 0.45;
              this.audio.playPunchImpact(isBoss);
              this.vfx.spawnHitSparks(new THREE.Vector3(p.position.x, 1.15, this.playerZ), e.archetype === 'boss_railyard' ? 0xf59e0b : 0xef4444, 14);
              this.vfx.triggerScreenShake(isBoss ? 0.32 : 0.15);
            }
          }

          if (e.attackWindup <= 0) {
            e.isAttacking = false;
            e.attackRecoveryTimer = e.archetype === 'boss_railyard' ? 0.36 : isBoss ? 0.26 : 0.15;
            if (sprite) {
              sprite.position.x = 0;
              sprite.rotation.z = 0;
              if (e.hitFlashTimer <= 0) {
                (sprite.material as THREE.MeshBasicMaterial).color.setHex(0xffffff);
              }
            }
            if (windupRing) windupRing.visible = false;
            e.punk3d?.playState('idle');
          }
        } else if (e.attackRecoveryTimer > 0) {
          // Visually readable post-attack recovery pause before resuming pursuit
          if (sprite && !e.punk3d) {
            const recP = e.attackRecoveryTimer / (e.archetype === 'boss_railyard' ? 0.36 : 0.26);
            sprite.position.x = this.clampEnemyVisualOffsetX(e, e.facing * 0.10 * recP);
            sprite.rotation.z = -e.facing * 0.05 * recP;
          }
          if (windupRing) windupRing.visible = false;
          e.punk3d?.playState('idle');
        } else {
          if (sprite && !e.punk3d) {
            sprite.position.x = 0;
            sprite.rotation.z = 0;
          }
          if (windupRing) windupRing.visible = false;
          // Approach player in depth-aware fashion (do not start attack through a crate separating enemy and player)
          const absDx = Math.abs(dx);
          const absDz = Math.abs(dz);
          const crateSeparating = this.isCrateBetweenEnemyAndPlayer(e);

          if (
            absDx <= e.attackRange &&
            absDz <= CAREER_DEPTH_TOLERANCE * 0.72 &&
            e.attackCooldown <= 0 &&
            !crateSeparating
          ) {
            e.isAttacking = true;
            const windupDur = e.archetype === 'boss_railyard' ? 0.48 : isBoss ? 0.42 : 0.34;
            e.attackWindup = windupDur;
            e.attackWindupMax = windupDur;
            e.attackCooldown = e.archetype === 'boss_railyard' ? 1.25 : isBoss ? 1.15 : 1.35;
            e.hasHitPlayerThisSwing = false;
            if (windupRing) {
              windupRing.visible = true;
              windupRing.scale.set(0.75, 0.75, 1);
            }
            e.punk3d?.playState('attack', true);
          } else {
            isChasing = true;
            const chaseTarget = this.computeEnemyChaseTarget(e);
            const moveDx = chaseTarget.targetX - e.x;
            const moveDz = chaseTarget.targetZ - e.z;
            const dist = Math.hypot(moveDx, moveDz) || 1;
            const zSpeedMult = chaseTarget.isDetouring ? 0.82 : 0.65;
            e.moveVx = (moveDx / dist) * e.speed;
            e.moveVz = (moveDz / dist) * (e.speed * zSpeedMult);
            e.x += e.moveVx * dt;
            e.z += e.moveVz * dt;
          }
        }
      }

      // Clamp enemy inside active wave lock & street depth, then resolve intact crate collisions
      e.x = Math.max(this.scrollMinX + 0.6, Math.min(this.scrollMaxX - 0.6, e.x));
      e.z = Math.max(CAREER_FLOOR_MIN_Z, Math.min(CAREER_FLOOR_MAX_Z, e.z));
      this.resolveEnemyCrateCollisions(e, prevX, prevZ);

      if (isChasing) {
        if (dt > 1e-5) {
          e.moveVx = (e.x - prevX) / dt;
          e.moveVz = (e.z - prevZ) / dt;
        }
        const actualSpeed = Math.hypot(e.moveVx, e.moveVz);
        e.punk3d?.playState(actualSpeed > 0.12 ? 'walk' : 'idle');
      }

      if (e.punk3d) {
        e.mesh.position.set(e.x, e.y, e.z);
        e.punk3d.update(dt, e.moveVx, e.moveVz, e.facing);
      } else {
        const isMoving = Math.hypot(e.moveVx, e.moveVz) > 0.12;
        const walkBob = e.hitStunTimer <= 0 && !e.isAttacking && isMoving ? Math.abs(Math.sin(e.animTime * 8.5)) * 0.05 : 0;
        e.mesh.position.set(e.x, e.y + walkBob, e.z);
        if (e.spriteMesh) {
          e.spriteMesh.scale.x = e.facing;
        }
      }
    }
  }

  private resolveSoftOverlap(): void {
    const minDist = 0.82;
    const minX = this.scrollMinX + 0.6;
    const maxX = this.scrollMaxX - 0.6;
    const n = this.enemies.length;

    // Separate enemies from each other on the same depth lane without pushing into intact crates
    for (let i = 0; i < n; i++) {
      const a = this.enemies[i];
      if (a.isKO) continue;
      for (let j = i + 1; j < n; j++) {
        const b = this.enemies[j];
        if (b.isKO) continue;
        if (Math.abs(a.z - b.z) > 0.65) continue;
        const dx = b.x - a.x;
        const absDx = Math.abs(dx);
        if (absDx < minDist) {
          const push = (minDist - absDx) * 0.5;
          const dir = dx >= 0 ? 1 : -1;
          const prevAX = a.x;
          const prevAZ = a.z;
          const prevBX = b.x;
          const prevBZ = b.z;

          a.x = Math.max(minX, Math.min(maxX, a.x - dir * push));
          this.resolveEnemyCrateCollisions(a, prevAX, prevAZ);

          b.x = Math.max(minX, Math.min(maxX, b.x + dir * push));
          this.resolveEnemyCrateCollisions(b, prevBX, prevBZ);
        }
      }
    }

    // Soft separation between grounded player and enemies on same depth lane without pushing into intact crates
    if (this.player.position.y < 0.7) {
      for (let i = 0; i < n; i++) {
        const e = this.enemies[i];
        if (e.isKO) continue;
        if (Math.abs(e.z - this.playerZ) > 0.58) continue;
        const dx = e.x - this.player.position.x;
        const absDx = Math.abs(dx);
        if (absDx < 0.72) {
          const push = (0.72 - absDx) * 0.5;
          const dir = dx >= 0 ? 1 : -1;
          const prevEX = e.x;
          const prevEZ = e.z;
          e.x = Math.max(minX, Math.min(maxX, e.x + dir * push));
          const blocked = this.resolveEnemyCrateCollisions(e, prevEX, prevEZ);
          if (blocked.blockedX) {
            const zDir = this.playerZ <= e.z ? 1 : -1;
            e.z = Math.max(CAREER_FLOOR_MIN_Z, Math.min(CAREER_FLOOR_MAX_Z, e.z + zDir * push));
            this.resolveEnemyCrateCollisions(e, prevEX, prevEZ);
          }
        }
      }
    }

    // Sync mesh coordinates after any separation adjustments
    for (let i = 0; i < n; i++) {
      const e = this.enemies[i];
      if (e.isKO) continue;
      e.mesh.position.x = e.x;
      e.mesh.position.z = e.z;
    }
  }

  public getHUDState(): CareerHUDState {
    let activeBoss: CareerEnemy | null = null;
    for (let i = 0; i < this.enemies.length; i++) {
      const e = this.enemies[i];
      if (!e.isKO && CareerMode.isBossArchetype(e.archetype)) {
        activeBoss = e;
        break;
      }
    }
    const waves = this.missionDef.waves;
    const waveDef = waves[Math.min(this.currentWaveIdx, waves.length - 1)];

    return {
      missionId: this.missionId,
      missionTitle: this.missionDef.title,
      fighterName: this.config.name,
      hp: Math.ceil(this.player.health),
      maxHp: this.config.stats.maxHealth,
      score: this.score,
      waveIndex: Math.min(this.currentWaveIdx + 1, waves.length),
      totalWaves: waves.length,
      waveLabel: waveDef ? waveDef.label : 'MISSION CLEAR',
      goPrompt: this.goPrompt,
      weapon: this.weapon ? { ...this.weapon } : null,
      backupCharges: this.backupCharges,
      backupActiveTimer: this.backupActiveTimer,
      bossName: activeBoss ? activeBoss.name : null,
      bossHp: activeBoss ? Math.ceil(activeBoss.hp) : 0,
      bossMaxHp: activeBoss ? activeBoss.maxHp : 0,
      enemiesDefeated: this.enemiesDefeated,
      status: this.status
    };
  }

  // --- VISUAL BUILDERS (Original Street Legends 2.5D Street & Night Rail-Yard, Enemies, Crates, Pickups, Police) ---

  private buildEnvironment(): void {
    if (this.missionDef.envTheme === 'railyard') {
      this.buildRailYardEnvironment();
    } else {
      this.buildStreetEnvironment();
    }
  }

  private buildRailYardEnvironment(): void {
    const len = this.missionDef.streetLength;

    // Dark gravel & ballast rail-yard ground plane (strictly below y = 0 so shoes & shadows never clip)
    const groundGeo = new THREE.PlaneGeometry(len + 28, 7.2);
    const groundMat = new THREE.MeshStandardMaterial({ color: 0x12161f, roughness: 0.94, metalness: 0.08 });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI * 0.5;
    ground.position.set(len * 0.5, -0.012, 0);
    ground.receiveShadow = true;
    this.envGroup.add(ground);

    // Parallel sunken steel railway tracks & wooden sleepers flush with floor (y <= -0.002) along top & bottom lanes
    const railMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.85, roughness: 0.28 });
    const tieMat = new THREE.MeshBasicMaterial({ color: 0x292018 });
    for (const trackCenterZ of [-1.25, 1.15]) {
      const railA = new THREE.Mesh(new THREE.PlaneGeometry(len + 24, 0.09), railMat);
      railA.rotation.x = -Math.PI * 0.5;
      railA.position.set(len * 0.5, -0.002, trackCenterZ - 0.34);
      const railB = new THREE.Mesh(new THREE.PlaneGeometry(len + 24, 0.09), railMat);
      railB.rotation.x = -Math.PI * 0.5;
      railB.position.set(len * 0.5, -0.002, trackCenterZ + 0.34);
      this.envGroup.add(railA, railB);
    }

    const tieGeo = new THREE.PlaneGeometry(0.24, 1.02);
    for (let x = -4; x <= len + 8; x += 1.25) {
      for (const trackCenterZ of [-1.25, 1.15]) {
        const tie = new THREE.Mesh(tieGeo, tieMat);
        tie.rotation.x = -Math.PI * 0.5;
        tie.position.set(x, -0.004, trackCenterZ);
        this.envGroup.add(tie);
      }
    }

    // Yellow/black industrial hazard stripe line along the rear loading platform edge (strictly behind walkable floor)
    const platformGeo = new THREE.BoxGeometry(len + 24, 0.34, 1.5);
    const platformMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.82 });
    const platform = new THREE.Mesh(platformGeo, platformMat);
    platform.position.set(len * 0.5, 0.17, CAREER_FLOOR_MIN_Z - 1.0);
    this.envGroup.add(platform);

    const hazardGeo = new THREE.PlaneGeometry(1.8, 0.16);
    const hazardAmber = new THREE.MeshBasicMaterial({ color: 0xf59e0b });
    for (let x = -2; x <= len + 6; x += 3.6) {
      const stripe = new THREE.Mesh(hazardGeo, hazardAmber);
      stripe.rotation.x = -Math.PI * 0.5;
      stripe.position.set(x, -0.001, 0);
      this.envGroup.add(stripe);
    }

    // Stacked freight containers, parked boxcars, signal gantries & floodlight towers behind the back lane
    const containerColors = [0x7c2d12, 0x1e3a8a, 0x14532d, 0x334155, 0x7f1d1d];
    const signalColors = [0xf59e0b, 0xef4444, 0x38bdf8, 0x10b981];
    for (let i = 0; i < 13; i++) {
      const cx = i * 5.8;
      const cw = 5.1;
      const ch = 2.6;
      const lowerContainer = new THREE.Mesh(
        new THREE.BoxGeometry(cw, ch, 2.3),
        new THREE.MeshStandardMaterial({ color: containerColors[i % containerColors.length], roughness: 0.78, metalness: 0.25 })
      );
      lowerContainer.position.set(cx, ch * 0.5, CAREER_FLOOR_MIN_Z - 2.65);
      this.envGroup.add(lowerContainer);

      if (i % 2 === 0) {
        const upperContainer = new THREE.Mesh(
          new THREE.BoxGeometry(cw * 0.96, ch, 2.25),
          new THREE.MeshStandardMaterial({ color: containerColors[(i + 2) % containerColors.length], roughness: 0.78, metalness: 0.25 })
        );
        upperContainer.position.set(cx + 0.15, ch * 1.5, CAREER_FLOOR_MIN_Z - 2.7);
        this.envGroup.add(upperContainer);
      }

      // Rail-yard hazard signal beacon & gantry bar
      const signalBar = new THREE.Mesh(
        new THREE.BoxGeometry(2.6, 0.34, 0.14),
        new THREE.MeshBasicMaterial({ color: signalColors[i % signalColors.length] })
      );
      signalBar.position.set(cx, i % 2 === 0 ? 4.4 : 2.1, CAREER_FLOOR_MIN_Z - 1.48);
      this.envGroup.add(signalBar);

      if (i % 2 === 1) {
        const mast = new THREE.Mesh(
          new THREE.CylinderGeometry(0.08, 0.10, 5.2, 8),
          new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.7 })
        );
        mast.position.set(cx + 2.5, 2.6, CAREER_FLOOR_MIN_Z - 0.55);
        this.envGroup.add(mast);

        const flood = new THREE.Mesh(
          new THREE.BoxGeometry(0.55, 0.26, 0.24),
          new THREE.MeshBasicMaterial({ color: 0xfde047 })
        );
        flood.position.set(cx + 2.5, 5.15, CAREER_FLOOR_MIN_Z - 0.35);
        this.envGroup.add(flood);
      }
    }

    // Police siren strobe indicator overhead (visible during backup call)
    const strobeGeo = new THREE.BoxGeometry(2.6, 0.24, 0.24);
    const strobeMat = new THREE.MeshBasicMaterial({ color: 0x2563eb });
    this.policeStrobeMesh = new THREE.Mesh(strobeGeo, strobeMat);
    this.policeStrobeMesh.visible = false;
    this.envGroup.add(this.policeStrobeMesh);
  }

  private buildStreetEnvironment(): void {
    // Extended asphalt road (strictly below y = 0 so shoes & contact shadows never clip)
    const roadGeo = new THREE.PlaneGeometry(STREET_LENGTH + 24, 6.4);
    const roadMat = new THREE.MeshStandardMaterial({ color: 0x161a24, roughness: 0.9, metalness: 0.1 });
    const road = new THREE.Mesh(roadGeo, roadMat);
    road.rotation.x = -Math.PI * 0.5;
    road.position.set(STREET_LENGTH * 0.5, -0.01, 0);
    road.receiveShadow = true;
    this.envGroup.add(road);

    // Sidewalk curb strictly behind the walkable back lane (front face at CAREER_FLOOR_MIN_Z - 0.25)
    const curbGeo = new THREE.BoxGeometry(STREET_LENGTH + 24, 0.28, 1.4);
    const curbMat = new THREE.MeshStandardMaterial({ color: 0x2c3446, roughness: 0.85 });
    const curb = new THREE.Mesh(curbGeo, curbMat);
    curb.position.set(STREET_LENGTH * 0.5, 0.14, CAREER_FLOOR_MIN_Z - 0.95);
    this.envGroup.add(curb);

    // Dashed yellow street lane markings
    const dashGeo = new THREE.PlaneGeometry(2.2, 0.14);
    const dashMat = new THREE.MeshBasicMaterial({ color: 0xfacc15 });
    for (let x = 0; x <= STREET_LENGTH + 4; x += 5.0) {
      const dash = new THREE.Mesh(dashGeo, dashMat);
      dash.rotation.x = -Math.PI * 0.5;
      dash.position.set(x, -0.002, 0);
      this.envGroup.add(dash);
    }

    // Storefront buildings & neon signs along the scrolling street
    const buildingColors = [0x111827, 0x1e1b4b, 0x1f2937, 0x172554, 0x27272a];
    const neonColors = [0x00d2ff, 0xff2a55, 0xf59e0b, 0xa855f7, 0x10b981];
    for (let i = 0; i < 14; i++) {
      const bx = i * 6.0;
      const bw = 5.4;
      const bh = 6.2 + (i % 3) * 1.4;
      const bMesh = new THREE.Mesh(
        new THREE.BoxGeometry(bw, bh, 2.2),
        new THREE.MeshStandardMaterial({ color: buildingColors[i % buildingColors.length], roughness: 0.85 })
      );
      bMesh.position.set(bx, bh * 0.5, CAREER_FLOOR_MIN_Z - 2.6);
      this.envGroup.add(bMesh);

      // Lit neon marquee bar
      const neon = new THREE.Mesh(
        new THREE.BoxGeometry(3.2, 0.45, 0.12),
        new THREE.MeshBasicMaterial({ color: neonColors[i % neonColors.length] })
      );
      neon.position.set(bx, 3.3 + (i % 2) * 0.8, CAREER_FLOOR_MIN_Z - 1.45);
      this.envGroup.add(neon);

      // Streetlamp every 2nd block
      if (i % 2 === 0) {
        const pole = new THREE.Mesh(
          new THREE.CylinderGeometry(0.06, 0.08, 4.4, 8),
          new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.6 })
        );
        pole.position.set(bx + 2.4, 2.2, CAREER_FLOOR_MIN_Z - 0.5);
        this.envGroup.add(pole);

        const lamp = new THREE.Mesh(
          new THREE.SphereGeometry(0.22, 8, 8),
          new THREE.MeshBasicMaterial({ color: 0xfef08a })
        );
        lamp.position.set(bx + 2.4, 4.4, CAREER_FLOOR_MIN_Z - 0.3);
        this.envGroup.add(lamp);
      }
    }

    // Police siren strobe indicator overhead (visible during backup call)
    const strobeGeo = new THREE.BoxGeometry(2.6, 0.24, 0.24);
    const strobeMat = new THREE.MeshBasicMaterial({ color: 0x2563eb });
    this.policeStrobeMesh = new THREE.Mesh(strobeGeo, strobeMat);
    this.policeStrobeMesh.visible = false;
    this.envGroup.add(this.policeStrobeMesh);
  }

  private attachPlayerWeaponVisual(): void {
    const group = new THREE.Group();
    group.name = 'career_held_weapon';
    group.visible = false;

    this.playerAvatarGroup = this.player.root.getObjectByName('aynur_avatar_group');
    this.playerRigGroup = this.playerAvatarGroup?.getObjectByName('aynur_rig_group');
    this.playerTurnFrontMesh = this.playerAvatarGroup?.getObjectByName('aynur_turn_front_mesh');
    this.playerRigGrip = this.playerRigGroup?.getObjectByName('aynur_weapon_grip');
    this.playerFallbackGrip = this.playerAvatarGroup?.getObjectByName('aynur_fallback_weapon_grip');

    const handGrip =
      this.playerRigGrip ||
      this.player.meshResult.bones.rightHand ||
      this.player.root;
    handGrip.add(group);
    this.weaponVisualMesh = group;
    this.builtWeaponType = null;
  }

  private updatePlayerWeaponVisual(): void {
    this.player.forceLeadPunchHand = this.weapon !== null;
    if (!this.weaponVisualMesh) return;

    if (!this.weapon) {
      if (this.weaponVisualMesh.visible || this.builtWeaponType !== null) {
        this.weaponVisualMesh.visible = false;
        this.weaponVisualMesh.clear();
        this.builtWeaponType = null;
      }
      return;
    }

    const rigGroup = this.playerRigGroup;
    const turnFrontMesh = this.playerTurnFrontMesh;
    const rigGrip = this.playerRigGrip;
    const fallbackGrip = this.playerFallbackGrip;

    const rigCfg = Aynur2DRig.getRigConfig(this.player.config.id);
    const gripCfg: WeaponGripConfig =
      (rigGrip?.userData.weaponGripConfig as WeaponGripConfig) || rigCfg.weaponGrip;

    // Bind directly to the animated lead hand grip anchor on the articulated rig;
    // during the brief 50ms front-turn bridge or non-rigged states, bind to fallbackGrip Inside avatarGroup
    const useFallbackAnchor = !rigGrip || (rigGroup && !rigGroup.visible);
    const targetParent =
      (useFallbackAnchor ? fallbackGrip : rigGrip) ||
      rigGrip ||
      this.player.meshResult.bones.rightHand ||
      this.player.root;

    if (this.weaponVisualMesh.parent !== targetParent) {
      targetParent.add(this.weaponVisualMesh);
    }

    if (useFallbackAnchor && fallbackGrip) {
      const isTurnBridge = !!turnFrontMesh && turnFrontMesh.visible;
      const px = isTurnBridge ? gripCfg.frontTurnGripPx : gripCfg.gripPx;
      const [wx, wy] = Aynur2DRig.pxToWorld(px[0], px[1]);
      fallbackGrip.position.set(wx, wy, isTurnBridge ? 0.017 : 0.008);
    }

    // Rebuild the held item mesh hierarchy only when the equipped weapon type changes (using shared geometries & materials)
    if (this.builtWeaponType !== this.weapon.type || this.weaponVisualMesh.children.length === 0) {
      this.weaponVisualMesh.clear();
      const shared = CareerMode.getSharedAssets();
      const isPipe = this.weapon.type === 'pipe';
      const propGroup = new THREE.Group();
      propGroup.name = isPipe ? 'held_pipe_prop' : 'held_knife_prop';

      if (isPipe) {
        const pipeShaft = new THREE.Mesh(shared.heldPipeShaftGeo, shared.heldPipeShaftMat);
        const gripTape = new THREE.Mesh(shared.heldPipeGripGeo, shared.heldPipeGripMat);
        gripTape.position.y = -0.24;
        const tipCap = new THREE.Mesh(shared.heldPipeCapGeo, shared.heldPipeCapMat);
        tipCap.position.y = 0.46;
        propGroup.add(pipeShaft, gripTape, tipCap);
      } else {
        const handle = new THREE.Mesh(shared.heldKnifeHandleGeo, shared.heldKnifeHandleMat);
        handle.position.x = -0.14;
        const guard = new THREE.Mesh(shared.heldKnifeGuardGeo, shared.heldKnifeGuardMat);
        guard.position.x = -0.05;
        const blade = new THREE.Mesh(shared.heldKnifeBladeGeo, shared.heldKnifeBladeMat);
        blade.position.x = 0.15;
        propGroup.add(handle, guard, blade);
      }

      this.weaponVisualMesh.add(propGroup);
      this.builtWeaponType = this.weapon.type;
    }

    const itemTune = this.weapon.type === 'pipe' ? gripCfg.pipe : gripCfg.knife;
    this.weaponVisualMesh.position.set(
      itemTune.offset[0],
      itemTune.offset[1],
      itemTune.offset[2]
    );
    this.weaponVisualMesh.rotation.set(0, 0, itemTune.rotZ);
    this.weaponVisualMesh.visible = true;
  }

  private createCrateMesh(): THREE.Group {
    const shared = CareerMode.getSharedAssets();
    const g = new THREE.Group();
    const box = new THREE.Mesh(shared.crateBoxGeo, shared.crateBoxMat);
    box.position.y = 0.475;
    box.castShadow = true;
    g.add(box);

    const band = new THREE.Mesh(shared.crateBandGeo, shared.crateBandMat);
    band.position.y = 0.475;
    g.add(band);
    return g;
  }

  private createPickupMesh(type: CareerWeaponType): THREE.Group {
    const shared = CareerMode.getSharedAssets();
    const g = new THREE.Group();
    if (type === 'pipe') {
      const pipe = new THREE.Mesh(shared.pickupPipeGeo, shared.pickupPipeMat);
      pipe.rotation.z = Math.PI * 0.35;
      g.add(pipe);
    } else {
      const blade = new THREE.Mesh(shared.pickupKnifeGeo, shared.pickupKnifeMat);
      g.add(blade);
    }
    const ring = new THREE.Mesh(
      shared.pickupRingGeo,
      type === 'pipe' ? shared.pickupPipeRingMat : shared.pickupKnifeRingMat
    );
    ring.rotation.x = -Math.PI * 0.5;
    ring.position.y = -0.26;
    g.add(ring);
    return g;
  }

  private createOfficerMesh(index: number): { group: THREE.Group; muzzle: THREE.Mesh } {
    const shared = CareerMode.getSharedAssets();
    const group = new THREE.Group();
    group.name = `career_police_officer_${index}`;

    const tex = this.getOrCreateCharacterSpriteTexture('officer');
    const mat = new THREE.MeshBasicMaterial({
      ...(tex ? { map: tex } : {}),
      color: tex ? 0xffffff : 0x1d4ed8,
      transparent: true,
      alphaTest: 0.05,
      side: THREE.DoubleSide,
      toneMapped: false
    });
    const plane = new THREE.Mesh(shared.officerPlaneGeo, mat);
    plane.position.y = 1.02;
    group.add(plane);

    const muzzle = new THREE.Mesh(shared.officerMuzzleGeo, shared.officerMuzzleMat);
    muzzle.position.set(0.55, 1.25, 0.08);
    muzzle.visible = false;
    group.add(muzzle);

    return { group, muzzle };
  }

  private preloadEnemyArtworks(): void {
    if (typeof document === 'undefined' || typeof document.createElementNS !== 'function') return;
    Punk3DController.preloadAssets();
    const loader = new THREE.TextureLoader();
    (Object.keys(CareerMode.ENEMY_ART_PATHS) as EnemyArchetype[]).forEach((arch) => {
      if (CareerMode.externalEnemyTextures.has(arch)) return;
      const tex = loader.load(CareerMode.ENEMY_ART_PATHS[arch], (loaded) => {
        loaded.colorSpace = THREE.SRGBColorSpace;
        loaded.minFilter = THREE.LinearFilter;
        loaded.magFilter = THREE.LinearFilter;
        loaded.generateMipmaps = false;
        loaded.needsUpdate = true;
      });
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.generateMipmaps = false;
      CareerMode.externalEnemyTextures.set(arch, tex);
    });
  }

  private createEnemy(id: string, name: string, archetype: EnemyArchetype, x: number, z: number): CareerEnemy {
    const stats: Record<EnemyArchetype, { hp: number; speed: number; dmg: number; range: number; score: number; scale: number }> = {
      punk: { hp: 42, speed: 2.8, dmg: 7, range: 1.35, score: 200, scale: 1.0 },
      striker: { hp: 52, speed: 3.5, dmg: 9, range: 1.45, score: 250, scale: 1.02 },
      bruiser: { hp: 78, speed: 2.2, dmg: 13, range: 1.55, score: 350, scale: 1.08 },
      boss: { hp: 180, speed: 3.0, dmg: 16, range: 1.75, score: 1000, scale: 1.14 },
      boss_railyard: { hp: 220, speed: 3.15, dmg: 18, range: 1.85, score: 1400, scale: 1.16 }
    };
    const st = stats[archetype];
    const isBoss = CareerMode.isBossArchetype(archetype);

    const group = new THREE.Group();
    group.name = `career_enemy_${id}`;
    group.position.set(x, 0, z);

    const fallbackTex = this.getOrCreateCharacterSpriteTexture(archetype);
    const artPath = CareerMode.ENEMY_ART_PATHS[archetype];
    let activeTex: THREE.Texture | null = CareerMode.externalEnemyTextures.get(archetype) || fallbackTex;

    const mat = new THREE.MeshBasicMaterial({
      ...(activeTex ? { map: activeTex } : {}),
      color: activeTex ? 0xffffff : (isBoss ? 0xdc2626 : 0x7c3aed),
      transparent: true,
      alphaTest: 0.04,
      side: THREE.DoubleSide,
      toneMapped: false
    });

    if (typeof document !== 'undefined' && typeof document.createElementNS === 'function' && !CareerMode.externalEnemyTextures.has(archetype)) {
      const loader = new THREE.TextureLoader();
      const loadedTex = loader.load(artPath, (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.minFilter = THREE.LinearFilter;
        tex.magFilter = THREE.LinearFilter;
        tex.generateMipmaps = false;
        tex.needsUpdate = true;
        mat.map = tex;
        mat.color.setHex(0xffffff);
        mat.needsUpdate = true;
      });
      loadedTex.colorSpace = THREE.SRGBColorSpace;
      loadedTex.minFilter = THREE.LinearFilter;
      loadedTex.magFilter = THREE.LinearFilter;
      loadedTex.generateMipmaps = false;
      CareerMode.externalEnemyTextures.set(archetype, loadedTex);
    }

    // Match playable roster 600x778 aspect ratio & y = 694 ground foot anchor (cached per archetype)
    const shared = CareerMode.getSharedAssets();
    let spriteGeo = shared.enemySpriteGeos.get(archetype);
    if (!spriteGeo) {
      const planeH = 2.32 * st.scale;
      const planeW = planeH * (600 / 778);
      spriteGeo = new THREE.PlaneGeometry(planeW, planeH);
      spriteGeo.translate(0, planeH * 0.5 - 0.25 * st.scale, 0);
      shared.enemySpriteGeos.set(archetype, spriteGeo);
    }

    const sprite = new THREE.Mesh(spriteGeo, mat);
    sprite.name = 'enemy_sprite';
    sprite.userData.artPath = artPath;
    group.add(sprite);

    // Pilot vertical slice: Wave 1+ 'punk' archetype uses skeletal 3D Quaternius GLTF + SkeletonUtils.clone + AnimationMixer
    // (preserving punk.png as concept art while striker/bruiser/boss remain on 2D sprites until pilot is proven)
    let punk3d: Punk3DController | undefined;
    if (archetype === 'punk') {
      sprite.visible = false;
      punk3d = new Punk3DController(-1);
      group.add(punk3d.root);
    }

    // Floor-anchored ground contact shadow for clear depth grounding & group separation (cached per archetype)
    let shadowGeo = shared.enemyShadowGeos.get(archetype);
    if (!shadowGeo) {
      shadowGeo = new THREE.CircleGeometry(0.56 * st.scale, 20);
      shadowGeo.scale(1.0, 0.34, 1.0);
      shared.enemyShadowGeos.set(archetype, shadowGeo);
    }
    const shadowMesh = new THREE.Mesh(shadowGeo, shared.enemyShadowMat);
    shadowMesh.name = 'enemy_ground_shadow';
    shadowMesh.rotation.x = -Math.PI * 0.5;
    shadowMesh.position.set(0, 0.012, 0);
    group.add(shadowMesh);

    // Boss windup telegraph ring on the floor (gives visually readable windup telegraph during heavy boss swings)
    let windupRing: THREE.Mesh | undefined;
    if (isBoss) {
      const ringMat =
        archetype === 'boss_railyard'
          ? shared.bossWindupRingMatAmber
          : shared.bossWindupRingMatRed;
      windupRing = new THREE.Mesh(shared.bossWindupRingGeo, ringMat);
      windupRing.name = 'boss_windup_ring';
      windupRing.rotation.x = -Math.PI * 0.5;
      windupRing.position.set(0, 0.022, 0);
      windupRing.visible = false;
      group.add(windupRing);
    }

    // Overhead HP bar (shared geometries & shared materials)
    const hpBg = new THREE.Mesh(shared.enemyHpBgGeo, shared.enemyHpBgMat);
    hpBg.position.set(0, 2.18 * st.scale, 0.04);
    group.add(hpBg);

    const hpFill = new THREE.Mesh(
      shared.enemyHpFillGeo,
      isBoss ? shared.enemyHpFillMatBoss : shared.enemyHpFillMatNormal
    );
    hpFill.position.set(0, 2.18 * st.scale, 0.05);
    group.add(hpFill);

    return {
      id,
      name,
      archetype,
      x,
      y: 0,
      z,
      vx: 0,
      vy: 0,
      radiusX: Number((0.42 * st.scale).toFixed(3)),
      radiusZ: Number((CAREER_FIGHTER_CRATE_DEPTH_RADIUS * st.scale).toFixed(3)),
      facing: -1,
      hp: st.hp,
      maxHp: st.hp,
      speed: st.speed,
      damage: st.dmg,
      attackRange: st.range,
      attackCooldown: 0.6,
      attackWindup: 0,
      attackWindupMax: isBoss ? 0.48 : 0.34,
      attackRecoveryTimer: 0,
      isAttacking: false,
      hasHitPlayerThisSwing: false,
      hitStunTimer: 0,
      hitFlashTimer: 0,
      isKO: false,
      koTimer: 0,
      animTime: Math.random() * 6,
      scoreValue: st.score,
      mesh: group,
      hpFillMesh: hpFill,
      spriteMesh: sprite,
      windupRingMesh: windupRing,
      moveVx: 0,
      moveVz: 0,
      detourCrateId: null,
      detourDirZ: 0,
      punk3d
    };
  }

  /**
   * Generates crisp, original stylized 2D street-brawler sprites for enemy NPCs, boss, and police allies.
   */
  private getOrCreateCharacterSpriteTexture(kind: EnemyArchetype | 'officer'): THREE.CanvasTexture | null {
    if (typeof document === 'undefined' || typeof document.createElementNS !== 'function') {
      return null;
    }
    const cached = CareerMode.textureCache.get(kind);
    if (cached) return cached;

    const c = document.createElement('canvas');
    c.width = 160;
    c.height = 220;
    const ctx = c.getContext('2d')!;

    const palette: Record<EnemyArchetype | 'officer', { coat: string; pants: string; accent: string; hair: string; skin: string }> = {
      punk: { coat: '#7c3aed', pants: '#1e293b', accent: '#f43f5e', hair: '#facc15', skin: '#f1c29b' },
      striker: { coat: '#0f766e', pants: '#18181b', accent: '#38bdf8', hair: '#18181b', skin: '#e6b08a' },
      bruiser: { coat: '#9a3412', pants: '#27272a', accent: '#fb923c', hair: '#292524', skin: '#d89b72' },
      boss: { coat: '#991b1b', pants: '#111827', accent: '#facc15', hair: '#e2e8f0', skin: '#ecc09c' },
      boss_railyard: { coat: '#1e293b', pants: '#0f172a', accent: '#f59e0b', hair: '#27272a', skin: '#d89b72' },
      officer: { coat: '#1d4ed8', pants: '#0f172a', accent: '#facc15', hair: '#1e293b', skin: '#f1c29b' }
    };
    const p = palette[kind];

    // Shadow
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    ctx.beginPath();
    ctx.ellipse(80, 206, 36, 9, 0, 0, Math.PI * 2);
    ctx.fill();

    // Legs
    ctx.fillStyle = p.pants;
    ctx.fillRect(54, 128, 22, 66);
    ctx.fillRect(86, 128, 22, 66);

    // Boots
    ctx.fillStyle = '#09090b';
    ctx.fillRect(50, 190, 28, 14);
    ctx.fillRect(84, 190, 30, 14);

    // Torso / Jacket
    ctx.fillStyle = p.coat;
    ctx.beginPath();
    ctx.roundRect(46, 66, 68, 66, 12);
    ctx.fill();

    // Accent stripe / badge
    ctx.fillStyle = p.accent;
    if (kind === 'officer') {
      ctx.fillRect(88, 82, 12, 12); // gold badge
    } else if (kind === 'boss') {
      ctx.fillRect(46, 66, 68, 10); // gold shoulder trim
      ctx.fillRect(74, 76, 12, 54);
    } else {
      ctx.fillRect(52, 86, 56, 8);
    }

    // Arms (facing right by default)
    ctx.fillStyle = p.coat;
    ctx.fillRect(36, 74, 16, 42);
    ctx.fillRect(108, 76, 26, 18);

    // Fists or Officer sidearm
    ctx.fillStyle = p.skin;
    ctx.beginPath();
    ctx.arc(44, 118, 9, 0, Math.PI * 2);
    ctx.arc(134, 85, 9, 0, Math.PI * 2);
    ctx.fill();

    if (kind === 'officer') {
      ctx.fillStyle = '#334155';
      ctx.fillRect(136, 77, 16, 7);
      ctx.fillRect(136, 83, 6, 8);
    }

    // Head
    ctx.fillStyle = p.skin;
    ctx.beginPath();
    ctx.arc(82, 46, 20, 0, Math.PI * 2);
    ctx.fill();

    // Hair / Cap
    ctx.fillStyle = kind === 'officer' ? '#1e3a8a' : p.hair;
    if (kind === 'officer') {
      ctx.fillRect(60, 24, 46, 14);
      ctx.fillRect(80, 34, 30, 5); // visor
    } else {
      ctx.beginPath();
      ctx.arc(80, 38, 21, Math.PI, Math.PI * 2);
      ctx.fill();
    }

    // Eyes / brow facing right
    ctx.fillStyle = '#09090b';
    ctx.fillRect(86, 42, 5, 5);
    ctx.fillRect(96, 42, 5, 5);

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.generateMipmaps = false;
    tex.needsUpdate = true;
    CareerMode.textureCache.set(kind, tex);
    return tex;
  }
}
