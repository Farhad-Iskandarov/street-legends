import { ArticulatedBones } from './ProceduralHumanoid';
import { FIGHTER_RIG_CONFIGS, FighterMotionProfile } from './Aynur2DRig';

export type AnimationState =
  | 'idle'
  | 'walk_forward'
  | 'walk_backward'
  | 'jump'
  | 'crouch'
  | 'punch'
  | 'punch_light'
  | 'punch_heavy'
  | 'punch_jump'
  | 'punch_crouch'
  | 'kick'
  | 'kick_light'
  | 'kick_heavy'
  | 'kick_jump'
  | 'kick_crouch'
  | 'special'
  | 'special_alex'
  | 'special_max'
  | 'special_ryan'
  | 'special_luna'
  | 'special_maya'
  | 'block'
  | 'block_low'
  | 'hurt'
  | 'hurt_high'
  | 'hurt_low'
  | 'hurt_heavy'
  | 'ko'
  | 'victory'
  | 'victory_alex'
  | 'victory_max'
  | 'victory_ryan'
  | 'victory_luna'
  | 'victory_maya';

interface BoneTransform {
  pos?: [number, number, number];
  rot: [number, number, number]; // Euler radians [x, y, z]
}

type Pose = Partial<Record<keyof ArticulatedBones, BoneTransform>>;

export interface LocomotionContext {
  vx: number;
  vz: number;
  vy: number;
  posY: number;
  isGrounded: boolean;
  facing: 1 | -1;
  mode: 'versus' | 'career';
}

interface AynurRigPose {
  rigY: number;
  torsoX: number;
  torsoY: number;
  torsoRot: number;
  leadArmX: number;
  leadArmRot: number;
  leadForearmRot: number;
  rearArmX: number;
  rearArmRot: number;
  rearForearmRot: number;
  leadThighX: number;
  leadThighY: number;
  leadThighRot: number;
  leadShinRot: number;
  rearThighX: number;
  rearThighY: number;
  rearThighRot: number;
  rearShinRot: number;
}

const ZERO_RIG_POSE: AynurRigPose = {
  rigY: 0,
  torsoX: 0,
  torsoY: 0,
  torsoRot: 0,
  leadArmX: 0,
  leadArmRot: 0,
  leadForearmRot: 0,
  rearArmX: 0,
  rearArmRot: 0,
  rearForearmRot: 0,
  leadThighX: 0,
  leadThighY: 0,
  leadThighRot: 0,
  leadShinRot: 0,
  rearThighX: 0,
  rearThighY: 0,
  rearThighRot: 0,
  rearShinRot: 0
};

export class AnimationController {
  private bones: ArticulatedBones;
  private currentState: AnimationState = 'idle';
  private previousState: AnimationState = 'idle';
  private stateTime: number = 0;
  private transitionAlpha: number = 1.0;
  private transitionDuration: number = 0.10;

  private defaultHipsY: number = 0.95;
  private visualFacingTarget: 1 | -1 = 1;
  private visualFacingPrev: 1 | -1 = 1;
  private visualFacingCurrent: number = 1;
  private visualTurnTimer: number = 0;
  private readonly visualTurnDuration: number = 0.15;

  // Independent alternating strike-side state (0 = lead, 1 = rear)
  private activePunchSide: 0 | 1 = 0;
  private activeKickSide: 0 | 1 = 0;

  // Continuous locomotion & pose smoothing state for Aynur's 2D articulated rig
  private locoCtx: LocomotionContext = {
    vx: 0,
    vz: 0,
    vy: 0,
    posY: 0,
    isGrounded: true,
    facing: 1,
    mode: 'versus'
  };
  private walkPhase: number = 0;
  private wasGrounded: boolean = true;
  private landingTimer: number = 0;
  private readonly landingDuration: number = 0.16;
  private rigPose: AynurRigPose = { ...ZERO_RIG_POSE };

  // Cached scene-graph references for zero-lookup per-frame animation updates
  private cachedAvatarNodes: {
    resolved: boolean;
    avatarGroup?: import('three').Object3D;
    avatarPlane?: import('three').Object3D;
    rigGroup?: import('three').Object3D;
    turnFrontMesh?: import('three').Object3D;
    torsoGroup?: import('three').Object3D;
    leadUpperArm?: import('three').Object3D;
    leadForearm?: import('three').Object3D;
    rearUpperArm?: import('three').Object3D;
    rearForearm?: import('three').Object3D;
    leadThigh?: import('three').Object3D;
    leadShin?: import('three').Object3D;
    rearThigh?: import('three').Object3D;
    rearShin?: import('three').Object3D;
    groundShadow?: import('three').Object3D;
  } = { resolved: false };

  constructor(bones: ArticulatedBones) {
    this.bones = bones;
    this.defaultHipsY = bones.hips.position.y;
  }

  private getAvatarNodes() {
    if (!this.cachedAvatarNodes.resolved) {
      const avatarGroup = this.bones.root?.getObjectByName('aynur_avatar_group');
      const rigGroup = avatarGroup?.getObjectByName('aynur_rig_group');
      this.cachedAvatarNodes = {
        resolved: true,
        avatarGroup,
        avatarPlane: avatarGroup?.getObjectByName('aynur_avatar_plane'),
        rigGroup,
        turnFrontMesh: avatarGroup?.getObjectByName('aynur_turn_front_mesh'),
        torsoGroup: rigGroup?.getObjectByName('aynur_torso_group'),
        leadUpperArm: rigGroup?.getObjectByName('aynur_lead_upper_arm'),
        leadForearm: rigGroup?.getObjectByName('aynur_lead_forearm'),
        rearUpperArm: rigGroup?.getObjectByName('aynur_rear_upper_arm'),
        rearForearm: rigGroup?.getObjectByName('aynur_rear_forearm'),
        leadThigh: rigGroup?.getObjectByName('aynur_lead_thigh'),
        leadShin: rigGroup?.getObjectByName('aynur_lead_shin'),
        rearThigh: rigGroup?.getObjectByName('aynur_rear_thigh'),
        rearShin: rigGroup?.getObjectByName('aynur_rear_shin'),
        groundShadow: rigGroup?.getObjectByName('aynur_ground_shadow')
      };
    }
    return this.cachedAvatarNodes;
  }

  public setLocomotionContext(ctx: LocomotionContext): void {
    if (!this.wasGrounded && ctx.isGrounded) {
      this.landingTimer = this.landingDuration;
    }
    this.wasGrounded = ctx.isGrounded;
    this.locoCtx = ctx;
  }

  public resetLocomotionState(): void {
    this.walkPhase = 0;
    this.wasGrounded = true;
    this.landingTimer = 0;
    this.rigPose = { ...ZERO_RIG_POSE };
  }

  public snapVisualFacing(dir: 1 | -1): void {
    this.visualFacingTarget = dir;
    this.visualFacingPrev = dir;
    this.visualFacingCurrent = dir;
    this.visualTurnTimer = 0;
  }

  public triggerVisualTurn(dir: 1 | -1): void {
    if (this.visualFacingTarget === dir) return;
    this.visualFacingPrev = this.visualFacingTarget;
    this.visualFacingTarget = dir;
    this.visualTurnTimer = this.visualTurnDuration;
  }

  public getVisualFacingScale(): number {
    return this.visualFacingCurrent;
  }

  public getTurnPhase(): 'none' | 'pivot_out' | 'front_bridge' | 'settle_in' {
    if (this.visualTurnTimer <= 0) return 'none';
    const p = 1 - this.visualTurnTimer / this.visualTurnDuration;
    if (p < 0.30) return 'pivot_out';
    if (p < 0.68) return 'front_bridge';
    return 'settle_in';
  }

  public setActivePunchSide(side: 0 | 1): void {
    this.activePunchSide = side;
  }

  public getActivePunchSide(): 0 | 1 {
    return this.activePunchSide;
  }

  public setActiveKickSide(side: 0 | 1): void {
    this.activeKickSide = side;
  }

  public getActiveKickSide(): 0 | 1 {
    return this.activeKickSide;
  }

  public play(state: AnimationState, forceReset: boolean = false): void {
    if (this.currentState === state && !forceReset) return;

    this.previousState = this.currentState;
    this.currentState = state;
    this.stateTime = 0;
    this.transitionAlpha = 0;

    // Immediately settle any in-progress visual turn when an attack begins so strike faces logical target
    if (state.startsWith('punch') || state.startsWith('kick') || state.startsWith('special')) {
      this.visualTurnTimer = 0;
      this.visualFacingCurrent = this.visualFacingTarget;
    }
  }

  public getState(): AnimationState {
    return this.currentState;
  }

  public getStateTime(): number {
    return this.stateTime;
  }

