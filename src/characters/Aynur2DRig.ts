import * as THREE from 'three';

const IMG_W = 600;
const IMG_H = 778;
const PLANE_H = 2.32;
const PLANE_W = PLANE_H * (IMG_W / IMG_H);

export type Point2D = [number, number];

export interface OcclusionCleanZone {
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
  sampleXStart: number;
  sampleXSpan: number;
  sampleYStart: number;
  sampleYSpan: number;
  cleanSkin: boolean;
  cleanDarkCuff?: boolean;
  cleanLightSleeve?: boolean;
}

export interface PartSpec {
  key: string;
  pivotPx: Point2D;
  polygon: Point2D[];
  zOffset: number;
  occlusionZones?: OcclusionCleanZone[];
}

export interface FighterMotionProfile {
  /** Idle breathing frequency & amplitude */
  idleFreq: number;
  idleTorsoAmp: number;
  idleArmAmp: number;
  /** Walk forward stride & posture */
  walkStrideAmp: number;
  walkKneeLift: number;
  walkTorsoLean: number;
  walkArmSwing: number;
  walkPelvisBounce: number;
  /** Guard-up Versus backpedal */
  backpedalCrouch: number;
  backpedalGuardLift: number;
  backpedalStrideAmp: number;
  /** Punch & kick reach/snap multipliers */
  punchExtensionMult: number;
  kickExtensionMult: number;
  heavyLeanMult: number;
  /** Jump tuck style */
  jumpKneeTuck: number;
}

export interface WeaponItemOffset {
  /** Local (x, y, z) offset from the hand grip anchor */
  offset: [number, number, number];
  /** Local Z rotation (radians) of the held item relative to the forearm/hand pose */
  rotZ: number;
}

export interface WeaponGripConfig {
  /** Pixel coordinates [px, py] (in 600x778 canvas space) of the lead hand grip center */
  gripPx: Point2D;
  /** Pixel coordinates [px, py] (in 600x778 canvas space) of the front-turn bridge lead hand grip center */
  frontTurnGripPx: Point2D;
  /** Per-item local position & orientation tuning at the fist */
  pipe: WeaponItemOffset;
  knife: WeaponItemOffset;
}

export interface FighterRigConfig {
  fighterId: string;
  frontTurnPath: string;
  parts: Record<string, PartSpec>;
  motion: FighterMotionProfile;
  weaponGrip: WeaponGripConfig;
}

/**
 * Per-fighter data-driven 2D articulated rig specifications (600x778 normalized canvas)
 * and character-tuned motion profiles for all 5 playable Street Legends fighters:
 * - Aynur ("Elegant Precision Striker")
 * - Tacir ("The Street Brawler" - disciplined tailored-black bare-knuckle boxer)
 * - Farhad ("Shadow Brawler" - heavy powerhouse striker with high tight peek-a-boo guard)
 * - Rufat ("Wild Companion" - agile urban martial artist with shoulder monkey & backpack)
 * - Sevil ("Boho Blossom" - fluid bohemian martial artist with flared bell sleeves & trousers)
 */