  public update(dt: number): void {
    this.stateTime += dt;
    if (this.transitionAlpha < 1.0) {
      this.transitionAlpha = Math.min(1.0, this.transitionAlpha + dt / this.transitionDuration);
    }

    if (this.visualTurnTimer > 0) {
      this.visualTurnTimer = Math.max(0, this.visualTurnTimer - dt);
      const phase = this.getTurnPhase();
      if (phase === 'pivot_out') {
        this.visualFacingCurrent = this.visualFacingPrev * 0.92;
      } else if (phase === 'front_bridge') {
        this.visualFacingCurrent = this.visualFacingTarget * 0.96;
      } else {
        this.visualFacingCurrent = this.visualFacingTarget * 1.0;
      }
    } else {
      this.visualFacingCurrent = this.visualFacingTarget;
    }

    if (this.landingTimer > 0) {
      this.landingTimer = Math.max(0, this.landingTimer - dt);
    }

    // Advance continuous distance-driven stride phase during locomotion (zero foot skating)
    if (this.currentState === 'walk_forward' || this.currentState === 'walk_backward') {
      const dirSign = this.currentState === 'walk_forward' ? 1 : -1;
      const planarSpeed = Math.hypot(this.locoCtx.vx, this.locoCtx.vz);
      const effectiveSpeed = planarSpeed > 0.25 ? planarSpeed : 6.4;
      this.walkPhase += dt * effectiveSpeed * 1.48 * dirSign;
    }

    const currentPose = this.samplePose(this.currentState, this.stateTime);
    const prevPose = this.samplePose(this.previousState, this.stateTime);

    this.applyBlendedPose(prevPose, currentPose, this.transitionAlpha);
    this.updateAvatarSprite(this.stateTime, dt);
  }

  private isAynurPilotedState(state: AnimationState): boolean {
    return (
      state === 'idle' ||
      state === 'walk_forward' ||
      state === 'walk_backward' ||
      state === 'jump' ||
      state === 'punch' ||
      state === 'punch_light' ||
      state === 'punch_heavy' ||
      state === 'kick' ||
      state === 'kick_light' ||
      state === 'kick_heavy' ||
      state === 'hurt' ||
      state === 'hurt_high' ||
      state === 'hurt_low' ||
      state === 'hurt_heavy'
    );
  }

  private sampleAttackExtension(t: number, activeStart: number, activeEnd: number, duration: number): number {
    if (t <= 0 || t >= duration) return 0;
    if (t < activeStart) {
      const p = t / activeStart;
      return 1 - Math.pow(1 - p, 2);
    }
    if (t <= activeEnd) {
      const winP = (t - activeStart) / Math.max(0.001, activeEnd - activeStart);
      return 1.0 + Math.sin(winP * Math.PI) * 0.04;
    }
    const recP = (t - activeEnd) / Math.max(0.001, duration - activeEnd);
    return Math.max(0, 1 - recP * recP);
  }

  private updateAynurArticulatedRig(rigGroup: import('three').Object3D, t: number, dt: number): void {
    const nodes = this.getAvatarNodes();
    const torsoGroup = nodes.torsoGroup;
    const leadUpperArm = nodes.leadUpperArm;
    const leadForearm = nodes.leadForearm;
    const rearUpperArm = nodes.rearUpperArm;
    const rearForearm = nodes.rearForearm;
    const leadThigh = nodes.leadThigh;
    const leadShin = nodes.leadShin;
    const rearThigh = nodes.rearThigh;
    const rearShin = nodes.rearShin;

    if (
      !torsoGroup || !leadUpperArm || !leadForearm ||
      !rearUpperArm || !rearForearm ||
      !leadThigh || !leadShin || !rearThigh || !rearShin
    ) {
      return;
    }

    const target: AynurRigPose = { ...ZERO_RIG_POSE };
    let blendRate = 16.0;
    let elevateRearLeg = false;
    const landComp = this.landingTimer > 0 ? Math.sin((this.landingTimer / this.landingDuration) * Math.PI) : 0;
    const profile: FighterMotionProfile =
      (rigGroup.userData.motionProfile as FighterMotionProfile) || FIGHTER_RIG_CONFIGS.aynur.motion;

    switch (this.currentState) {
      case 'idle': {
        const breathe = Math.sin(t * profile.idleFreq);
        target.torsoY = breathe * profile.idleTorsoAmp;
        target.torsoRot = breathe * (profile.idleTorsoAmp * 1.14);
        target.leadArmRot = Math.sin(t * profile.idleFreq - 0.5) * profile.idleArmAmp;
        target.leadForearmRot = -Math.sin(t * profile.idleFreq - 0.5) * (profile.idleArmAmp * 0.78);
        target.rearArmRot = -Math.sin(t * profile.idleFreq - 0.3) * (profile.idleArmAmp * 0.78);
        target.rearForearmRot = Math.sin(t * profile.idleFreq - 0.3) * (profile.idleArmAmp * 0.67);

        // Cushion landing compression into knees & hips
        if (landComp > 0) {
          target.rigY -= 0.10 * landComp;
          target.torsoRot -= 0.07 * landComp;
          target.leadThighRot += 0.18 * landComp;
          target.leadShinRot -= 0.34 * landComp;
          target.rearThighRot += 0.14 * landComp;
          target.rearShinRot -= 0.30 * landComp;
          target.leadArmRot -= 0.08 * landComp;
        }
        blendRate = 15.0;
        break;
      }

      case 'walk_forward': {
        const s = Math.sin(this.walkPhase);
        const c = Math.cos(this.walkPhase);
        const planarSpeed = Math.hypot(this.locoCtx.vx, this.locoCtx.vz);
        const depthRatio = this.locoCtx.mode === 'career' && planarSpeed > 0.1
          ? Math.abs(this.locoCtx.vz) / planarSpeed
          : 0;
        const zSign = this.locoCtx.vz < -0.1 ? -1 : this.locoCtx.vz > 0.1 ? 1 : 0;

        // Ground-contact pelvis arc (slight drop on double-support, rise on passing stance)
        const strideAmp = profile.walkStrideAmp - depthRatio * 0.10;
        const kneeLiftBonus = depthRatio * 0.16;

        target.rigY = -0.022 + Math.abs(c) * (profile.walkPelvisBounce + depthRatio * 0.01) - 0.06 * landComp;
        target.torsoX = 0.032 + Math.abs(s) * 0.018;
        target.torsoRot = profile.walkTorsoLean + s * 0.034 + (zSign * 0.042 * depthRatio);

        // Alternating stride with clear swing-leg knee flexion & planted-leg extension
        target.leadThighRot = s * strideAmp - 0.05;
        target.leadShinRot = -Math.max(0, -c) * (profile.walkKneeLift + kneeLiftBonus) - Math.max(0, -s) * 0.16 - 0.06;
        target.rearThighRot = -s * strideAmp + 0.05;
        target.rearShinRot = -Math.max(0, c) * (profile.walkKneeLift + kneeLiftBonus) - Math.max(0, s) * 0.16 - 0.06;

        // Active martial-arts upper-body counter-pump (both arms)
        target.leadArmRot = -s * profile.walkArmSwing + 0.06;
        target.leadForearmRot = s * (profile.walkArmSwing * 0.70) - 0.05;
        target.rearArmRot = s * (profile.walkArmSwing * 0.80);
        target.rearForearmRot = -s * (profile.walkArmSwing * 0.50);
        blendRate = 18.0;
        break;
      }

      case 'walk_backward': {
        const s = Math.sin(this.walkPhase);
        const c = Math.cos(this.walkPhase);

        // Distinct guard-up defensive backpedal: lower center of gravity, upright/braced torso, high tight guard
        target.rigY = profile.backpedalCrouch + Math.abs(c) * 0.028 - 0.05 * landComp;
        target.torsoX = -0.042;
        target.torsoRot = 0.068 + s * 0.024;

        target.leadThighRot = s * profile.backpedalStrideAmp + 0.06;
        target.leadShinRot = -Math.max(0, c) * 0.46 - 0.12;
        target.rearThighRot = -s * profile.backpedalStrideAmp - 0.04;
        target.rearShinRot = -Math.max(0, -c) * 0.50 - 0.10;

        // Raised defensive guard fist & elbow
        target.leadArmRot = profile.backpedalGuardLift + Math.abs(s) * 0.055;
        target.leadForearmRot = 0.22 - Math.abs(s) * 0.045;
        target.rearArmRot = 0.14;
        target.rearForearmRot = -0.10;
        blendRate = 18.0;
        break;
      }

      case 'jump': {
        const vy = this.locoCtx.vy;
        const kt = profile.jumpKneeTuck;
        if (vy > 3.0) {
          target.torsoRot = -0.08;
          target.leadThighRot = 0.60 * kt;
          target.leadShinRot = -0.78 * kt;
          target.rearThighRot = -0.22;
          target.rearShinRot = -0.45 * kt;
          target.leadArmRot = 0.24;
          target.leadForearmRot = 0.12;
          target.rearArmRot = -0.18;
        } else if (vy >= -3.0) {
          target.torsoRot = -0.04;
          target.leadThighRot = 0.70 * kt;
          target.leadShinRot = -0.90 * kt;
          target.rearThighRot = 0.32 * kt;
          target.rearShinRot = -0.82 * kt;
          target.leadArmRot = 0.18;
          target.leadForearmRot = 0.16;
          target.rearArmRot = 0.16;
        } else {
          target.torsoRot = -0.06;
          target.leadThighRot = 0.26;
          target.leadShinRot = -0.28;
          target.rearThighRot = -0.18;
          target.rearShinRot = -0.24;
          target.leadArmRot = -0.08;
          target.leadForearmRot = 0.06;
          target.rearArmRot = -0.10;
        }
        blendRate = 15.0;
        break;
      }

      case 'punch':
      case 'punch_light':
      case 'punch_heavy': {
        const isHeavy = this.currentState === 'punch_heavy';
        const activeStart = isHeavy ? 0.10 : 0.05;
        const activeEnd = isHeavy ? 0.23 : 0.13;
        const duration = isHeavy ? 0.36 : 0.20;
        const ext = this.sampleAttackExtension(t, activeStart, activeEnd, duration);
        const windup = t < activeStart * 0.45 ? Math.sin((t / (activeStart * 0.45)) * Math.PI) : 0;
        const pm = profile.punchExtensionMult;
        const hm = isHeavy ? profile.heavyLeanMult : 1.0;

        if (this.activePunchSide === 0) {
          // Strike A: Lead Jab (front arm extends forward, rear arm braces tight)
          target.rigY = -(isHeavy ? 0.04 : 0.025) * ext;
          target.torsoRot = -(isHeavy ? 0.14 : 0.09) * hm * ext + 0.04 * windup;
          target.torsoX = (isHeavy ? 0.14 : 0.08) * hm * ext - 0.03 * windup;

          target.leadArmRot = (isHeavy ? 0.72 : 0.62) * pm * ext - 0.16 * windup;
          target.leadForearmRot = (isHeavy ? -1.36 : -1.26) * pm * ext + 0.15 * windup;
          target.leadArmX = (isHeavy ? 0.12 : 0.08) * pm * ext;

          target.rearArmRot = -0.24 * ext;
          target.rearForearmRot = 0.18 * ext;

          target.leadThighRot = (isHeavy ? 0.20 : 0.14) * ext;
          target.leadShinRot = -(isHeavy ? 0.18 : 0.12) * ext;
          target.rearThighRot = -(isHeavy ? 0.22 : 0.16) * ext;
          target.rearShinRot = -(isHeavy ? 0.12 : 0.08) * ext;
        } else {
          // Strike B: Rear Cross (rear arm drives cleanly past chest to full target reach, lead arm pulls back to tight guard)
          target.rigY = -(isHeavy ? 0.05 : 0.03) * ext;
          target.torsoRot = -(isHeavy ? 0.20 : 0.14) * hm * ext + 0.06 * windup;
          target.torsoX = (isHeavy ? 0.20 : 0.14) * hm * ext - 0.04 * windup;

          target.rearArmRot = (isHeavy ? 2.22 : 2.10) * pm * ext - 0.20 * windup;
          target.rearForearmRot = -(isHeavy ? 2.12 : 2.00) * pm * ext + 0.15 * windup;
          target.rearArmX = (isHeavy ? 0.50 : 0.44) * pm * ext;

          // Pull lead arm cleanly back into cheek/rib guard out of the cross path
          target.leadArmRot = -0.58 * ext;
          target.leadForearmRot = 0.52 * ext;
          target.leadArmX = -0.14 * ext;

          target.leadThighRot = (isHeavy ? 0.24 : 0.18) * ext;
          target.leadShinRot = -(isHeavy ? 0.22 : 0.16) * ext;
          target.rearThighRot = -(isHeavy ? 0.26 : 0.20) * ext;
          target.rearShinRot = -(isHeavy ? 0.16 : 0.10) * ext;
        }

        blendRate = t <= activeEnd ? 38.0 : 20.0;
        break;
      }

      case 'kick':
      case 'kick_light':
      case 'kick_heavy': {
        const isHeavy = this.currentState === 'kick_heavy';
        const isLight = this.currentState === 'kick_light';
        const activeStart = isHeavy ? 0.12 : isLight ? 0.08 : 0.07;
        const activeEnd = isHeavy ? 0.28 : isLight ? 0.18 : 0.15;
        const duration = isHeavy ? 0.42 : isLight ? 0.26 : 0.25;
        const ext = this.sampleAttackExtension(t, activeStart, activeEnd, duration);
        const km = profile.kickExtensionMult;

        if (this.activeKickSide === 0) {
          // Kick A: Lead Front Kick (front leg snaps forward, rear leg plants)
          target.torsoRot = (isHeavy ? 0.18 : 0.12) * ext;
          target.leadThighRot = (isHeavy ? 1.28 : 1.02) * km * ext;
          target.leadShinRot = (isHeavy ? 0.24 : 0.18) * km * ext;
          target.leadThighX = (isHeavy ? 0.10 : 0.06) * km * ext;
          target.leadThighY = (isHeavy ? 0.08 : 0.04) * ext;

          target.rearThighRot = -0.12 * ext;
          target.rearShinRot = -0.08 * ext;

          target.leadArmRot = -0.16 * ext;
          target.leadForearmRot = 0.10 * ext;
          target.rearArmRot = 0.24 * ext;
        } else {
          // Kick B: Rear Power Kick (rear leg sweeps forward in foreground, hip stays tucked under jacket/tunic hem)
          elevateRearLeg = ext > 0.05;
          target.torsoRot = (isHeavy ? 0.24 : 0.17) * ext;
          target.torsoX = -(isHeavy ? 0.06 : 0.04) * ext;

          target.rearThighRot = (isHeavy ? 1.62 : 1.38) * km * ext;
          target.rearShinRot = (isHeavy ? 0.32 : 0.26) * km * ext;
          target.rearThighX = (isHeavy ? 0.14 : 0.10) * km * ext;
          target.rearThighY = (isHeavy ? 0.04 : 0.025) * ext;

          target.leadThighRot = -0.14 * ext;
          target.leadShinRot = -0.14 * ext;

          target.leadArmRot = 0.24 * ext;
          target.leadForearmRot = 0.14 * ext;
          target.rearArmRot = -0.26 * ext;
        }

        blendRate = t <= activeEnd ? 36.0 : 18.0;
        break;
      }

      case 'hurt':
      case 'hurt_high':
      case 'hurt_low':
      case 'hurt_heavy': {
        const isHeavy = this.currentState === 'hurt_heavy';
        const dur = isHeavy ? 0.32 : 0.22;
        const p = Math.min(1.0, t / dur);
        const recoil = Math.sin(p * Math.PI);

        target.rigY = -0.03 * recoil;
        target.torsoX = -(isHeavy ? 0.14 : 0.09) * recoil;
        target.torsoRot = (isHeavy ? 0.18 : 0.12) * recoil;

        target.leadArmRot = 0.22 * recoil;
        target.leadForearmRot = 0.25 * recoil;
        target.rearArmRot = 0.16 * recoil;
        target.rearForearmRot = 0.12 * recoil;

        target.leadThighRot = -0.10 * recoil;
        target.leadShinRot = -0.16 * recoil;
        target.rearThighRot = 0.14 * recoil;
        target.rearShinRot = -0.22 * recoil;
        blendRate = 32.0;
        break;
      }
    }

    // Layered pivot anticipation / settle when initiating or finishing a turn
    const turnPhase = this.getTurnPhase();
    if (turnPhase === 'pivot_out') {
      target.rigY -= 0.04;
      target.torsoRot -= 0.09;
      target.leadArmRot += 0.26;
      target.leadForearmRot += 0.30;
      target.leadThighRot += 0.10;
      target.leadShinRot -= 0.18;
      target.rearThighRot -= 0.08;
      target.rearShinRot -= 0.16;
      blendRate = 30.0;
    } else if (turnPhase === 'settle_in') {
      target.rigY -= 0.025;
      target.torsoRot += 0.06;
      target.leadArmRot -= 0.12;
      blendRate = 26.0;
    }

    // Frame-rate-independent exponential smoothing for fluid starts, stops, reversals & recovery
    const alpha = dt > 0 ? Math.min(1.0, 1.0 - Math.exp(-blendRate * dt)) : 1.0;
    const lerp = (a: number, b: number) => a + (b - a) * alpha;
    const p = this.rigPose;
    p.rigY = lerp(p.rigY, target.rigY);
    p.torsoX = lerp(p.torsoX, target.torsoX);
    p.torsoY = lerp(p.torsoY, target.torsoY);
    p.torsoRot = lerp(p.torsoRot, target.torsoRot);
    p.leadArmX = lerp(p.leadArmX, target.leadArmX);
    p.leadArmRot = lerp(p.leadArmRot, target.leadArmRot);
    p.leadForearmRot = lerp(p.leadForearmRot, target.leadForearmRot);
    p.rearArmX = lerp(p.rearArmX, target.rearArmX);
    p.rearArmRot = lerp(p.rearArmRot, target.rearArmRot);
    p.rearForearmRot = lerp(p.rearForearmRot, target.rearForearmRot);
    p.leadThighX = lerp(p.leadThighX, target.leadThighX);
    p.leadThighY = lerp(p.leadThighY, target.leadThighY);
    p.leadThighRot = lerp(p.leadThighRot, target.leadThighRot);
    p.leadShinRot = lerp(p.leadShinRot, target.leadShinRot);
    p.rearThighX = lerp(p.rearThighX, target.rearThighX);
    p.rearThighY = lerp(p.rearThighY, target.rearThighY);
    p.rearThighRot = lerp(p.rearThighRot, target.rearThighRot);
    p.rearShinRot = lerp(p.rearShinRot, target.rearShinRot);

    const base = rigGroup.userData.basePositions as Record<string, { x: number; y: number; z: number }> | undefined;
    if (base) {
      torsoGroup.position.set(base.torsoGroup.x + p.torsoX, base.torsoGroup.y + p.torsoY, base.torsoGroup.z);
      leadUpperArm.position.set(base.leadUpperArm.x + p.leadArmX, base.leadUpperArm.y, base.leadUpperArm.z);
      if (base.rearUpperArm) {
        rearUpperArm.position.set(base.rearUpperArm.x + p.rearArmX, base.rearUpperArm.y, base.rearUpperArm.z);
      }
      leadThigh.position.set(base.leadThigh.x + p.leadThighX, base.leadThigh.y + p.leadThighY, base.leadThigh.z);
      rearThigh.position.set(
        base.rearThigh.x + p.rearThighX,
        base.rearThigh.y + p.rearThighY,
        elevateRearLeg ? 0.008 : base.rearThigh.z
      );
    }

    rigGroup.position.set(0, p.rigY, 0);
    torsoGroup.rotation.set(0, 0, p.torsoRot);
    leadUpperArm.rotation.set(0, 0, p.leadArmRot);
    leadForearm.rotation.set(0, 0, p.leadForearmRot);
    rearUpperArm.rotation.set(0, 0, p.rearArmRot);
    rearForearm.rotation.set(0, 0, p.rearForearmRot);
    leadThigh.rotation.set(0, 0, p.leadThighRot);
    leadShin.rotation.set(0, 0, p.leadShinRot);
    rearThigh.rotation.set(0, 0, p.rearThighRot);
    rearShin.rotation.set(0, 0, p.rearShinRot);

    // Anchor ground contact shadow to floor even while airborne
    const groundShadow = nodes.groundShadow;
    if (groundShadow) {
      const h = Math.max(0, this.locoCtx.posY);
      groundShadow.position.y = -h - p.rigY + 0.015;
      const sScale = Math.max(0.45, 1.0 - h * 0.14);
      groundShadow.scale.set(sScale, sScale, 1.0);
    }
  }