export const FIGHTER_RIG_CONFIGS: Record<string, FighterRigConfig> = {
  aynur: {
    fighterId: 'aynur',
    frontTurnPath: '/assets/characters/aynur/preview.webp',
    weaponGrip: {
      gripPx: [458, 244],
      frontTurnGripPx: [392, 268],
      pipe: { offset: [0.00, 0.24, -0.002], rotZ: -0.52 },
      knife: { offset: [0.16, 0.01, -0.002], rotZ: 0.14 }
    },
    motion: {
      idleFreq: 3.1,
      idleTorsoAmp: 0.014,
      idleArmAmp: 0.045,
      walkStrideAmp: 0.40,
      walkKneeLift: 0.60,
      walkTorsoLean: -0.082,
      walkArmSwing: 0.20,
      walkPelvisBounce: 0.044,
      backpedalCrouch: -0.042,
      backpedalGuardLift: 0.20,
      backpedalStrideAmp: 0.28,
      punchExtensionMult: 1.0,
      kickExtensionMult: 1.0,
      heavyLeanMult: 1.0,
      jumpKneeTuck: 1.0
    },
    parts: {
      torso: {
        key: 'torso',
        pivotPx: [276, 404],
        polygon: [
          [168, 72],
          [345, 72],
          [350, 232],
          [342, 268],
          [344, 336],
          [368, 398],
          [338, 424],
          [276, 418],
          [204, 412],
          [194, 362],
          [182, 304],
          [178, 250],
          [168, 235]
        ],
        zOffset: 0.007,
        occlusionZones: [
          {
            xMin: 206,
            xMax: 273,
            yMin: 302,
            yMax: 366,
            sampleXStart: 312,
            sampleXSpan: 24,
            sampleYStart: 266,
            sampleYSpan: 36,
            cleanSkin: true,
            cleanDarkCuff: true
          }
        ]
      },
      leadUpperArm: {
        key: 'leadUpperArm',
        pivotPx: [340, 268],
        polygon: [
          [328, 240],
          [372, 246],
          [414, 282],
          [416, 326],
          [388, 334],
          [350, 320],
          [330, 294]
        ],
        zOffset: 0.009
      },
      leadForearm: {
        key: 'leadForearm',
        pivotPx: [396, 308],
        polygon: [
          [376, 272],
          [442, 218],
          [486, 224],
          [486, 272],
          [444, 326],
          [392, 334],
          [374, 306]
        ],
        zOffset: 0.011
      },
      rearUpperArm: {
        key: 'rearUpperArm',
        pivotPx: [212, 266],
        polygon: [
          [168, 238],
          [224, 242],
          [220, 314],
          [194, 344],
          [156, 338],
          [140, 302]
        ],
        zOffset: 0.013
      },
      rearForearm: {
        key: 'rearForearm',
        pivotPx: [174, 324],
        polygon: [
          [154, 300],
          [224, 300],
          [274, 308],
          [274, 362],
          [216, 368],
          [156, 356]
        ],
        zOffset: 0.015
      },
      leadThigh: {
        key: 'leadThigh',
        pivotPx: [316, 412],
        polygon: [
          [270, 394],
          [366, 394],
          [382, 524],
          [314, 524]
        ],
        zOffset: 0.000
      },
      leadShin: {
        key: 'leadShin',
        pivotPx: [350, 514],
        polygon: [
          [314, 498],
          [384, 498],
          [448, 676],
          [330, 676]
        ],
        zOffset: 0.002
      },
      rearThigh: {
        key: 'rearThigh',
        pivotPx: [236, 412],
        polygon: [
          [184, 386],
          [236, 374],
          [280, 386],
          [246, 524],
          [158, 524]
        ],
        zOffset: -0.004
      },
      rearShin: {
        key: 'rearShin',
        pivotPx: [200, 514],
        polygon: [
          [150, 498],
          [238, 498],
          [204, 700],
          [114, 700]
        ],
        zOffset: -0.002
      }
    }
  },

  tacir: {
    fighterId: 'tacir',
    frontTurnPath: '/assets/characters/tacir/preview.webp',
    weaponGrip: {
      gripPx: [466, 282],
      frontTurnGripPx: [360, 268],
      pipe: { offset: [0.00, 0.24, -0.002], rotZ: -0.50 },
      knife: { offset: [0.16, 0.01, -0.002], rotZ: 0.12 }
    },
    motion: {
      // Disciplined street brawler: grounded stance, sharp boxing snap, sturdy upright guard
      idleFreq: 2.85,
      idleTorsoAmp: 0.013,
      idleArmAmp: 0.040,
      walkStrideAmp: 0.39,
      walkKneeLift: 0.58,
      walkTorsoLean: -0.075,
      walkArmSwing: 0.18,
      walkPelvisBounce: 0.040,
      backpedalCrouch: -0.046,
      backpedalGuardLift: 0.24,
      backpedalStrideAmp: 0.27,
      punchExtensionMult: 1.06,
      kickExtensionMult: 1.02,
      heavyLeanMult: 1.08,
      jumpKneeTuck: 0.96
    },
    parts: {
      torso: {
        key: 'torso',
        pivotPx: [262, 405],
        polygon: [
          [195, 72],
          [358, 72],
          [358, 252],
          [342, 275],
          [332, 345],
          [328, 415],
          [265, 424],
          [194, 415],
          [190, 360],
          [192, 292],
          [195, 250]
        ],
        zOffset: 0.007,
        occlusionZones: [
          {
            // Clean bare forearm & fist overlapping tailored black shirt on left torso
            xMin: 185,
            xMax: 274,
            yMin: 294,
            yMax: 364,
            sampleXStart: 280,
            sampleXSpan: 26,
            sampleYStart: 270,
            sampleYSpan: 30,
            cleanSkin: true
          }
        ]
      },
      leadUpperArm: {
        key: 'leadUpperArm',
        pivotPx: [334, 278],
        polygon: [
          [318, 254],
          [372, 260],
          [424, 304],
          [420, 364],
          [374, 366],
          [326, 336],
          [316, 298]
        ],
        zOffset: 0.009
      },
      leadForearm: {
        key: 'leadForearm',
        pivotPx: [396, 338],
        polygon: [
          [376, 300],
          [442, 248],
          [502, 250],
          [502, 314],
          [444, 364],
          [386, 366],
          [372, 334]
        ],
        zOffset: 0.011
      },
      rearUpperArm: {
        key: 'rearUpperArm',
        pivotPx: [204, 278],
        polygon: [
          [156, 248],
          [224, 252],
          [214, 326],
          [176, 382],
          [116, 376],
          [112, 312]
        ],
        zOffset: 0.013
      },
      rearForearm: {
        key: 'rearForearm',
        pivotPx: [152, 344],
        polygon: [
          [130, 304],
          [212, 294],
          [274, 296],
          [274, 362],
          [204, 368],
          [130, 366]
        ],
        zOffset: 0.015
      },
      leadThigh: {
        key: 'leadThigh',
        pivotPx: [302, 414],
        polygon: [
          [258, 396],
          [346, 396],
          [384, 526],
          [294, 526]
        ],
        zOffset: 0.000
      },
      leadShin: {
        key: 'leadShin',
        pivotPx: [348, 516],
        polygon: [
          [306, 498],
          [386, 498],
          [464, 678],
          [326, 678]
        ],
        zOffset: 0.002
      },
      rearThigh: {
        key: 'rearThigh',
        pivotPx: [224, 414],
        polygon: [
          [184, 390],
          [226, 378],
          [268, 392],
          [246, 526],
          [154, 526]
        ],
        zOffset: -0.004
      },
      rearShin: {
        key: 'rearShin',
        pivotPx: [194, 516],
        polygon: [
          [142, 498],
          [238, 498],
          [190, 700],
          [96, 700]
        ],
        zOffset: -0.002
      }
    }
  },

  farhad: {
    fighterId: 'farhad',
    frontTurnPath: '/assets/characters/farhad/preview.webp',
    weaponGrip: {
      gripPx: [424, 218],
      frontTurnGripPx: [348, 326],
      pipe: { offset: [0.00, 0.24, -0.002], rotZ: -0.46 },
      knife: { offset: [0.16, 0.01, -0.002], rotZ: 0.16 }
    },
    motion: {
      // Heavy Boxer ("Shadow Brawler"): compact peek-a-boo high guard, explosive heavy torque on crosses & kicks
      idleFreq: 2.75,
      idleTorsoAmp: 0.015,
      idleArmAmp: 0.050,
      walkStrideAmp: 0.38,
      walkKneeLift: 0.56,
      walkTorsoLean: -0.095,
      walkArmSwing: 0.16,
      walkPelvisBounce: 0.042,
      backpedalCrouch: -0.050,
      backpedalGuardLift: 0.25,
      backpedalStrideAmp: 0.26,
      punchExtensionMult: 1.10,
      kickExtensionMult: 1.04,
      heavyLeanMult: 1.14,
      jumpKneeTuck: 0.95
    },
    parts: {
      torso: {
        key: 'torso',
        pivotPx: [276, 398],
        polygon: [
          [228, 72],
          [362, 72],
          [362, 240],
          [346, 268],
          [344, 344],
          [354, 412],
          [280, 422],
          [204, 412],
          [204, 340],
          [198, 255]
        ],
        zOffset: 0.007,
        occlusionZones: [
          {
            // Clean high peek-a-boo rear fist overlapping upper black sweater chest (y=232..276)
            xMin: 274,
            xMax: 344,
            yMin: 232,
            yMax: 276,
            sampleXStart: 265,
            sampleXSpan: 45,
            sampleYStart: 315,
            sampleYSpan: 40,
            cleanSkin: true
          }
        ]
      },
      leadUpperArm: {
        key: 'leadUpperArm',
        pivotPx: [340, 266],
        polygon: [
          [326, 242],
          [382, 246],
          [446, 280],
          [446, 326],
          [386, 324],
          [334, 300]
        ],
        zOffset: 0.009
      },
      leadForearm: {
        key: 'leadForearm',
        pivotPx: [418, 296],
        polygon: [
          [384, 192],
          [454, 192],
          [462, 316],
          [396, 322],
          [384, 268]
        ],
        zOffset: 0.011
      },
      rearUpperArm: {
        key: 'rearUpperArm',
        pivotPx: [216, 264],
        polygon: [
          [178, 232],
          [244, 236],
          [252, 318],
          [194, 322],
          [178, 278]
        ],
        zOffset: 0.013
      },
      rearForearm: {
        key: 'rearForearm',
        pivotPx: [224, 300],
        polygon: [
          [196, 272],
          [286, 224],
          [344, 226],
          [346, 282],
          [264, 322],
          [198, 318]
        ],
        zOffset: 0.015
      },
      leadThigh: {
        key: 'leadThigh',
        pivotPx: [322, 412],
        polygon: [
          [276, 392],
          [372, 392],
          [402, 526],
          [312, 526]
        ],
        zOffset: 0.000
      },
      leadShin: {
        key: 'leadShin',
        pivotPx: [364, 514],
        polygon: [
          [326, 498],
          [406, 498],
          [470, 686],
          [342, 686]
        ],
        zOffset: 0.002
      },
      rearThigh: {
        key: 'rearThigh',
        pivotPx: [238, 412],
        polygon: [
          [192, 388],
          [238, 376],
          [284, 390],
          [268, 526],
          [170, 526]
        ],
        zOffset: -0.004
      },
      rearShin: {
        key: 'rearShin',
        pivotPx: [216, 514],
        polygon: [
          [160, 498],
          [258, 498],
          [214, 700],
          [128, 700]
        ],
        zOffset: -0.002
      }
    }
  },

  rufat: {
    fighterId: 'rufat',
    frontTurnPath: '/assets/characters/rufat/preview.webp',
    weaponGrip: {
      gripPx: [468, 266],
      frontTurnGripPx: [364, 344],
      pipe: { offset: [-0.01, 0.21, -0.002], rotZ: -0.52 },
      knife: { offset: [0.16, 0.01, -0.002], rotZ: 0.14 }
    },
    motion: {
      // Urban Martial Artist ("Wild Companion"): agile, springy footwork, high knee lift, snappy kicks
      idleFreq: 3.35,
      idleTorsoAmp: 0.016,
      idleArmAmp: 0.052,
      walkStrideAmp: 0.42,
      walkKneeLift: 0.65,
      walkTorsoLean: -0.088,
      walkArmSwing: 0.22,
      walkPelvisBounce: 0.048,
      backpedalCrouch: -0.038,
      backpedalGuardLift: 0.22,
      backpedalStrideAmp: 0.30,
      punchExtensionMult: 1.04,
      kickExtensionMult: 1.08,
      heavyLeanMult: 1.05,
      jumpKneeTuck: 1.08
    },
    parts: {
      torso: {
        key: 'torso',
        pivotPx: [274, 402],
        // Includes head, orange shoulder monkey companion, off-white sweater torso, and black backpack on left back
        polygon: [
          [140, 72],
          [360, 72],
          [360, 244],
          [348, 268],
          [346, 344],
          [356, 412],
          [278, 422],
          [200, 412],
          [194, 392],
          [138, 384],
          [138, 224]
        ],
        zOffset: 0.007,
        occlusionZones: [
          {
            // Clean rear fist skin overlapping off-white sweater chest (x=258..318, y=262..314)
            xMin: 258,
            xMax: 318,
            yMin: 262,
            yMax: 314,
            sampleXStart: 256,
            sampleXSpan: 48,
            sampleYStart: 332,
            sampleYSpan: 36,
            cleanSkin: true
          }
        ]
      },
      leadUpperArm: {
        key: 'leadUpperArm',
        pivotPx: [346, 268],
        polygon: [
          [332, 242],
          [386, 250],
          [432, 294],
          [430, 344],
          [378, 344],
          [336, 306]
        ],
        zOffset: 0.009
      },
      leadForearm: {
        key: 'leadForearm',
        pivotPx: [404, 318],
        polygon: [
          [382, 286],
          [444, 224],
          [506, 226],
          [506, 288],
          [446, 342],
          [386, 342]
        ],
        zOffset: 0.011
      },
      rearUpperArm: {
        key: 'rearUpperArm',
        pivotPx: [212, 268],
        polygon: [
          [166, 234],
          [236, 238],
          [232, 326],
          [172, 336],
          [156, 290]
        ],
        zOffset: 0.013
      },
      rearForearm: {
        key: 'rearForearm',
        pivotPx: [192, 312],
        polygon: [
          [166, 282],
          [260, 260],
          [318, 262],
          [318, 316],
          [238, 336],
          [168, 332]
        ],
        zOffset: 0.015
      },
      leadThigh: {
        key: 'leadThigh',
        pivotPx: [324, 412],
        polygon: [
          [276, 392],
          [378, 392],
          [414, 526],
          [318, 526]
        ],
        zOffset: 0.000
      },
      leadShin: {
        key: 'leadShin',
        pivotPx: [374, 514],
        polygon: [
          [332, 498],
          [418, 498],
          [486, 686],
          [352, 686]
        ],
        zOffset: 0.002
      },
      rearThigh: {
        key: 'rearThigh',
        pivotPx: [234, 412],
        polygon: [
          [188, 388],
          [234, 376],
          [282, 390],
          [258, 526],
          [154, 526]
        ],
        zOffset: -0.004
      },
      rearShin: {
        key: 'rearShin',
        pivotPx: [204, 514],
        polygon: [
          [144, 498],
          [248, 498],
          [188, 700],
          [94, 700]
        ],
        zOffset: -0.002
      }
    }
  },

  sevil: {
    fighterId: 'sevil',
    frontTurnPath: '/assets/characters/sevil/preview.webp',
    weaponGrip: {
      gripPx: [480, 236],
      frontTurnGripPx: [392, 206],
      pipe: { offset: [-0.01, 0.21, -0.002], rotZ: -0.50 },
      knife: { offset: [0.16, 0.01, -0.002], rotZ: 0.14 }
    },
    motion: {
      // Floral Boho Striker ("Boho Blossom"): fluid, expressive martial-arts cadence, high sweeping kicks
      idleFreq: 3.2,
      idleTorsoAmp: 0.015,
      idleArmAmp: 0.048,
      walkStrideAmp: 0.41,
      walkKneeLift: 0.62,
      walkTorsoLean: -0.080,
      walkArmSwing: 0.21,
      walkPelvisBounce: 0.045,
      backpedalCrouch: -0.040,
      backpedalGuardLift: 0.21,
      backpedalStrideAmp: 0.29,
      punchExtensionMult: 1.03,
      kickExtensionMult: 1.07,
      heavyLeanMult: 1.04,
      jumpKneeTuck: 1.04
    },
    parts: {
      torso: {
        key: 'torso',
        pivotPx: [288, 398],
        polygon: [
          [198, 72],
          [366, 72],
          [366, 232],
          [352, 266],
          [348, 342],
          [392, 414],
          [294, 444],
          [194, 414],
          [224, 342],
          [224, 272],
          [204, 232]
        ],
        zOffset: 0.007,
        occlusionZones: [
          {
            // Clean gloved rear fist edge overlapping left tunic waist (x=216..244, y=292..342)
            xMin: 216,
            xMax: 244,
            yMin: 292,
            yMax: 342,
            sampleXStart: 256,
            sampleXSpan: 28,
            sampleYStart: 284,
            sampleYSpan: 36,
            cleanSkin: true,
            cleanDarkCuff: true
          }
        ]
      },
      leadUpperArm: {
        key: 'leadUpperArm',
        pivotPx: [348, 258],
        polygon: [
          [332, 228],
          [396, 238],
          [442, 276],
          [436, 318],
          [382, 316],
          [336, 286]
        ],
        zOffset: 0.009
      },
      leadForearm: {
        key: 'leadForearm',
        pivotPx: [414, 290],
        polygon: [
          [392, 258],
          [464, 194],
          [516, 198],
          [516, 254],
          [454, 314],
          [394, 314]
        ],
        zOffset: 0.011
      },
      rearUpperArm: {
        key: 'rearUpperArm',
        pivotPx: [222, 258],
        polygon: [
          [172, 232],
          [238, 234],
          [224, 312],
          [166, 342],
          [138, 312]
        ],
        zOffset: 0.013
      },
      rearForearm: {
        key: 'rearForearm',
        pivotPx: [176, 316],
        polygon: [
          [140, 284],
          [208, 282],
          [244, 292],
          [244, 342],
          [194, 346],
          [142, 338]
        ],
        zOffset: 0.015
      },
      leadThigh: {
        key: 'leadThigh',
        pivotPx: [336, 416],
        polygon: [
          [292, 396],
          [394, 396],
          [414, 526],
          [334, 526]
        ],
        zOffset: 0.000
      },
      leadShin: {
        key: 'leadShin',
        pivotPx: [378, 514],
        polygon: [
          [336, 498],
          [418, 498],
          [476, 686],
          [332, 686]
        ],
        zOffset: 0.002
      },
      rearThigh: {
        key: 'rearThigh',
        pivotPx: [236, 416],
        polygon: [
          [192, 392],
          [238, 380],
          [284, 394],
          [244, 526],
          [150, 526]
        ],
        zOffset: -0.004
      },
      rearShin: {
        key: 'rearShin',
        pivotPx: [196, 514],
        polygon: [
          [144, 498],
          [238, 498],
          [196, 700],
          [84, 700]
        ],
        zOffset: -0.002
      }
    }
  }
};