  private updateAvatarSprite(t: number, dt: number = 0.016): void {
    const nodes = this.getAvatarNodes();
    const avatarGroup = nodes.avatarGroup;
    if (!avatarGroup) return;

    const avatarPlane = nodes.avatarPlane;
    const rigGroup = nodes.rigGroup;
    const turnFrontMesh = nodes.turnFrontMesh;
    const dir = rigGroup ? this.visualFacingTarget : (avatarGroup.scale.x < 0 ? -1 : 1);
    const appliedFacingScaleX = rigGroup ? this.visualFacingCurrent : dir;

    // Middle beat of authored turn: show full-width original front-facing bridge pose (no flat edge-on squeeze)
    if (
      rigGroup &&
      turnFrontMesh &&
      turnFrontMesh.userData.frontReady &&
      this.getTurnPhase() === 'front_bridge' &&
      this.isAynurPilotedState(this.currentState)
    ) {
      if (avatarPlane) avatarPlane.visible = false;
      rigGroup.visible = false;
      turnFrontMesh.visible = true;
      avatarGroup.position.set(0, -0.03, 0);
      avatarGroup.rotation.set(0, 0, 0);
      avatarGroup.scale.set(appliedFacingScaleX, 1.0, 1.0);
      return;
    }

    if (turnFrontMesh) turnFrontMesh.visible = false;

    if (rigGroup && rigGroup.userData.rigReady && this.isAynurPilotedState(this.currentState)) {
      if (avatarPlane) avatarPlane.visible = false;
      rigGroup.visible = true;
      avatarGroup.position.set(0, 0, 0);
      avatarGroup.rotation.set(0, 0, 0);
      avatarGroup.scale.set(appliedFacingScaleX, 1.0, 1.0);
      this.updateAynurArticulatedRig(rigGroup, t, dt);
      return;
    }

    if (avatarPlane) avatarPlane.visible = true;
    if (rigGroup) rigGroup.visible = false;

    let posX = 0;
    let posY = 0;
    let rotZ = 0;
    let scaleX = 1.0;
    let scaleY = 1.0;

    switch (this.currentState) {
      case 'idle': {
        const breathe = Math.sin(t * 3.2) * 0.012;
        scaleY = 1.0 + breathe;
        scaleX = 1.0 - breathe * 0.35;
        break;
      }
      case 'walk_forward':
      case 'walk_backward': {
        const walkDir = this.currentState === 'walk_forward' ? 1 : -0.8;
        const cycle = Math.sin(t * 9.0);
        posY = Math.abs(cycle) * 0.06;
        rotZ = -0.045 * walkDir * dir + cycle * 0.02;
        break;
      }
      case 'jump': {
        scaleY = 1.03;
        scaleX = 0.98;
        rotZ = -0.04 * dir;
        break;
      }
      case 'crouch':
      case 'block_low': {
        scaleY = 0.76;
        scaleX = 1.04;
        rotZ = -0.04 * dir;
        break;
      }
      case 'block': {
        scaleY = 0.96;
        posX = -0.06 * dir;
        rotZ = 0.05 * dir;
        break;
      }
      case 'punch':
      case 'punch_light':
      case 'punch_heavy':
      case 'punch_jump':
      case 'punch_crouch': {
        const isHeavy = this.currentState === 'punch_heavy';
        const dur = isHeavy ? 0.36 : 0.20;
        const p = Math.min(1.0, t / dur);
        const reach = p < 0.38 ? p / 0.38 : 1.0 - (p - 0.38) / 0.62;
        posX = (isHeavy ? 0.36 : 0.22) * reach * dir;
        rotZ = -(isHeavy ? 0.12 : 0.07) * reach * dir;
        scaleY = this.currentState === 'punch_crouch' ? 0.78 : 1.0;
        scaleX = 1.0 + 0.04 * reach;
        break;
      }
      case 'kick':
      case 'kick_light':
      case 'kick_heavy':
      case 'kick_jump':
      case 'kick_crouch': {
        const isHeavy = this.currentState === 'kick_heavy';
        const dur = isHeavy ? 0.42 : 0.26;
        const p = Math.min(1.0, t / dur);
        const ext = p < 0.40 ? p / 0.40 : 1.0 - (p - 0.40) / 0.60;
        posX = (isHeavy ? 0.42 : 0.28) * ext * dir;
        posY = (isHeavy ? 0.10 : 0.04) * ext;
        rotZ = -(isHeavy ? 0.14 : 0.09) * ext * dir;
        scaleY = this.currentState === 'kick_crouch' ? 0.76 : 1.0;
        scaleX = 1.0 + 0.05 * ext;
        break;
      }
      case 'special':
      case 'special_alex':
      case 'special_max':
      case 'special_ryan':
      case 'special_luna':
      case 'special_maya': {
        const dur = 0.50;
        const p = Math.min(1.0, t / dur);
        const ext = Math.sin(p * Math.PI);
        posX = 0.48 * ext * dir;
        posY = 0.20 * ext;
        rotZ = -0.16 * ext * dir;
        scaleX = 1.0 + 0.06 * ext;
        scaleY = 1.0 + 0.04 * ext;
        break;
      }
      case 'hurt':
      case 'hurt_high':
      case 'hurt_low':
      case 'hurt_heavy': {
        const dur = 0.28;
        const p = Math.min(1.0, t / dur);
        const recoil = Math.sin(p * Math.PI);
        posX = -0.18 * recoil * dir;
        rotZ = 0.15 * recoil * dir;
        break;
      }
      case 'ko': {
        const p = Math.min(1.0, t / 0.55);
        const ease = 1 - Math.pow(1 - p, 3);
        rotZ = 1.48 * ease * dir;
        posY = 0.12 * Math.sin(p * Math.PI);
        break;
      }
      case 'victory':
      case 'victory_alex':
      case 'victory_max':
      case 'victory_ryan':
      case 'victory_luna':
      case 'victory_maya': {
        posY = Math.abs(Math.sin(t * 5.0)) * 0.12;
        break;
      }
    }

    avatarGroup.position.set(posX, posY, 0);
    avatarGroup.rotation.set(0, 0, rotZ);
    avatarGroup.scale.set(appliedFacingScaleX * scaleX, scaleY, 1.0);
  }

  private applyBlendedPose(poseA: Pose, poseB: Pose, alpha: number): void {
    const boneKeys: (keyof ArticulatedBones)[] = [
      'hips', 'torso', 'chest', 'head',
      'leftUpperArm', 'leftForearm', 'leftHand',
      'rightUpperArm', 'rightForearm', 'rightHand',
      'leftThigh', 'leftShin', 'leftFoot',
      'rightThigh', 'rightShin', 'rightFoot'
    ];

    for (const key of boneKeys) {
      const bone = this.bones[key];
      if (!bone) continue;

      const tA = poseA[key] || { rot: [0, 0, 0] };
      const tB = poseB[key] || { rot: [0, 0, 0] };

      bone.rotation.x = tA.rot[0] + (tB.rot[0] - tA.rot[0]) * alpha;
      bone.rotation.y = tA.rot[1] + (tB.rot[1] - tA.rot[1]) * alpha;
      bone.rotation.z = tA.rot[2] + (tB.rot[2] - tA.rot[2]) * alpha;

      if (tA.pos || tB.pos) {
        const defY = key === 'hips' ? this.defaultHipsY : 0;
        const pAx = tA.pos ? tA.pos[0] : 0;
        const pAy = tA.pos ? tA.pos[1] : defY;
        const pAz = tA.pos ? tA.pos[2] : 0;

        const pBx = tB.pos ? tB.pos[0] : 0;
        const pBy = tB.pos ? tB.pos[1] : defY;
        const pBz = tB.pos ? tB.pos[2] : 0;

        bone.position.x = pAx + (pBx - pAx) * alpha;
        bone.position.y = pAy + (pBy - pAy) * alpha;
        bone.position.z = pAz + (pBz - pAz) * alpha;
      }
    }
  }

  private samplePose(state: AnimationState, t: number): Pose {
    switch (state) {
      case 'idle':
        return this.getPoseIdle(t);
      case 'walk_forward':
        return this.getPoseWalk(t, 1.0);
      case 'walk_backward':
        return this.getPoseWalk(t, -0.8);
      case 'jump':
        return this.getPoseJump(t);
      case 'crouch':
        return this.getPoseCrouch(t);

      // Punches
      case 'punch':
      case 'punch_light':
        return this.getPosePunchLight(t);
      case 'punch_heavy':
        return this.getPosePunchHeavy(t);
      case 'punch_jump':
        return this.getPosePunchJump(t);
      case 'punch_crouch':
        return this.getPosePunchCrouch(t);

      // Kicks
      case 'kick':
      case 'kick_light':
        return this.getPoseKickLight(t);
      case 'kick_heavy':
        return this.getPoseKickHeavy(t);
      case 'kick_jump':
        return this.getPoseKickJump(t);
      case 'kick_crouch':
        return this.getPoseKickCrouch(t);

      // Specials
      case 'special':
      case 'special_alex':
        return this.getPoseSpecialAlex(t);
      case 'special_max':
        return this.getPoseSpecialMax(t);
      case 'special_ryan':
        return this.getPoseSpecialRyan(t);
      case 'special_luna':
        return this.getPoseSpecialLuna(t);
      case 'special_maya':
        return this.getPoseSpecialMaya(t);

      // Defense & Reactions
      case 'block':
        return this.getPoseBlock(t);
      case 'block_low':
        return this.getPoseBlockLow(t);
      case 'hurt':
      case 'hurt_high':
        return this.getPoseHurtHigh(t);
      case 'hurt_low':
        return this.getPoseHurtLow(t);
      case 'hurt_heavy':
        return this.getPoseHurtHeavy(t);
      case 'ko':
        return this.getPoseKO(t);

      // Character-specific Victories
      case 'victory':
      case 'victory_alex':
        return this.getPoseVictoryAlex(t);
      case 'victory_max':
        return this.getPoseVictoryMax(t);
      case 'victory_ryan':
        return this.getPoseVictoryRyan(t);
      case 'victory_luna':
        return this.getPoseVictoryLuna(t);
      case 'victory_maya':
        return this.getPoseVictoryMaya(t);

      default:
        return this.getPoseIdle(t);
    }
  }

  // --- CORE POSES ---

  private getPoseIdle(t: number): Pose {
    const cycle = Math.sin(t * 3.2);
    const breathe = Math.sin(t * 2.0) * 0.04;
    return {
      hips: {
        pos: [0, this.defaultHipsY - Math.abs(cycle) * 0.03, 0],
        rot: [0, 0.35, 0]
      },
      torso: { rot: [0.05, 0.1, 0] },
      chest: { rot: [breathe, 0.15, 0] },
      head: { rot: [-0.05, -0.4, 0] },
      leftUpperArm: { rot: [-0.75 + cycle * 0.05, 0.3, 0.4] },
      leftForearm: { rot: [-1.4, 0.4, -0.3] },
      rightUpperArm: { rot: [-0.6 + cycle * 0.04, -0.2, -0.5] },
      rightForearm: { rot: [-1.6, -0.5, 0.4] },
      leftThigh: { rot: [-0.25, 0.2, 0.1] },
      leftShin: { rot: [0.35, 0, 0] },
      rightThigh: { rot: [0.25, -0.1, -0.1] },
      rightShin: { rot: [0.3, 0, 0] }
    };
  }

  private getPoseWalk(t: number, speedMult: number): Pose {
    const freq = 6.5 * Math.abs(speedMult);
    const cycle = Math.sin(t * freq);
    const dir = Math.sign(speedMult);

    return {
      hips: {
        pos: [0, this.defaultHipsY - Math.abs(cycle) * 0.04, 0],
        rot: [0.08 * dir, 0.25 + cycle * 0.1, 0]
      },
      torso: { rot: [0.06 * dir, 0, -cycle * 0.08] },
      chest: { rot: [0.05 * dir, -cycle * 0.12, 0] },
      head: { rot: [0, -0.2, 0] },
      leftUpperArm: { rot: [-0.7 - cycle * 0.4 * dir, 0.3, 0.4] },
      leftForearm: { rot: [-1.3 - cycle * 0.2, 0.3, -0.2] },
      rightUpperArm: { rot: [-0.6 + cycle * 0.4 * dir, -0.2, -0.5] },
      rightForearm: { rot: [-1.5 + cycle * 0.2, -0.4, 0.3] },
      leftThigh: { rot: [cycle * 0.65 * dir, 0.1, 0] },
      leftShin: { rot: [Math.max(0, -cycle * 0.7 * dir), 0, 0] },
      rightThigh: { rot: [-cycle * 0.65 * dir, -0.1, 0] },
      rightShin: { rot: [Math.max(0, cycle * 0.7 * dir), 0, 0] }
    };
  }

  private getPoseJump(t: number): Pose {
    return {
      hips: { pos: [0, this.defaultHipsY + 0.1, 0], rot: [0.15, 0.2, 0] },
      torso: { rot: [0.1, 0, 0] },
      chest: { rot: [0.1, 0.1, 0] },
      head: { rot: [-0.2, -0.3, 0] },
      leftUpperArm: { rot: [-1.8, 0.4, 0.5] },
      leftForearm: { rot: [-1.1, 0.2, -0.2] },
      rightUpperArm: { rot: [-1.6, -0.3, -0.6] },
      rightForearm: { rot: [-1.2, -0.3, 0.3] },
      leftThigh: { rot: [-1.0, 0.2, 0.2] },
      leftShin: { rot: [1.2, 0, 0] },
      rightThigh: { rot: [-0.7, -0.2, -0.2] },
      rightShin: { rot: [1.3, 0, 0] }
    };
  }

  private getPoseCrouch(t: number): Pose {
    return {
      hips: { pos: [0, this.defaultHipsY - 0.42, 0], rot: [0.2, 0.35, 0] },
      torso: { rot: [0.35, 0.1, 0] },
      chest: { rot: [0.2, 0.1, 0] },
      head: { rot: [-0.35, -0.4, 0] },
      leftUpperArm: { rot: [-1.1, 0.4, 0.3] },
      leftForearm: { rot: [-1.5, 0.4, -0.3] },
      rightUpperArm: { rot: [-0.9, -0.3, -0.4] },
      rightForearm: { rot: [-1.6, -0.5, 0.4] },
      leftThigh: { rot: [-1.4, 0.3, 0.2] },
      leftShin: { rot: [1.7, 0, 0] },
      rightThigh: { rot: [-1.2, -0.3, -0.2] },
      rightShin: { rot: [1.8, 0, 0] }
    };
  }

  // --- ADVANCED PUNCHES ---

  private getPosePunchLight(t: number): Pose {
    // Fast snap jab (0.20s duration)
    const dur = 0.20;
    const p = Math.min(1.0, t / dur);
    const reach = p < 0.35 ? p / 0.35 : 1.0 - (p - 0.35) / 0.65;

    return {
      hips: { pos: [0, this.defaultHipsY, 0.1 * reach], rot: [0, 0.45 * reach, 0] },
      torso: { rot: [0.05, 0.4 * reach, 0] },
      chest: { rot: [0.08, 0.5 * reach, 0] },
      head: { rot: [0, -0.45 * reach, 0] },
      leftUpperArm: { rot: [-0.9, 0.4, 0.4] },
      leftForearm: { rot: [-1.6, 0.5, -0.3] },
      rightUpperArm: { rot: [-1.5 * reach - 0.3 * (1 - reach), -0.1, -0.1] },
      rightForearm: { rot: [-0.15 * reach - 1.4 * (1 - reach), 0, 0] },
      leftThigh: { rot: [-0.35 * reach - 0.2 * (1 - reach), 0.2, 0.1] },
      leftShin: { rot: [0.35, 0, 0] },
      rightThigh: { rot: [0.3, -0.1, -0.1] },
      rightShin: { rot: [0.2, 0, 0] }
    };
  }

  private getPosePunchHeavy(t: number): Pose {
    // Heavy straight punch (0.36s duration) with full body commitment
    const dur = 0.36;
    const p = Math.min(1.0, t / dur);
    const reach = p < 0.40 ? p / 0.40 : 1.0 - (p - 0.40) / 0.60;

    return {
      hips: { pos: [0, this.defaultHipsY - 0.08 * reach, 0.25 * reach], rot: [0.1 * reach, 0.85 * reach, 0] },
      torso: { rot: [0.15 * reach, 0.7 * reach, 0] },
      chest: { rot: [0.15 * reach, 0.8 * reach, 0] },
      head: { rot: [-0.05, -0.7 * reach, 0] },
      leftUpperArm: { rot: [-0.6 * reach - 0.9 * (1 - reach), 0.3, 0.6] },
      leftForearm: { rot: [-1.3, 0.3, -0.2] },
      rightUpperArm: { rot: [-1.65 * reach - 0.2 * (1 - reach), 0, -0.3 * reach] },
      rightForearm: { rot: [-0.05 * reach - 1.5 * (1 - reach), 0, 0] },
      leftThigh: { rot: [-0.6 * reach - 0.2 * (1 - reach), 0.3, 0.2] },
      leftShin: { rot: [0.7 * reach + 0.3 * (1 - reach), 0, 0] },
      rightThigh: { rot: [0.5 * reach + 0.2 * (1 - reach), -0.2, -0.2] },
      rightShin: { rot: [0.3, 0, 0] }
    };
  }