interface CachedPartTexture {
  texture: THREE.CanvasTexture;
  worldW: number;
  worldH: number;
  offsetX: number;
  offsetY: number;
}

export class Aynur2DRig {
  private static cachedParts: Map<string, Record<string, CachedPartTexture>> = new Map();
  private static pendingBuilds: Map<string, Promise<Record<string, CachedPartTexture> | null>> = new Map();
  private static cachedFrontTurnTex: Map<string, THREE.CanvasTexture> = new Map();
  private static pendingFrontTurn: Map<string, Promise<THREE.CanvasTexture | null>> = new Map();

  public static getRigConfig(fighterId: string = 'aynur'): FighterRigConfig {
    const id = fighterId.toLowerCase();
    if (id.includes('tacir') || id.includes('alex') || id.includes('01')) return FIGHTER_RIG_CONFIGS.tacir;
    if (id.includes('farhad') || id.includes('max') || id.includes('02')) return FIGHTER_RIG_CONFIGS.farhad;
    if (id.includes('rufat') || id.includes('ryan') || id.includes('03')) return FIGHTER_RIG_CONFIGS.rufat;
    if (id.includes('sevil') || id.includes('maya') || id.includes('05')) return FIGHTER_RIG_CONFIGS.sevil;
    return FIGHTER_RIG_CONFIGS.aynur;
  }

  /**
   * Converts image pixel coordinates (origin top-left, 600x778) to avatar_group local 3D coordinates.
   */
  public static pxToWorld(px: number, py: number): [number, number] {
    const x = (px / IMG_W - 0.5) * PLANE_W;
    const y = (1 - py / IMG_H) * PLANE_H - 0.25;
    return [x, y];
  }

  /**
   * Attaches the fighter's data-driven 2D articulated limb rig and authored front-turn bridge mesh inside aynur_avatar_group.
   */
  public static attach(avatarGroup: THREE.Group, texturePath: string, fighterId: string = 'aynur'): THREE.Group {
    const rigCfg = this.getRigConfig(fighterId);
    const specs = rigCfg.parts;

    const rigGroup = new THREE.Group();
    rigGroup.name = 'aynur_rig_group';
    rigGroup.visible = false;
    rigGroup.userData.rigReady = false;
    rigGroup.userData.fighterId = rigCfg.fighterId;
    rigGroup.userData.motionProfile = rigCfg.motion;

    const torsoPivot = this.pxToWorld(...specs.torso.pivotPx);
    const leadShoulder = this.pxToWorld(...specs.leadUpperArm.pivotPx);
    const leadElbow = this.pxToWorld(...specs.leadForearm.pivotPx);
    const rearShoulder = this.pxToWorld(...specs.rearUpperArm.pivotPx);
    const rearElbow = this.pxToWorld(...specs.rearForearm.pivotPx);
    const leadHip = this.pxToWorld(...specs.leadThigh.pivotPx);
    const leadKnee = this.pxToWorld(...specs.leadShin.pivotPx);
    const rearHip = this.pxToWorld(...specs.rearThigh.pivotPx);
    const rearKnee = this.pxToWorld(...specs.rearShin.pivotPx);

    const torsoGroup = new THREE.Group();
    torsoGroup.name = 'aynur_torso_group';
    torsoGroup.position.set(torsoPivot[0], torsoPivot[1], 0);
    rigGroup.add(torsoGroup);

    const leadUpperArm = new THREE.Group();
    leadUpperArm.name = 'aynur_lead_upper_arm';
    leadUpperArm.position.set(leadShoulder[0] - torsoPivot[0], leadShoulder[1] - torsoPivot[1], 0);
    torsoGroup.add(leadUpperArm);

    const leadForearm = new THREE.Group();
    leadForearm.name = 'aynur_lead_forearm';
    leadForearm.position.set(leadElbow[0] - leadShoulder[0], leadElbow[1] - leadShoulder[1], 0);
    leadUpperArm.add(leadForearm);

    const leadGripWorld = this.pxToWorld(...rigCfg.weaponGrip.gripPx);
    const weaponGripAnchor = new THREE.Group();
    weaponGripAnchor.name = 'aynur_weapon_grip';
    weaponGripAnchor.position.set(
      leadGripWorld[0] - leadElbow[0],
      leadGripWorld[1] - leadElbow[1],
      specs.leadForearm.zOffset - 0.001
    );
    weaponGripAnchor.userData.weaponGripConfig = rigCfg.weaponGrip;
    leadForearm.add(weaponGripAnchor);

    const rearUpperArm = new THREE.Group();
    rearUpperArm.name = 'aynur_rear_upper_arm';
    rearUpperArm.position.set(rearShoulder[0] - torsoPivot[0], rearShoulder[1] - torsoPivot[1], 0);
    torsoGroup.add(rearUpperArm);

    const rearForearm = new THREE.Group();
    rearForearm.name = 'aynur_rear_forearm';
    rearForearm.position.set(rearElbow[0] - rearShoulder[0], rearElbow[1] - rearShoulder[1], 0);
    rearUpperArm.add(rearForearm);

    const leadThigh = new THREE.Group();
    leadThigh.name = 'aynur_lead_thigh';
    leadThigh.position.set(leadHip[0], leadHip[1], 0);
    rigGroup.add(leadThigh);

    const leadShin = new THREE.Group();
    leadShin.name = 'aynur_lead_shin';
    leadShin.position.set(leadKnee[0] - leadHip[0], leadKnee[1] - leadHip[1], 0);
    leadThigh.add(leadShin);

    const rearThigh = new THREE.Group();
    rearThigh.name = 'aynur_rear_thigh';
    rearThigh.position.set(rearHip[0], rearHip[1], 0);
    rigGroup.add(rearThigh);

    const rearShin = new THREE.Group();
    rearShin.name = 'aynur_rear_shin';
    rearShin.position.set(rearKnee[0] - rearHip[0], rearKnee[1] - rearHip[1], 0);
    rearThigh.add(rearShin);

    // Ground contact shadow (stays anchored on the floor during strides & jumps)
    const shadowGeo = new THREE.CircleGeometry(0.58, 20);
    shadowGeo.scale(1.0, 0.34, 1.0);
    const shadowMat = new THREE.MeshBasicMaterial({
      color: 0x05070d,
      transparent: true,
      opacity: 0.42,
      depthWrite: false
    });
    const groundShadow = new THREE.Mesh(shadowGeo, shadowMat);
    groundShadow.name = 'aynur_ground_shadow';
    groundShadow.rotation.x = -Math.PI * 0.5;
    groundShadow.position.set(0, 0.015, 0);
    rigGroup.add(groundShadow);

    // Store base positions for clean reset & offsets during animation
    rigGroup.userData.basePositions = {
      torsoGroup: torsoGroup.position.clone(),
      leadUpperArm: leadUpperArm.position.clone(),
      rearUpperArm: rearUpperArm.position.clone(),
      leadThigh: leadThigh.position.clone(),
      rearThigh: rearThigh.position.clone()
    };

    avatarGroup.add(rigGroup);

    // Authored front-facing bridge mesh for smooth left/right turns (no edge-on flat flip)
    const turnGeo = new THREE.PlaneGeometry(PLANE_W, PLANE_H);
    turnGeo.translate(0, PLANE_H * 0.5 - 0.25, 0.015);
    const turnMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      alphaTest: 0.02,
      side: THREE.DoubleSide,
      toneMapped: false
    });
    const turnFrontMesh = new THREE.Mesh(turnGeo, turnMat);
    turnFrontMesh.name = 'aynur_turn_front_mesh';
    turnFrontMesh.visible = false;
    turnFrontMesh.userData.frontReady = false;
    avatarGroup.add(turnFrontMesh);

    // Fallback grip anchor on avatarPlane (used only during non-rigged hurt/ko/victory or turn_front_bridge)
    const fallbackGrip = new THREE.Group();
    fallbackGrip.name = 'aynur_fallback_weapon_grip';
    fallbackGrip.position.set(leadGripWorld[0], leadGripWorld[1], 0.008);
    fallbackGrip.userData.weaponGripConfig = rigCfg.weaponGrip;
    avatarGroup.add(fallbackGrip);

    if (typeof document !== 'undefined' && typeof document.createElementNS === 'function') {
      const partGroups: Record<string, THREE.Group> = {
        torso: torsoGroup,
        leadUpperArm,
        leadForearm,
        rearUpperArm,
        rearForearm,
        leadThigh,
        leadShin,
        rearThigh,
        rearShin
      };

      this.getOrBuildParts(texturePath, rigCfg).then((parts) => {
        if (!parts) return;
        for (const [key, group] of Object.entries(partGroups)) {
          const part = parts[key];
          if (!part) continue;
          const geo = new THREE.PlaneGeometry(part.worldW, part.worldH);
          geo.translate(part.offsetX, part.offsetY, specs[key].zOffset);
          const mat = new THREE.MeshBasicMaterial({
            map: part.texture,
            color: 0xffffff,
            transparent: true,
            alphaTest: 0.02,
            side: THREE.DoubleSide,
            toneMapped: false
          });
          const mesh = new THREE.Mesh(geo, mat);
          mesh.name = `aynur_part_${key}`;
          group.add(mesh);
        }
        rigGroup.userData.rigReady = true;
      });

      this.getOrBuildFrontTurnTexture(rigCfg.frontTurnPath).then((frontTex) => {
        if (!frontTex) return;
        turnMat.map = frontTex;
        turnMat.needsUpdate = true;
        turnFrontMesh.userData.frontReady = true;
      });
    }

    return rigGroup;
  }

  private static getOrBuildFrontTurnTexture(frontPath: string): Promise<THREE.CanvasTexture | null> {
    const cached = this.cachedFrontTurnTex.get(frontPath);
    if (cached) return Promise.resolve(cached);
    const pending = this.pendingFrontTurn.get(frontPath);
    if (pending) return pending;

    const promise = new Promise<THREE.CanvasTexture | null>((resolve) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        try {
          const w = img.naturalWidth || IMG_W;
          const h = img.naturalHeight || IMG_H;
          const c = document.createElement('canvas');
          c.width = w;
          c.height = h;
          const ctx = c.getContext('2d')!;
          ctx.drawImage(img, 0, 0, w, h);

          // Strip soft baked ground shadow beneath shoes so turn bridge matches floor contact cleanly
          const imgData = ctx.getImageData(0, 0, w, h);
          const data = imgData.data;
          const shadowStartY = Math.round(h * 0.82);
          for (let y = shadowStartY; y < h; y++) {
            for (let x = 0; x < w; x++) {
              const idx = (y * w + x) * 4;
              if (data[idx + 3] > 0 && data[idx + 3] < 185) {
                data[idx + 3] = 0;
              }
            }
          }
          ctx.putImageData(imgData, 0, 0);

          const tex = new THREE.CanvasTexture(c);
          tex.colorSpace = THREE.SRGBColorSpace;
          tex.minFilter = THREE.LinearFilter;
          tex.magFilter = THREE.LinearFilter;
          tex.generateMipmaps = false;
          tex.needsUpdate = true;
          this.cachedFrontTurnTex.set(frontPath, tex);
          resolve(tex);
        } catch {
          resolve(null);
        } finally {
          this.pendingFrontTurn.delete(frontPath);
        }
      };
      img.onerror = () => {
        this.pendingFrontTurn.delete(frontPath);
        resolve(null);
      };
      img.src = frontPath;
    });

    this.pendingFrontTurn.set(frontPath, promise);
    return promise;
  }

  private static getOrBuildParts(
    texturePath: string,
    rigCfg: FighterRigConfig
  ): Promise<Record<string, CachedPartTexture> | null> {
    const cacheKey = `${rigCfg.fighterId}:${texturePath}`;
    const cached = this.cachedParts.get(cacheKey);
    if (cached) {
      return Promise.resolve(cached);
    }

    const pending = this.pendingBuilds.get(cacheKey);
    if (pending) {
      return pending;
    }

    const promise = new Promise<Record<string, CachedPartTexture> | null>((resolve) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        try {
          const parts = this.sliceImageIntoParts(img, rigCfg);
          this.cachedParts.set(cacheKey, parts);
          resolve(parts);
        } catch (err) {
          console.warn(`[Aynur2DRig] Failed to slice avatar artwork for ${rigCfg.fighterId}:`, err);
          resolve(null);
        } finally {
          this.pendingBuilds.delete(cacheKey);
        }
      };
      img.onerror = () => {
        this.pendingBuilds.delete(cacheKey);
        resolve(null);
      };
      img.src = texturePath;
    });

    this.pendingBuilds.set(cacheKey, promise);
    return promise;
  }

  private static sliceImageIntoParts(
    img: HTMLImageElement,
    rigCfg: FighterRigConfig
  ): Record<string, CachedPartTexture> {
    const srcW = img.naturalWidth || IMG_W;
    const srcH = img.naturalHeight || IMG_H;

    const srcCanvas = document.createElement('canvas');
    srcCanvas.width = srcW;
    srcCanvas.height = srcH;
    const srcCtx = srcCanvas.getContext('2d')!;
    srcCtx.drawImage(img, 0, 0, srcW, srcH);

    const sx = srcW / IMG_W;
    const sy = srcH / IMG_H;
    const result: Record<string, CachedPartTexture> = {};

    for (const [key, spec] of Object.entries(rigCfg.parts)) {
      let minX = srcW;
      let minY = srcH;
      let maxX = 0;
      let maxY = 0;

      for (const [px, py] of spec.polygon) {
        minX = Math.min(minX, Math.floor(px * sx));
        minY = Math.min(minY, Math.floor(py * sy));
        maxX = Math.max(maxX, Math.ceil(px * sx));
        maxY = Math.max(maxY, Math.ceil(py * sy));
      }

      const pad = 4;
      minX = Math.max(0, minX - pad);
      minY = Math.max(0, minY - pad);
      maxX = Math.min(srcW, maxX + pad);
      maxY = Math.min(srcH, maxY + pad);

      const cropW = Math.max(2, maxX - minX);
      const cropH = Math.max(2, maxY - minY);

      const partCanvas = document.createElement('canvas');
      partCanvas.width = cropW;
      partCanvas.height = cropH;
      const ctx = partCanvas.getContext('2d')!;

      ctx.save();
      ctx.beginPath();
      spec.polygon.forEach(([px, py], idx) => {
        const cx = px * sx - minX;
        const cy = py * sy - minY;
        if (idx === 0) ctx.moveTo(cx, cy);
        else ctx.lineTo(cx, cy);
      });
      ctx.closePath();
      ctx.clip();
      ctx.drawImage(srcCanvas, minX, minY, cropW, cropH, 0, 0, cropW, cropH);
      ctx.restore();

      if (spec.occlusionZones && spec.occlusionZones.length > 0) {
        const srcData = srcCtx.getImageData(0, 0, srcW, srcH).data;
        const imgData = ctx.getImageData(0, 0, cropW, cropH);
        const data = imgData.data;

        for (const zone of spec.occlusionZones) {
          for (let y = 0; y < cropH; y++) {
            const origY = (minY + y) / sy;
            if (origY < zone.yMin || origY > zone.yMax) continue;
            for (let x = 0; x < cropW; x++) {
              const origX = (minX + x) / sx;
              if (origX < zone.xMin || origX > zone.xMax) continue;
              const idx = (y * cropW + x) * 4;
              const a = data[idx + 3];
              if (a <= 20) continue;
              const r = data[idx];
              const g = data[idx + 1];
              const b = data[idx + 2];

              const isFistSkin =
                zone.cleanSkin && r > 150 && g > 92 && r - b > 26 && r - g < 92;
              const isDarkCuff =
                !!zone.cleanDarkCuff && r < 95 && g < 85 && b < 85;
              const isLightSleeve =
                !!zone.cleanLightSleeve && r > 180 && g > 180 && b > 180;

              if (isFistSkin || isDarkCuff || isLightSleeve) {
                const sampleX = Math.min(
                  srcW - 1,
                  Math.max(
                    0,
                    Math.round(
                      (zone.sampleXStart + ((origX - zone.xMin + 240) % zone.sampleXSpan)) * sx
                    )
                  )
                );
                const sampleY = Math.min(
                  srcH - 1,
                  Math.max(
                    0,
                    Math.round(
                      (zone.sampleYStart + ((origY - zone.yMin + 320) % zone.sampleYSpan)) * sy
                    )
                  )
                );
                const sIdx = (sampleY * srcW + sampleX) * 4;
                if (srcData[sIdx + 3] > 200) {
                  data[idx] = srcData[sIdx];
                  data[idx + 1] = srcData[sIdx + 1];
                  data[idx + 2] = srcData[sIdx + 2];
                }
              }
            }
          }
        }
        ctx.putImageData(imgData, 0, 0);
      }

      const tex = new THREE.CanvasTexture(partCanvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.generateMipmaps = false;
      tex.needsUpdate = true;

      const centerPxX = (minX + cropW * 0.5) / sx;
      const centerPxY = (minY + cropH * 0.5) / sy;
      const [centerWX, centerWY] = this.pxToWorld(centerPxX, centerPxY);
      const [pivotWX, pivotWY] = this.pxToWorld(spec.pivotPx[0], spec.pivotPx[1]);

      result[key] = {
        texture: tex,
        worldW: (cropW / sx / IMG_W) * PLANE_W,
        worldH: (cropH / sy / IMG_H) * PLANE_H,
        offsetX: centerWX - pivotWX,
        offsetY: centerWY - pivotWY
      };
    }

    return result;
  }
}