  private getPosePunchJump(t: number): Pose {
    const dur = 0.30;
    const p = Math.min(1.0, t / dur);
    const reach = p < 0.4 ? p / 0.4 : 1.0 - (p - 0.4) / 0.6;

    return {
      hips: { pos: [0, this.defaultHipsY + 0.1, 0], rot: [0.2, 0.3 * reach, 0] },
      torso: { rot: [0.25 * reach, 0.2 * reach, 0] },
      chest: { rot: [0.3 * reach, 0.3 * reach, 0] },
      head: { rot: [-0.25, -0.3 * reach, 0] },
      leftUpperArm: { rot: [-1.5, 0.3, 0.5] },
      leftForearm: { rot: [-1.2, 0.2, -0.2] },
      // Downward angled aerial hammer punch
      rightUpperArm: { rot: [-1.2 * reach - 0.4 * (1 - reach), 0, -0.4 * reach] },
      rightForearm: { rot: [-0.5 * reach - 1.4 * (1 - reach), 0, 0] },
      leftThigh: { rot: [-1.1, 0.2, 0.2] },
      leftShin: { rot: [1.3, 0, 0] },
      rightThigh: { rot: [-0.8, -0.2, -0.2] },
      rightShin: { rot: [1.2, 0, 0] }
    };
  }

  private getPosePunchCrouch(t: number): Pose {
    const dur = 0.22;
    const p = Math.min(1.0, t / dur);
    const reach = p < 0.35 ? p / 0.35 : 1.0 - (p - 0.35) / 0.65;

    return {
      hips: { pos: [0, this.defaultHipsY - 0.42, 0.15 * reach], rot: [0.2, 0.45 * reach, 0] },
      torso: { rot: [0.35, 0.3 * reach, 0] },
      chest: { rot: [0.25, 0.4 * reach, 0] },
      head: { rot: [-0.3, -0.35 * reach, 0] },
      leftUpperArm: { rot: [-1.2, 0.4, 0.3] },
      leftForearm: { rot: [-1.6, 0.4, -0.3] },
      // Low body punch
      rightUpperArm: { rot: [-1.1 * reach - 0.5 * (1 - reach), 0, -0.2] },
      rightForearm: { rot: [-0.1 * reach - 1.5 * (1 - reach), 0, 0] },
      leftThigh: { rot: [-1.4, 0.3, 0.2] },
      leftShin: { rot: [1.7, 0, 0] },
      rightThigh: { rot: [-1.2, -0.3, -0.2] },
      rightShin: { rot: [1.8, 0, 0] }
    };
  }

  // --- ADVANCED KICKS ---

  private getPoseKickLight(t: number): Pose {
    const dur = 0.26;
    const p = Math.min(1.0, t / dur);
    const ext = p < 0.38 ? p / 0.38 : 1.0 - (p - 0.38) / 0.62;

    return {
      hips: { pos: [0, this.defaultHipsY + 0.05 * ext, 0], rot: [-0.15 * ext, -0.35 * ext, 0] },
      torso: { rot: [-0.15 * ext, 0.15 * ext, 0] },
      chest: { rot: [-0.1 * ext, 0.2 * ext, 0] },
      head: { rot: [0.1 * ext, -0.25 * ext, 0] },
      leftUpperArm: { rot: [-1.1 * ext - 0.6, 0.4, 0.5] },
      leftForearm: { rot: [-1.4, 0.2, -0.2] },
      rightUpperArm: { rot: [0.3 * ext - 0.5, -0.4, -0.7] },
      rightForearm: { rot: [-0.9, -0.3, 0.2] },
      leftThigh: { rot: [0.1 * ext - 0.1, 0.1, 0] },
      leftShin: { rot: [0.2, 0, 0] },
      rightThigh: { rot: [-1.45 * ext + 0.2 * (1 - ext), -0.2 * ext, -0.1] },
      rightShin: { rot: [0.15 * ext + 0.7 * (1 - ext), 0, 0] },
      rightFoot: { rot: [-0.25 * ext, 0, 0] }
    };
  }

  private getPoseKickHeavy(t: number): Pose {
    // Powerful high roundhouse kick (0.42s duration)
    const dur = 0.42;
    const p = Math.min(1.0, t / dur);
    const ext = p < 0.42 ? p / 0.42 : 1.0 - (p - 0.42) / 0.58;

    return {
      hips: { pos: [0, this.defaultHipsY + 0.12 * ext, 0], rot: [-0.35 * ext, -0.7 * ext, 0.2 * ext] },
      torso: { rot: [-0.3 * ext, 0.35 * ext, -0.15 * ext] },
      chest: { rot: [-0.25 * ext, 0.45 * ext, 0] },
      head: { rot: [0.2 * ext, -0.45 * ext, 0] },
      leftUpperArm: { rot: [-1.4 * ext - 0.5, 0.4, 0.7] },
      leftForearm: { rot: [-1.3, 0.2, -0.2] },
      rightUpperArm: { rot: [0.8 * ext - 0.4, -0.5, -1.0] },
      rightForearm: { rot: [-0.7, -0.4, 0.2] },
      leftThigh: { rot: [0.3 * ext - 0.1, 0.1, 0] },
      leftShin: { rot: [0.3, 0, 0] },
      // High head-height kick
      rightThigh: { rot: [-1.85 * ext + 0.2 * (1 - ext), -0.45 * ext, -0.25 * ext] },
      rightShin: { rot: [0.05 * ext + 0.9 * (1 - ext), 0, 0] },
      rightFoot: { rot: [-0.4 * ext, 0, 0] }
    };
  }

  private getPoseKickJump(t: number): Pose {
    const dur = 0.34;
    const p = Math.min(1.0, t / dur);
    const ext = p < 0.4 ? p / 0.4 : 1.0 - (p - 0.4) / 0.6;

    return {
      hips: { pos: [0, this.defaultHipsY + 0.15, 0], rot: [-0.2 * ext, -0.4 * ext, 0] },
      torso: { rot: [-0.15 * ext, 0.2 * ext, 0] },
      chest: { rot: [-0.1 * ext, 0.25 * ext, 0] },
      head: { rot: [0.1 * ext, -0.3 * ext, 0] },
      leftUpperArm: { rot: [-1.6, 0.3, 0.6] },
      leftForearm: { rot: [-1.1, 0.2, -0.2] },
      rightUpperArm: { rot: [0.4 * ext - 0.6, -0.4, -0.8] },
      rightForearm: { rot: [-0.8, -0.3, 0.2] },
      leftThigh: { rot: [-1.1, 0.2, 0.2] },
      leftShin: { rot: [1.3, 0, 0] },
      // Flying jump kick
      rightThigh: { rot: [-1.55 * ext - 0.2 * (1 - ext), -0.25 * ext, -0.2] },
      rightShin: { rot: [0.1 * ext + 1.1 * (1 - ext), 0, 0] },
      rightFoot: { rot: [-0.35 * ext, 0, 0] }
    };
  }

  private getPoseKickCrouch(t: number): Pose {
    // Low sweeping leg kick along the ground
    const dur = 0.28;
    const p = Math.min(1.0, t / dur);
    const ext = p < 0.38 ? p / 0.38 : 1.0 - (p - 0.38) / 0.62;

    return {
      hips: { pos: [0, this.defaultHipsY - 0.52, 0.1 * ext], rot: [-0.15 * ext, -0.5 * ext, 0] },
      torso: { rot: [0.4 * ext + 0.2, 0.3 * ext, 0] },
      chest: { rot: [0.3 * ext + 0.1, 0.35 * ext, 0] },
      head: { rot: [-0.25, -0.4 * ext, 0] },
      leftUpperArm: { rot: [-1.3, 0.4, 0.3] },
      leftForearm: { rot: [-1.5, 0.4, -0.3] },
      rightUpperArm: { rot: [0.2 * ext - 0.8, -0.3, -0.6] },
      rightForearm: { rot: [-1.2, -0.4, 0.3] },
      leftThigh: { rot: [-1.5, 0.4, 0.3] },
      leftShin: { rot: [1.8, 0, 0] },
      // Sweeping extended leg at shin/ankle height
      rightThigh: { rot: [-1.25 * ext - 0.5 * (1 - ext), -0.2 * ext, -0.15] },
      rightShin: { rot: [0.1 * ext + 1.2 * (1 - ext), 0, 0] },
      rightFoot: { rot: [-0.2 * ext, 0, 0] }
    };
  }

  // --- 5 CHARACTER-SPECIFIC SPECIAL ATTACKS ---

  private getPoseSpecialAlex(t: number): Pose {
    // FIRE STRIKE: forward lunging flaming punch
    const dur = 0.50;
    const p = Math.min(1.0, t / dur);
    const lunge = p < 0.42 ? p / 0.42 : 1.0 - (p - 0.42) / 0.58;

    return {
      hips: { pos: [0, this.defaultHipsY - 0.12 * lunge, 0.35 * lunge], rot: [0.15 * lunge, 0.9 * lunge, 0] },
      torso: { rot: [0.2 * lunge, 0.75 * lunge, 0] },
      chest: { rot: [0.2 * lunge, 0.85 * lunge, 0] },
      head: { rot: [-0.1, -0.8 * lunge, 0] },
      leftUpperArm: { rot: [0.4 * lunge - 0.8 * (1 - lunge), 0.3, 0.8] },
      leftForearm: { rot: [-1.1, 0.3, -0.2] },
      rightUpperArm: { rot: [-1.7 * lunge - 0.3 * (1 - lunge), 0, -0.3] },
      rightForearm: { rot: [-0.05 * lunge - 1.5 * (1 - lunge), 0, 0] },
      leftThigh: { rot: [-0.7 * lunge - 0.2 * (1 - lunge), 0.3, 0.2] },
      leftShin: { rot: [0.8 * lunge + 0.3 * (1 - lunge), 0, 0] },
      rightThigh: { rot: [0.6 * lunge + 0.2 * (1 - lunge), -0.2, -0.2] },
      rightShin: { rot: [0.3, 0, 0] }
    };
  }

  private getPoseSpecialMax(t: number): Pose {
    // THUNDER KICK: fast spinning 360 electric heel kick
    const dur = 0.52;
    const p = Math.min(1.0, t / dur);
    const spin = p * Math.PI * 2;
    const ext = Math.sin(p * Math.PI);

    return {
      hips: { pos: [0, this.defaultHipsY + 0.2 * ext, 0], rot: [0, spin, 0] },
      torso: { rot: [-0.2 * ext, 0, 0] },
      chest: { rot: [-0.15 * ext, 0, 0] },
      head: { rot: [0.1 * ext, 0, 0] },
      leftUpperArm: { rot: [-1.4, 0.4, 0.6] },
      leftForearm: { rot: [-1.2, 0.2, -0.2] },
      rightUpperArm: { rot: [0.6 * ext - 0.5, -0.5, -0.8] },
      rightForearm: { rot: [-0.8, -0.3, 0.2] },
      leftThigh: { rot: [0.2 * ext - 0.1, 0.1, 0] },
      leftShin: { rot: [0.3, 0, 0] },
      rightThigh: { rot: [-1.8 * ext + 0.2 * (1 - ext), -0.3 * ext, -0.2] },
      rightShin: { rot: [0.1 * ext + 0.8 * (1 - ext), 0, 0] },
      rightFoot: { rot: [-0.3 * ext, 0, 0] }
    };
  }

  private getPoseSpecialRyan(t: number): Pose {
    // SHADOW RUSH: hyper-fast forward dash strike
    const dur = 0.48;
    const p = Math.min(1.0, t / dur);
    const dash = p < 0.45 ? p / 0.45 : 1.0 - (p - 0.45) / 0.55;

    return {
      hips: { pos: [0, this.defaultHipsY - 0.25 * dash, 0.45 * dash], rot: [0.4 * dash, 0.4 * dash, 0] },
      torso: { rot: [0.45 * dash, 0.3 * dash, 0] },
      chest: { rot: [0.35 * dash, 0.4 * dash, 0] },
      head: { rot: [-0.4 * dash, -0.35 * dash, 0] },
      leftUpperArm: { rot: [0.8 * dash - 0.8, 0.3, 0.6] },
      leftForearm: { rot: [-0.6 * dash - 1.2 * (1 - dash), 0.2, 0] },
      rightUpperArm: { rot: [-1.6 * dash - 0.3 * (1 - dash), 0, -0.2] },
      rightForearm: { rot: [-0.1 * dash - 1.4 * (1 - dash), 0, 0] },
      leftThigh: { rot: [-0.9 * dash - 0.2 * (1 - dash), 0.3, 0.2] },
      leftShin: { rot: [1.1 * dash + 0.3 * (1 - dash), 0, 0] },
      rightThigh: { rot: [0.8 * dash + 0.2 * (1 - dash), -0.2, -0.2] },
      rightShin: { rot: [0.4, 0, 0] }
    };
  }

  private getPoseSpecialLuna(t: number): Pose {
    // PHOENIX KICK: ascending rising dragon kick
    const dur = 0.54;
    const p = Math.min(1.0, t / dur);
    const rise = Math.sin(p * Math.PI);

    return {
      hips: { pos: [0, this.defaultHipsY + 0.45 * rise, 0], rot: [-0.4 * rise, -0.5 * rise, 0] },
      torso: { rot: [-0.35 * rise, 0.3 * rise, 0] },
      chest: { rot: [-0.3 * rise, 0.4 * rise, 0] },
      head: { rot: [0.3 * rise, -0.4 * rise, 0] },
      leftUpperArm: { rot: [-2.2 * rise - 0.6 * (1 - rise), 0.3, 0.4] },
      leftForearm: { rot: [-0.5 * rise - 1.2 * (1 - rise), 0.2, 0] },
      rightUpperArm: { rot: [0.8 * rise - 0.5, -0.4, -0.8] },
      rightForearm: { rot: [-0.7, -0.3, 0.2] },
      leftThigh: { rot: [0.3 * rise - 0.1, 0.1, 0] },
      leftShin: { rot: [0.2, 0, 0] },
      // Rising vertical kick launched upwards
      rightThigh: { rot: [-2.2 * rise + 0.2 * (1 - rise), -0.3 * rise, -0.2] },
      rightShin: { rot: [0.05 * rise + 0.8 * (1 - rise), 0, 0] },
      rightFoot: { rot: [-0.45 * rise, 0, 0] }
    };
  }

  private getPoseSpecialMaya(t: number): Pose {
    // DRAGON SPIN: fast full 360 sweep with purple shockwave
    const dur = 0.52;
    const p = Math.min(1.0, t / dur);
    const spin = p * Math.PI * 2;
    const low = Math.sin(p * Math.PI);

    return {
      hips: { pos: [0, this.defaultHipsY - 0.35 * low, 0], rot: [0.2 * low, spin, 0] },
      torso: { rot: [0.25 * low, 0, 0] },
      chest: { rot: [0.2 * low, 0, 0] },
      head: { rot: [-0.2 * low, 0, 0] },
      leftUpperArm: { rot: [-1.2, 0.5, 0.5] },
      leftForearm: { rot: [-1.4, 0.3, -0.2] },
      rightUpperArm: { rot: [-1.2, -0.5, -0.5] },
      rightForearm: { rot: [-1.4, -0.3, 0.2] },
      leftThigh: { rot: [-1.3 * low - 0.2 * (1 - low), 0.3, 0.2] },
      leftShin: { rot: [1.6 * low + 0.3 * (1 - low), 0, 0] },
      // Sweeping leg extended 360 degrees
      rightThigh: { rot: [-1.4 * low + 0.2 * (1 - low), -0.3 * low, -0.2] },
      rightShin: { rot: [0.1 * low + 0.7 * (1 - low), 0, 0] },
      rightFoot: { rot: [-0.3 * low, 0, 0] }
    };
  }

  // --- DEFENSE & HIT REACTIONS ---

  private getPoseBlock(t: number): Pose {
    return {
      hips: { pos: [0, this.defaultHipsY - 0.10, 0], rot: [0.08, 0.4, 0] },
      torso: { rot: [0.12, 0.1, 0] },
      chest: { rot: [0.15, 0.15, 0] },
      head: { rot: [-0.15, -0.4, 0] },
      leftUpperArm: { rot: [-1.2, 0.5, 0.4] },
      leftForearm: { rot: [-1.8, 0.6, -0.4] },
      rightUpperArm: { rot: [-1.1, -0.4, -0.3] },
      rightForearm: { rot: [-1.9, -0.5, 0.4] },
      leftThigh: { rot: [-0.4, 0.2, 0.1] },
      leftShin: { rot: [0.5, 0, 0] },
      rightThigh: { rot: [0.3, -0.1, -0.1] },
      rightShin: { rot: [0.4, 0, 0] }
    };
  }

  private getPoseBlockLow(t: number): Pose {
    return {
      hips: { pos: [0, this.defaultHipsY - 0.44, 0], rot: [0.2, 0.4, 0] },
      torso: { rot: [0.35, 0.1, 0] },
      chest: { rot: [0.25, 0.15, 0] },
      head: { rot: [-0.35, -0.4, 0] },
      leftUpperArm: { rot: [-1.3, 0.5, 0.3] },
      leftForearm: { rot: [-1.8, 0.6, -0.3] },
      rightUpperArm: { rot: [-1.2, -0.4, -0.3] },
      rightForearm: { rot: [-1.9, -0.5, 0.3] },
      leftThigh: { rot: [-1.4, 0.3, 0.2] },
      leftShin: { rot: [1.7, 0, 0] },
      rightThigh: { rot: [-1.2, -0.3, -0.2] },
      rightShin: { rot: [1.8, 0, 0] }
    };
  }

  private getPoseHurtHigh(t: number): Pose {
    const shake = Math.sin(t * 32.0) * 0.08;
    return {
      hips: { pos: [0, this.defaultHipsY - 0.08, -0.1], rot: [-0.25, 0.1 + shake, 0] },
      torso: { rot: [-0.3, 0, shake] },
      chest: { rot: [-0.35, 0, 0] },
      head: { rot: [0.45, 0, shake * 1.5] },
      leftUpperArm: { rot: [-0.4, 0.4, 0.8] },
      leftForearm: { rot: [-0.8, 0.2, 0] },
      rightUpperArm: { rot: [-0.3, -0.4, -0.8] },
      rightForearm: { rot: [-0.7, -0.2, 0] },
      leftThigh: { rot: [-0.2, 0.2, 0.1] },
      leftShin: { rot: [0.4, 0, 0] },
      rightThigh: { rot: [0.3, -0.1, -0.1] },
      rightShin: { rot: [0.5, 0, 0] }
    };
  }

  private getPoseHurtLow(t: number): Pose {
    const shake = Math.sin(t * 28.0) * 0.06;
    return {
      hips: { pos: [0, this.defaultHipsY - 0.15, -0.05], rot: [0.35, 0.1 + shake, 0] },
      torso: { rot: [0.4, 0, shake] },
      chest: { rot: [0.3, 0, 0] },
      head: { rot: [-0.2, 0, shake] },
      leftUpperArm: { rot: [-0.8, 0.3, 0.5] },
      leftForearm: { rot: [-1.1, 0.2, 0] },
      rightUpperArm: { rot: [-0.7, -0.3, -0.5] },
      rightForearm: { rot: [-1.0, -0.2, 0] },
      leftThigh: { rot: [-0.7, 0.3, 0.2] },
      leftShin: { rot: [0.8, 0, 0] },
      rightThigh: { rot: [-0.5, -0.2, -0.1] },
      rightShin: { rot: [0.7, 0, 0] }
    };
  }

  private getPoseHurtHeavy(t: number): Pose {
    const shake = Math.sin(t * 36.0) * 0.12;
    return {
      hips: { pos: [0, this.defaultHipsY - 0.12, -0.2], rot: [-0.45, 0.15 + shake, 0] },
      torso: { rot: [-0.5, 0, shake * 1.5] },
      chest: { rot: [-0.55, 0, 0] },
      head: { rot: [0.6, 0, shake * 2] },
      leftUpperArm: { rot: [-0.2, 0.5, 1.1] },
      leftForearm: { rot: [-0.5, 0.2, 0] },
      rightUpperArm: { rot: [-0.1, -0.5, -1.1] },
      rightForearm: { rot: [-0.4, -0.2, 0] },
      leftThigh: { rot: [-0.3, 0.3, 0.2] },
      leftShin: { rot: [0.5, 0, 0] },
      rightThigh: { rot: [0.4, -0.2, -0.2] },
      rightShin: { rot: [0.6, 0, 0] }
    };
  }

  private getPoseKO(t: number): Pose {
    const fall = Math.min(1.0, t / 0.55);
    return {
      hips: {
        pos: [0, this.defaultHipsY * (1.0 - fall * 0.88), -fall * 0.65],
        rot: [-Math.PI * 0.48 * fall, 0, 0]
      },
      torso: { rot: [0, 0, 0] },
      chest: { rot: [0, 0, 0] },
      head: { rot: [0.2 * (1 - fall), 0.3 * fall, 0] },
      leftUpperArm: { rot: [0, 0, 1.2 * fall] },
      leftForearm: { rot: [0, 0, 0] },
      rightUpperArm: { rot: [0, 0, -1.2 * fall] },
      rightForearm: { rot: [0, 0, 0] },
      leftThigh: { rot: [0, 0, 0.3 * fall] },
      leftShin: { rot: [0, 0, 0] },
      rightThigh: { rot: [0, 0, -0.3 * fall] },
      rightShin: { rot: [0, 0, 0] }
    };
  }

  // --- 5 CHARACTER-SPECIFIC VICTORY ANIMATIONS ---

  private getPoseVictoryAlex(t: number): Pose {
    // ALEX: Raises right fist high in triumph, chest out
    const cheer = Math.sin(t * 3.5) * 0.06;
    return {
      hips: { pos: [0, this.defaultHipsY, 0], rot: [0, -0.2, 0] },
      torso: { rot: [-0.08, 0, 0] },
      chest: { rot: [-0.12, 0.1, 0] },
      head: { rot: [-0.15, 0.1, 0] },
      // Left arm resting on hip
      leftUpperArm: { rot: [0.3, 0.4, 0.8] },
      leftForearm: { rot: [-1.4, 0.4, -0.3] },
      // Right fist held high in the air
      rightUpperArm: { rot: [-2.9 + cheer, -0.15, -0.25] },
      rightForearm: { rot: [-0.25, -0.1, 0] },
      leftThigh: { rot: [0, 0, 0.2] },
      leftShin: { rot: [0.1, 0, 0] },
      rightThigh: { rot: [0, 0, -0.2] },
      rightShin: { rot: [0.1, 0, 0] }
    };
  }

  private getPoseVictoryMax(t: number): Pose {
    // MAX: Celebratory boxer double pump and flex
    const flex = Math.sin(t * 4.0) * 0.08;
    return {
      hips: { pos: [0, this.defaultHipsY - 0.05, 0], rot: [0, 0, 0] },
      torso: { rot: [0.05, 0, 0] },
      chest: { rot: [0.1 + flex, 0, 0] },
      head: { rot: [-0.1, 0, 0] },
      // Both arms flexed at 90 degrees showing biceps
      leftUpperArm: { rot: [-1.5, 0.4, 1.4] },
      leftForearm: { rot: [-1.9 + flex, 0.4, 0] },
      rightUpperArm: { rot: [-1.5, -0.4, -1.4] },
      rightForearm: { rot: [-1.9 + flex, -0.4, 0] },
      leftThigh: { rot: [0, 0, 0.3] },
      leftShin: { rot: [0.2, 0, 0] },
      rightThigh: { rot: [0, 0, -0.3] },
      rightShin: { rot: [0.2, 0, 0] }
    };
  }

  private getPoseVictoryRyan(t: number): Pose {
    // RYAN: Crosses arms across chest and coolly nods toward the camera
    const breath = Math.sin(t * 2.2) * 0.03;
    return {
      hips: { pos: [0, this.defaultHipsY, 0], rot: [0, 0.25, 0] },
      torso: { rot: [-0.05, 0, 0] },
      chest: { rot: [-0.08 + breath, -0.1, 0] },
      head: { rot: [-0.08, -0.25, 0] },
      // Crossed arms pose
      leftUpperArm: { rot: [-1.1, 0.7, 0.6] },
      leftForearm: { rot: [-1.6, 0.8, -0.5] },
      rightUpperArm: { rot: [-1.0, -0.7, -0.6] },
      rightForearm: { rot: [-1.6, -0.8, 0.5] },
      leftThigh: { rot: [0.1, 0.1, 0.15] },
      leftShin: { rot: [0.1, 0, 0] },
      rightThigh: { rot: [-0.1, -0.1, -0.15] },
      rightShin: { rot: [0.1, 0, 0] }
    };
  }

  private getPoseVictoryLuna(t: number): Pose {
    // LUNA: Confident martial arts bow / respectful ninja pose
    const bow = Math.sin(t * 2.5) * 0.04;
    return {
      hips: { pos: [0, this.defaultHipsY, 0], rot: [0, 0, 0] },
      torso: { rot: [0.1 + bow, 0, 0] },
      chest: { rot: [0.08 + bow, 0, 0] },
      head: { rot: [0.15, 0, 0] },
      // Palms pressed together in martial salute at chest
      leftUpperArm: { rot: [-1.1, 0.5, 0.4] },
      leftForearm: { rot: [-1.6, 0.6, -0.5] },
      rightUpperArm: { rot: [-1.1, -0.5, -0.4] },
      rightForearm: { rot: [-1.6, -0.6, 0.5] },
      leftThigh: { rot: [0, 0, 0.1] },
      leftShin: { rot: [0.05, 0, 0] },
      rightThigh: { rot: [0, 0, -0.1] },
      rightShin: { rot: [0.05, 0, 0] }
    };
  }

  private getPoseVictoryMaya(t: number): Pose {
    // MAYA: Spins gracefully into traditional Muay Thai warrior pose
    const breath = Math.sin(t * 3.0) * 0.05;
    return {
      hips: { pos: [0, this.defaultHipsY, 0], rot: [0, 0.4, 0] },
      torso: { rot: [-0.05, 0.1, 0] },
      chest: { rot: [-0.1 + breath, 0.15, 0] },
      head: { rot: [-0.05, -0.35, 0] },
      // One arm raised high in warrior salute, other guarding chest
      leftUpperArm: { rot: [-2.6 + breath, 0.2, 0.3] },
      leftForearm: { rot: [-0.4, 0.3, 0] },
      rightUpperArm: { rot: [-0.9, -0.3, -0.4] },
      rightForearm: { rot: [-1.5, -0.4, 0.3] },
      // Balanced one-leg stance
      leftThigh: { rot: [-0.3, 0.2, 0.1] },
      leftShin: { rot: [0.4, 0, 0] },
      rightThigh: { rot: [0.2, -0.1, -0.1] },
      rightShin: { rot: [0.2, 0, 0] }
    };
  }
}
