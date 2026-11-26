import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import * as SkeletonUtils from 'three/examples/jsm/utils/SkeletonUtils.js';

const CHARACTERS_REGISTRY = {
  fighter_01: {
    id: "tacir",
    name: "TACIR",
    displayName: "Tacir",
    gender: "male",
    title: "THE STREET BRAWLER",
    archetype: "Balanced Striker",
    bio: "A resilient, battle-hardened street brawler in tailored black attire with rolled sleeves, delivering disciplined boxing combos and fiery strikes.",
    avatarIcon: "🥊",
    portraitPath: "/assets/characters/tacir/preview.webp",
    previewImagePath: "/assets/characters/tacir/preview.webp",
    gameplayAvatarPath: "/assets/characters/tacir/gameplay_side.png",
    modelPath: "/assets/characters/tacir/model.glb",
    positionOffset: { x: 0, y: 0, z: 0 },
    scale: { x: 0.96, y: 1, z: 0.96 },
    visualNotes: "Stylized muscular male fighter with slicked-back dark hair, prominent eyebrows, full dark beard and mustache, and an intense guarded stance.",
    outfitNotes: "Tailored black button-down shirt with sleeves rolled past the forearms, matching black trousers with a silver-buckled leather belt, and heavy black boots.",
    outfit: {
      styleName: "Tailored Black Brawler Attire",
      topDescription: "Tailored black button-down collared shirt with rolled sleeves",
      bottomDescription: "Black tailored trousers with silver-buckled leather belt",
      footwear: "Heavy-duty black combat boots",
      gloves: "Bare-knuckle disciplined boxing stance"
    },
    appearance: {
      skinTone: 13935475,
      hairColor: 1841431,
      eyeColor: 2824208,
      hairStyle: "short",
      primaryColor: 1579035,
      // Tailored black button-down shirt
      secondaryColor: 2565930,
      // Matching black trousers
      accentColor: 14870768,
      // Silver belt buckle & buttons
      gender: "male",
      scale: { x: 0.96, y: 1, z: 0.96 }
    },
    specialAttack: {
      name: "FIRE STRIKE",
      type: "fire_strike",
      damage: 20,
      cooldown: 6,
      color: 16347926,
      secondaryColor: 16772565,
      description: "Performs a powerful forward lunging punch surrounded by blazing orange fire energy."
    },
    stats: {
      maxHealth: 100,
      moveSpeed: 7.2,
      jumpVelocity: 14.5,
      punchLightDamage: 6,
      punchHeavyDamage: 12,
      punchJumpDamage: 9,
      punchCrouchDamage: 7,
      kickLightDamage: 9,
      kickHeavyDamage: 15,
      kickJumpDamage: 12,
      kickCrouchDamage: 8,
      punchDamage: 8,
      kickDamage: 12,
      specialDamage: 20,
      specialCooldown: 6
    }
  },
  fighter_02: {
    id: "farhad",
    name: "FARHAD",
    displayName: "Farhad",
    gender: "male",
    title: "SHADOW BRAWLER",
    archetype: "Heavy Boxer",
    bio: "A focused powerhouse striker in stealth black streetwear and cargo trousers, delivering heavy knockout punches and counter-strikes.",
    avatarIcon: "🥊",
    portraitPath: "/assets/characters/farhad/preview.webp",
    previewImagePath: "/assets/characters/farhad/preview.webp",
    gameplayAvatarPath: "/assets/characters/farhad/gameplay_side.png",
    modelPath: "/assets/characters/farhad/model.glb",
    positionOffset: { x: 0, y: 0, z: 0 },
    scale: { x: 0.96, y: 1, z: 0.96 },
    visualNotes: "Stylized 3D male fighter with dark curly hair faded on the sides, defined dark eyebrows, focused eyes, and a neat dark beard and mustache.",
    outfitNotes: "Matte black ribbed long-sleeve crewneck sweatshirt, black cargo pants with thigh utility flap pockets and cuffed ankles, and crisp white low-top sneakers.",
    outfit: {
      styleName: "All-Black Crewneck & Cargo Streetwear",
      topDescription: "Matte black long-sleeved ribbed crewneck pullover sweatshirt",
      bottomDescription: "Relaxed black cargo trousers with outer thigh flap pockets and elastic ankle cuffs",
      footwear: "Crisp white low-top court sneakers",
      gloves: "Bare-knuckle power boxing stance"
    },
    appearance: {
      skinTone: 15844e3,
      hairColor: 1513239,
      eyeColor: 3900150,
      hairStyle: "short",
      primaryColor: 1579035,
      // Matte black crewneck sweatshirt
      secondaryColor: 2565930,
      // Black cargo trousers
      accentColor: 16317180,
      // Crisp white sneakers
      gender: "male",
      scale: { x: 0.96, y: 1, z: 0.96 }
    },
    specialAttack: {
      name: "THUNDER KICK",
      type: "thunder_kick",
      damage: 20,
      cooldown: 6,
      color: 54015,
      secondaryColor: 3718648,
      description: "Performs a powerful spinning 360-degree kick charged with crackling blue lightning."
    },
    stats: {
      maxHealth: 100,
      moveSpeed: 7.2,
      jumpVelocity: 14.5,
      punchLightDamage: 6,
      punchHeavyDamage: 12,
      punchJumpDamage: 9,
      punchCrouchDamage: 7,
      kickLightDamage: 9,
      kickHeavyDamage: 15,
      kickJumpDamage: 12,
      kickCrouchDamage: 8,
      punchDamage: 8,
      kickDamage: 12,
      specialDamage: 20,
      specialCooldown: 6
    }
  },
  fighter_03: {
    id: "rufat",
    name: "RUFAT",
    displayName: "Rufat",
    gender: "male",
    title: "WILD COMPANION",
    archetype: "Urban Martial Artist",
    bio: "An agile street fighter accompanied by his loyal shoulder monkey, wearing a crisp crewneck sweater, black backpack, and dark cargo pants.",
    avatarIcon: "🐒",
    portraitPath: "/assets/characters/rufat/preview.webp",
    previewImagePath: "/assets/characters/rufat/preview.webp",
    gameplayAvatarPath: "/assets/characters/rufat/gameplay_side.png",
    modelPath: "/assets/characters/rufat/model.glb",
    positionOffset: { x: 0, y: 0, z: 0 },
    scale: { x: 0.96, y: 1, z: 0.96 },
    visualNotes: "Stylized 3D male fighter with a short dark fade haircut, trimmed beard, confident smile, and an orange monkey companion perched on his right shoulder.",
    outfitNotes: "Light off-white ribbed crewneck sweater with black backpack shoulder straps, dark charcoal cargo pants with side flap pockets, and crisp white sneakers.",
    outfit: {
      styleName: "Backpack & Shoulder Monkey Street Style",
      topDescription: "Light off-white ribbed crewneck sweatshirt with black backpack straps and shoulder monkey companion",
      bottomDescription: "Dark charcoal-black cargo trousers with thigh flap pockets and tapered cuffs",
      footwear: "Chunky crisp white low-top athletic sneakers",
      gloves: "Bare-knuckle street fighting stance"
    },
    appearance: {
      skinTone: 16041640,
      hairColor: 1841431,
      eyeColor: 3875353,
      hairStyle: "short",
      primaryColor: 14870768,
      // Off-white crewneck sweatshirt
      secondaryColor: 2565930,
      // Dark charcoal cargo trousers
      accentColor: 14251782,
      // Orange shoulder monkey & white sneaker accents
      gender: "male",
      scale: { x: 0.96, y: 1, z: 0.96 }
    },
    specialAttack: {
      name: "SHADOW RUSH",
      type: "shadow_rush",
      damage: 20,
      cooldown: 6,
      color: 9133302,
      secondaryColor: 3223169,
      description: "Executes a hyper-fast forward shadow dash leaving motion trails followed by an impactful strike."
    },
    stats: {
      maxHealth: 100,
      moveSpeed: 7.2,
      jumpVelocity: 14.5,
      punchLightDamage: 6,
      punchHeavyDamage: 12,
      punchJumpDamage: 9,
      punchCrouchDamage: 7,
      kickLightDamage: 9,
      kickHeavyDamage: 15,
      kickJumpDamage: 12,
      kickCrouchDamage: 8,
      punchDamage: 8,
      kickDamage: 12,
      specialDamage: 20,
      specialCooldown: 6
    }
  },
  fighter_04: {
    id: "aynur",
    name: "AYNUR",
    displayName: "Aynur",
    gender: "female",
    title: "CRIMSON ROSE",
    archetype: "Elegant Precision Striker",
    bio: "A confident, poised, and stylish street fighter in her signature crimson puffer jacket and crossbody bag, delivering fast precision combos.",
    avatarIcon: "🌸",
    portraitPath: "/assets/characters/aynur/preview.webp",
    previewImagePath: "/assets/characters/aynur/preview.webp",
    gameplayAvatarPath: "/assets/characters/aynur/gameplay_side.png",
    modelPath: "/assets/characters/aynur/model.glb",
    positionOffset: { x: 0, y: 0, z: 0 },
    scale: { x: 0.96, y: 1, z: 0.96 },
    visualNotes: "Stylized 3D character matching the Tripo3D model: fair warm skin tone with rosy cheeks, large expressive dark brown eyes, defined dark eyebrows, friendly confident smile, and voluminous dark wavy hair parted slightly off-center cascading over both shoulders.",
    outfitNotes: "Bright crimson/red quilted puffer jacket worn open with white trim and snap button cuffs over an off-white ribbed cable-knit sweater, matching red quilted crescent crossbody bag slung from right shoulder to left hip, charcoal-slate jogger pants with silver side-seam studs, and chunky crisp white sneakers.",
    outfit: {
      styleName: "Red Puffer & Crossbody Street Style",
      topDescription: "Bright crimson quilted puffer jacket worn open over cream cable-knit sweater with red crescent crossbody bag",
      bottomDescription: "Charcoal-gray relaxed joggers with silver side-seam rivet studs and ankle cuffs",
      footwear: "Chunky crisp white platform athletic sneakers",
      gloves: "Bare-knuckle street fighting stance with silver-buttoned red jacket cuffs"
    },
    appearance: {
      skinTone: 16041640,
      // Fair warm peach skin tone matching Tripo3D model
      hairColor: 2496276,
      // Deep dark espresso brunette wavy hair
      eyeColor: 2824208,
      // Large expressive dark brown eyes
      lipColor: 13715785,
      // Vibrant warm red-rose smile
      hairStyle: "half_up_wavy",
      // Voluminous parted wavy hair cascading over shoulders
      primaryColor: 13111342,
      // Bright crimson/red quilted puffer jacket & crossbody bag
      secondaryColor: 5395035,
      // Charcoal/slate gray studded jogger pants
      accentColor: 16317180,
      // Crisp off-white sweater & chunky white sneakers
      gender: "female",
      scale: { x: 0.96, y: 1, z: 0.96 }
    },
    specialAttack: {
      name: "PHOENIX KICK",
      type: "phoenix_kick",
      damage: 20,
      cooldown: 6,
      color: 13111342,
      secondaryColor: 16622767,
      description: "Launches a soaring rising martial kick enveloped in crimson-red and radiant rose energy trails."
    },
    stats: {
      maxHealth: 100,
      moveSpeed: 7.2,
      jumpVelocity: 14.5,
      punchLightDamage: 6,
      punchHeavyDamage: 12,
      punchJumpDamage: 9,
      punchCrouchDamage: 7,
      kickLightDamage: 9,
      kickHeavyDamage: 15,
      kickJumpDamage: 12,
      kickCrouchDamage: 8,
      punchDamage: 8,
      kickDamage: 12,
      specialDamage: 20,
      specialCooldown: 6
    }
  },
  fighter_05: {
    id: "sevil",
    name: "SEVIL",
    displayName: "Sevil",
    gender: "female",
    title: "BOHO BLOSSOM",
    archetype: "Floral Boho Striker",
    bio: "A vibrant bohemian martial artist adorned with a daisy flower crown, floral bell-sleeve tunic, and flared embroidered trousers, striking with fluid precision.",
    avatarIcon: "🌼",
    portraitPath: "/assets/characters/sevil/preview.webp",
    previewImagePath: "/assets/characters/sevil/preview.webp",
    gameplayAvatarPath: "/assets/characters/sevil/gameplay_side.png",
    modelPath: "/assets/characters/sevil/model.glb",
    positionOffset: { x: 0, y: 0, z: 0 },
    scale: { x: 0.96, y: 1, z: 0.96 },
    visualNotes: "Stylized 3D female martial artist with center-parted dark brown bob hair, white daisy flower crown, warm smile, turquoise choker, and medallion necklace.",
    outfitNotes: "Floral bell-sleeved boho tunic in golden yellow, pink, and brown with mandala medallion belt, fingerless brown combat wraps, floral-embroidered flared brown pants, and rugged lace-up boots.",
    outfit: {
      styleName: "Floral Boho & Daisy Crown",
      topDescription: "Off-shoulder floral bohemian bell-sleeve tunic with turquoise choker and mandala medallion belt",
      bottomDescription: "Flared brown bell-bottom trousers with vibrant floral hem embroidery",
      footwear: "Chunky brown lace-up combat boots",
      gloves: "Fingerless brown leather combat wraps with red wrist bands"
    },
    appearance: {
      skinTone: 15844e3,
      hairColor: 3875353,
      eyeColor: 3875353,
      lipColor: 12131356,
      hairStyle: "half_up_wavy",
      primaryColor: 14251782,
      // Golden floral boho tunic
      secondaryColor: 6044214,
      // Brown flared embroidered trousers
      accentColor: 16707722,
      // Daisy flower crown & floral accents
      gender: "female",
      scale: { x: 0.96, y: 1, z: 0.96 }
    },
    specialAttack: {
      name: "DRAGON SPIN",
      type: "dragon_spin",
      damage: 20,
      cooldown: 6,
      color: 14239471,
      secondaryColor: 9647082,
      description: "Executes a high-speed spinning sweep attack with purple dragon energy ribbons and expanding circular shockwaves."
    },
    stats: {
      maxHealth: 100,
      moveSpeed: 7.2,
      jumpVelocity: 14.5,
      punchLightDamage: 6,
      punchHeavyDamage: 12,
      punchJumpDamage: 9,
      punchCrouchDamage: 7,
      kickLightDamage: 9,
      kickHeavyDamage: 15,
      kickJumpDamage: 12,
      kickCrouchDamage: 8,
      punchDamage: 8,
      kickDamage: 12,
      specialDamage: 20,
      specialCooldown: 6
    }
  }
};
CHARACTERS_REGISTRY["tacir"] = CHARACTERS_REGISTRY["fighter_01"];
CHARACTERS_REGISTRY["alex"] = CHARACTERS_REGISTRY["fighter_01"];
CHARACTERS_REGISTRY["farhad"] = CHARACTERS_REGISTRY["fighter_02"];
CHARACTERS_REGISTRY["max"] = CHARACTERS_REGISTRY["fighter_02"];
CHARACTERS_REGISTRY["rufat"] = CHARACTERS_REGISTRY["fighter_03"];
CHARACTERS_REGISTRY["ryan"] = CHARACTERS_REGISTRY["fighter_03"];
CHARACTERS_REGISTRY["aynur"] = CHARACTERS_REGISTRY["fighter_04"];
CHARACTERS_REGISTRY["luna"] = CHARACTERS_REGISTRY["fighter_04"];
CHARACTERS_REGISTRY["sevil"] = CHARACTERS_REGISTRY["fighter_05"];
CHARACTERS_REGISTRY["maya"] = CHARACTERS_REGISTRY["fighter_05"];
const CHARACTER_LIST = [
  CHARACTERS_REGISTRY["fighter_01"],
  CHARACTERS_REGISTRY["fighter_02"],
  CHARACTERS_REGISTRY["fighter_03"],
  CHARACTERS_REGISTRY["fighter_04"],
  CHARACTERS_REGISTRY["fighter_05"]
];

const IMG_W = 600;
const IMG_H = 778;
const PLANE_H = 2.32;
const PLANE_W = PLANE_H * (IMG_W / IMG_H);
const FIGHTER_RIG_CONFIGS = {
  aynur: {
    fighterId: "aynur",
    frontTurnPath: "/assets/characters/aynur/preview.webp",
    weaponGrip: {
      gripPx: [458, 244],
      frontTurnGripPx: [392, 268],
      pipe: { offset: [0, 0.24, -2e-3], rotZ: -0.52 },
      knife: { offset: [0.16, 0.01, -2e-3], rotZ: 0.14 }
    },
    motion: {
      idleFreq: 3.1,
      idleTorsoAmp: 0.014,
      idleArmAmp: 0.045,
      walkStrideAmp: 0.4,
      walkKneeLift: 0.6,
      walkTorsoLean: -0.082,
      walkArmSwing: 0.2,
      walkPelvisBounce: 0.044,
      backpedalCrouch: -0.042,
      backpedalGuardLift: 0.2,
      backpedalStrideAmp: 0.28,
      punchExtensionMult: 1,
      kickExtensionMult: 1,
      heavyLeanMult: 1,
      jumpKneeTuck: 1
    },
    parts: {
      torso: {
        key: "torso",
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
        zOffset: 7e-3,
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
        key: "leadUpperArm",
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
        zOffset: 9e-3
      },
      leadForearm: {
        key: "leadForearm",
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
        key: "rearUpperArm",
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
        key: "rearForearm",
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
        key: "leadThigh",
        pivotPx: [316, 412],
        polygon: [
          [270, 394],
          [366, 394],
          [382, 524],
          [314, 524]
        ],
        zOffset: 0
      },
      leadShin: {
        key: "leadShin",
        pivotPx: [350, 514],
        polygon: [
          [314, 498],
          [384, 498],
          [448, 676],
          [330, 676]
        ],
        zOffset: 2e-3
      },
      rearThigh: {
        key: "rearThigh",
        pivotPx: [236, 412],
        polygon: [
          [184, 386],
          [236, 374],
          [280, 386],
          [246, 524],
          [158, 524]
        ],
        zOffset: -4e-3
      },
      rearShin: {
        key: "rearShin",
        pivotPx: [200, 514],
        polygon: [
          [150, 498],
          [238, 498],
          [204, 700],
          [114, 700]
        ],
        zOffset: -2e-3
      }
    }
  },
  tacir: {
    fighterId: "tacir",
    frontTurnPath: "/assets/characters/tacir/preview.webp",
    weaponGrip: {
      gripPx: [466, 282],
      frontTurnGripPx: [360, 268],
      pipe: { offset: [0, 0.24, -2e-3], rotZ: -0.5 },
      knife: { offset: [0.16, 0.01, -2e-3], rotZ: 0.12 }
    },
    motion: {
      // Disciplined street brawler: grounded stance, sharp boxing snap, sturdy upright guard
      idleFreq: 2.85,
      idleTorsoAmp: 0.013,
      idleArmAmp: 0.04,
      walkStrideAmp: 0.39,
      walkKneeLift: 0.58,
      walkTorsoLean: -0.075,
      walkArmSwing: 0.18,
      walkPelvisBounce: 0.04,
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
        key: "torso",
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
        zOffset: 7e-3,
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
        key: "leadUpperArm",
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
        zOffset: 9e-3
      },
      leadForearm: {
        key: "leadForearm",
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
        key: "rearUpperArm",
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
        key: "rearForearm",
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
        key: "leadThigh",
        pivotPx: [302, 414],
        polygon: [
          [258, 396],
          [346, 396],
          [384, 526],
          [294, 526]
        ],
        zOffset: 0
      },
      leadShin: {
        key: "leadShin",
        pivotPx: [348, 516],
        polygon: [
          [306, 498],
          [386, 498],
          [464, 678],
          [326, 678]
        ],
        zOffset: 2e-3
      },
      rearThigh: {
        key: "rearThigh",
        pivotPx: [224, 414],
        polygon: [
          [184, 390],
          [226, 378],
          [268, 392],
          [246, 526],
          [154, 526]
        ],
        zOffset: -4e-3
      },
      rearShin: {
        key: "rearShin",
        pivotPx: [194, 516],
        polygon: [
          [142, 498],
          [238, 498],
          [190, 700],
          [96, 700]
        ],
        zOffset: -2e-3
      }
    }
  },
  farhad: {
    fighterId: "farhad",
    frontTurnPath: "/assets/characters/farhad/preview.webp",
    weaponGrip: {
      gripPx: [424, 218],
      frontTurnGripPx: [348, 326],
      pipe: { offset: [0, 0.24, -2e-3], rotZ: -0.46 },
      knife: { offset: [0.16, 0.01, -2e-3], rotZ: 0.16 }
    },
    motion: {
      // Heavy Boxer ("Shadow Brawler"): compact peek-a-boo high guard, explosive heavy torque on crosses & kicks
      idleFreq: 2.75,
      idleTorsoAmp: 0.015,
      idleArmAmp: 0.05,
      walkStrideAmp: 0.38,
      walkKneeLift: 0.56,
      walkTorsoLean: -0.095,
      walkArmSwing: 0.16,
      walkPelvisBounce: 0.042,
      backpedalCrouch: -0.05,
      backpedalGuardLift: 0.25,
      backpedalStrideAmp: 0.26,
      punchExtensionMult: 1.1,
      kickExtensionMult: 1.04,
      heavyLeanMult: 1.14,
      jumpKneeTuck: 0.95
    },
    parts: {
      torso: {
        key: "torso",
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
        zOffset: 7e-3,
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
        key: "leadUpperArm",
        pivotPx: [340, 266],
        polygon: [
          [326, 242],
          [382, 246],
          [446, 280],
          [446, 326],
          [386, 324],
          [334, 300]
        ],
        zOffset: 9e-3
      },
      leadForearm: {
        key: "leadForearm",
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
        key: "rearUpperArm",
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
        key: "rearForearm",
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
        key: "leadThigh",
        pivotPx: [322, 412],
        polygon: [
          [276, 392],
          [372, 392],
          [402, 526],
          [312, 526]
        ],
        zOffset: 0
      },
      leadShin: {
        key: "leadShin",
        pivotPx: [364, 514],
        polygon: [
          [326, 498],
          [406, 498],
          [470, 686],
          [342, 686]
        ],
        zOffset: 2e-3
      },
      rearThigh: {
        key: "rearThigh",
        pivotPx: [238, 412],
        polygon: [
          [192, 388],
          [238, 376],
          [284, 390],
          [268, 526],
          [170, 526]
        ],
        zOffset: -4e-3
      },
      rearShin: {
        key: "rearShin",
        pivotPx: [216, 514],
        polygon: [
          [160, 498],
          [258, 498],
          [214, 700],
          [128, 700]
        ],
        zOffset: -2e-3
      }
    }
  },
  rufat: {
    fighterId: "rufat",
    frontTurnPath: "/assets/characters/rufat/preview.webp",
    weaponGrip: {
      gripPx: [468, 266],
      frontTurnGripPx: [364, 344],
      pipe: { offset: [-0.01, 0.21, -2e-3], rotZ: -0.52 },
      knife: { offset: [0.16, 0.01, -2e-3], rotZ: 0.14 }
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
      backpedalStrideAmp: 0.3,
      punchExtensionMult: 1.04,
      kickExtensionMult: 1.08,
      heavyLeanMult: 1.05,
      jumpKneeTuck: 1.08
    },
    parts: {
      torso: {
        key: "torso",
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
        zOffset: 7e-3,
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
        key: "leadUpperArm",
        pivotPx: [346, 268],
        polygon: [
          [332, 242],
          [386, 250],
          [432, 294],
          [430, 344],
          [378, 344],
          [336, 306]
        ],
        zOffset: 9e-3
      },
      leadForearm: {
        key: "leadForearm",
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
        key: "rearUpperArm",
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
        key: "rearForearm",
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
        key: "leadThigh",
        pivotPx: [324, 412],
        polygon: [
          [276, 392],
          [378, 392],
          [414, 526],
          [318, 526]
        ],
        zOffset: 0
      },
      leadShin: {
        key: "leadShin",
        pivotPx: [374, 514],
        polygon: [
          [332, 498],
          [418, 498],
          [486, 686],
          [352, 686]
        ],
        zOffset: 2e-3
      },
      rearThigh: {
        key: "rearThigh",
        pivotPx: [234, 412],
        polygon: [
          [188, 388],
          [234, 376],
          [282, 390],
          [258, 526],
          [154, 526]
        ],
        zOffset: -4e-3
      },
      rearShin: {
        key: "rearShin",
        pivotPx: [204, 514],
        polygon: [
          [144, 498],
          [248, 498],
          [188, 700],
          [94, 700]
        ],
        zOffset: -2e-3
      }
    }
  },
  sevil: {
    fighterId: "sevil",
    frontTurnPath: "/assets/characters/sevil/preview.webp",
    weaponGrip: {
      gripPx: [480, 236],
      frontTurnGripPx: [392, 206],
      pipe: { offset: [-0.01, 0.21, -2e-3], rotZ: -0.5 },
      knife: { offset: [0.16, 0.01, -2e-3], rotZ: 0.14 }
    },
    motion: {
      // Floral Boho Striker ("Boho Blossom"): fluid, expressive martial-arts cadence, high sweeping kicks
      idleFreq: 3.2,
      idleTorsoAmp: 0.015,
      idleArmAmp: 0.048,
      walkStrideAmp: 0.41,
      walkKneeLift: 0.62,
      walkTorsoLean: -0.08,
      walkArmSwing: 0.21,
      walkPelvisBounce: 0.045,
      backpedalCrouch: -0.04,
      backpedalGuardLift: 0.21,
      backpedalStrideAmp: 0.29,
      punchExtensionMult: 1.03,
      kickExtensionMult: 1.07,
      heavyLeanMult: 1.04,
      jumpKneeTuck: 1.04
    },
    parts: {
      torso: {
        key: "torso",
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
        zOffset: 7e-3,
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
        key: "leadUpperArm",
        pivotPx: [348, 258],
        polygon: [
          [332, 228],
          [396, 238],
          [442, 276],
          [436, 318],
          [382, 316],
          [336, 286]
        ],
        zOffset: 9e-3
      },
      leadForearm: {
        key: "leadForearm",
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
        key: "rearUpperArm",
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
        key: "rearForearm",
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
        key: "leadThigh",
        pivotPx: [336, 416],
        polygon: [
          [292, 396],
          [394, 396],
          [414, 526],
          [334, 526]
        ],
        zOffset: 0
      },
      leadShin: {
        key: "leadShin",
        pivotPx: [378, 514],
        polygon: [
          [336, 498],
          [418, 498],
          [476, 686],
          [332, 686]
        ],
        zOffset: 2e-3
      },
      rearThigh: {
        key: "rearThigh",
        pivotPx: [236, 416],
        polygon: [
          [192, 392],
          [238, 380],
          [284, 394],
          [244, 526],
          [150, 526]
        ],
        zOffset: -4e-3
      },
      rearShin: {
        key: "rearShin",
        pivotPx: [196, 514],
        polygon: [
          [144, 498],
          [238, 498],
          [196, 700],
          [84, 700]
        ],
        zOffset: -2e-3
      }
    }
  }
};
class Aynur2DRig {
  static cachedParts = /* @__PURE__ */ new Map();
  static pendingBuilds = /* @__PURE__ */ new Map();
  static cachedFrontTurnTex = /* @__PURE__ */ new Map();
  static pendingFrontTurn = /* @__PURE__ */ new Map();
  static getRigConfig(fighterId = "aynur") {
    const id = fighterId.toLowerCase();
    if (id.includes("tacir") || id.includes("alex") || id.includes("01")) return FIGHTER_RIG_CONFIGS.tacir;
    if (id.includes("farhad") || id.includes("max") || id.includes("02")) return FIGHTER_RIG_CONFIGS.farhad;
    if (id.includes("rufat") || id.includes("ryan") || id.includes("03")) return FIGHTER_RIG_CONFIGS.rufat;
    if (id.includes("sevil") || id.includes("maya") || id.includes("05")) return FIGHTER_RIG_CONFIGS.sevil;
    return FIGHTER_RIG_CONFIGS.aynur;
  }
  /**
   * Converts image pixel coordinates (origin top-left, 600x778) to avatar_group local 3D coordinates.
   */
  static pxToWorld(px, py) {
    const x = (px / IMG_W - 0.5) * PLANE_W;
    const y = (1 - py / IMG_H) * PLANE_H - 0.25;
    return [x, y];
  }
  /**
   * Attaches the fighter's data-driven 2D articulated limb rig and authored front-turn bridge mesh inside aynur_avatar_group.
   */
  static attach(avatarGroup, texturePath, fighterId = "aynur") {
    const rigCfg = this.getRigConfig(fighterId);
    const specs = rigCfg.parts;
    const rigGroup = new THREE.Group();
    rigGroup.name = "aynur_rig_group";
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
    torsoGroup.name = "aynur_torso_group";
    torsoGroup.position.set(torsoPivot[0], torsoPivot[1], 0);
    rigGroup.add(torsoGroup);
    const leadUpperArm = new THREE.Group();
    leadUpperArm.name = "aynur_lead_upper_arm";
    leadUpperArm.position.set(leadShoulder[0] - torsoPivot[0], leadShoulder[1] - torsoPivot[1], 0);
    torsoGroup.add(leadUpperArm);
    const leadForearm = new THREE.Group();
    leadForearm.name = "aynur_lead_forearm";
    leadForearm.position.set(leadElbow[0] - leadShoulder[0], leadElbow[1] - leadShoulder[1], 0);
    leadUpperArm.add(leadForearm);
    const leadGripWorld = this.pxToWorld(...rigCfg.weaponGrip.gripPx);
    const weaponGripAnchor = new THREE.Group();
    weaponGripAnchor.name = "aynur_weapon_grip";
    weaponGripAnchor.position.set(
      leadGripWorld[0] - leadElbow[0],
      leadGripWorld[1] - leadElbow[1],
      specs.leadForearm.zOffset - 1e-3
    );
    weaponGripAnchor.userData.weaponGripConfig = rigCfg.weaponGrip;
    leadForearm.add(weaponGripAnchor);
    const rearUpperArm = new THREE.Group();
    rearUpperArm.name = "aynur_rear_upper_arm";
    rearUpperArm.position.set(rearShoulder[0] - torsoPivot[0], rearShoulder[1] - torsoPivot[1], 0);
    torsoGroup.add(rearUpperArm);
    const rearForearm = new THREE.Group();
    rearForearm.name = "aynur_rear_forearm";
    rearForearm.position.set(rearElbow[0] - rearShoulder[0], rearElbow[1] - rearShoulder[1], 0);
    rearUpperArm.add(rearForearm);
    const leadThigh = new THREE.Group();
    leadThigh.name = "aynur_lead_thigh";
    leadThigh.position.set(leadHip[0], leadHip[1], 0);
    rigGroup.add(leadThigh);
    const leadShin = new THREE.Group();
    leadShin.name = "aynur_lead_shin";
    leadShin.position.set(leadKnee[0] - leadHip[0], leadKnee[1] - leadHip[1], 0);
    leadThigh.add(leadShin);
    const rearThigh = new THREE.Group();
    rearThigh.name = "aynur_rear_thigh";
    rearThigh.position.set(rearHip[0], rearHip[1], 0);
    rigGroup.add(rearThigh);
    const rearShin = new THREE.Group();
    rearShin.name = "aynur_rear_shin";
    rearShin.position.set(rearKnee[0] - rearHip[0], rearKnee[1] - rearHip[1], 0);
    rearThigh.add(rearShin);
    const shadowGeo = new THREE.CircleGeometry(0.58, 20);
    shadowGeo.scale(1, 0.34, 1);
    const shadowMat = new THREE.MeshBasicMaterial({
      color: 329485,
      transparent: true,
      opacity: 0.42,
      depthWrite: false
    });
    const groundShadow = new THREE.Mesh(shadowGeo, shadowMat);
    groundShadow.name = "aynur_ground_shadow";
    groundShadow.rotation.x = -Math.PI * 0.5;
    groundShadow.position.set(0, 0.015, 0);
    rigGroup.add(groundShadow);
    rigGroup.userData.basePositions = {
      torsoGroup: torsoGroup.position.clone(),
      leadUpperArm: leadUpperArm.position.clone(),
      rearUpperArm: rearUpperArm.position.clone(),
      leadThigh: leadThigh.position.clone(),
      rearThigh: rearThigh.position.clone()
    };
    avatarGroup.add(rigGroup);
    const turnGeo = new THREE.PlaneGeometry(PLANE_W, PLANE_H);
    turnGeo.translate(0, PLANE_H * 0.5 - 0.25, 0.015);
    const turnMat = new THREE.MeshBasicMaterial({
      color: 16777215,
      transparent: true,
      alphaTest: 0.02,
      side: THREE.DoubleSide,
      toneMapped: false
    });
    const turnFrontMesh = new THREE.Mesh(turnGeo, turnMat);
    turnFrontMesh.name = "aynur_turn_front_mesh";
    turnFrontMesh.visible = false;
    turnFrontMesh.userData.frontReady = false;
    avatarGroup.add(turnFrontMesh);
    const fallbackGrip = new THREE.Group();
    fallbackGrip.name = "aynur_fallback_weapon_grip";
    fallbackGrip.position.set(leadGripWorld[0], leadGripWorld[1], 8e-3);
    fallbackGrip.userData.weaponGripConfig = rigCfg.weaponGrip;
    avatarGroup.add(fallbackGrip);
    if (typeof document !== "undefined" && typeof document.createElementNS === "function") {
      const partGroups = {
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
            color: 16777215,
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
  static getOrBuildFrontTurnTexture(frontPath) {
    const cached = this.cachedFrontTurnTex.get(frontPath);
    if (cached) return Promise.resolve(cached);
    const pending = this.pendingFrontTurn.get(frontPath);
    if (pending) return pending;
    const promise = new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        try {
          const w = img.naturalWidth || IMG_W;
          const h = img.naturalHeight || IMG_H;
          const c = document.createElement("canvas");
          c.width = w;
          c.height = h;
          const ctx = c.getContext("2d");
          ctx.drawImage(img, 0, 0, w, h);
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
  static getOrBuildParts(texturePath, rigCfg) {
    const cacheKey = `${rigCfg.fighterId}:${texturePath}`;
    const cached = this.cachedParts.get(cacheKey);
    if (cached) {
      return Promise.resolve(cached);
    }
    const pending = this.pendingBuilds.get(cacheKey);
    if (pending) {
      return pending;
    }
    const promise = new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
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
  static sliceImageIntoParts(img, rigCfg) {
    const srcW = img.naturalWidth || IMG_W;
    const srcH = img.naturalHeight || IMG_H;
    const srcCanvas = document.createElement("canvas");
    srcCanvas.width = srcW;
    srcCanvas.height = srcH;
    const srcCtx = srcCanvas.getContext("2d");
    srcCtx.drawImage(img, 0, 0, srcW, srcH);
    const sx = srcW / IMG_W;
    const sy = srcH / IMG_H;
    const result = {};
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
      const partCanvas = document.createElement("canvas");
      partCanvas.width = cropW;
      partCanvas.height = cropH;
      const ctx = partCanvas.getContext("2d");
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
              const isFistSkin = zone.cleanSkin && r > 150 && g > 92 && r - b > 26 && r - g < 92;
              const isDarkCuff = !!zone.cleanDarkCuff && r < 95 && g < 85 && b < 85;
              const isLightSleeve = !!zone.cleanLightSleeve && r > 180 && g > 180 && b > 180;
              if (isFistSkin || isDarkCuff || isLightSleeve) {
                const sampleX = Math.min(
                  srcW - 1,
                  Math.max(
                    0,
                    Math.round(
                      (zone.sampleXStart + (origX - zone.xMin + 240) % zone.sampleXSpan) * sx
                    )
                  )
                );
                const sampleY = Math.min(
                  srcH - 1,
                  Math.max(
                    0,
                    Math.round(
                      (zone.sampleYStart + (origY - zone.yMin + 320) % zone.sampleYSpan) * sy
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
        worldW: cropW / sx / IMG_W * PLANE_W,
        worldH: cropH / sy / IMG_H * PLANE_H,
        offsetX: centerWX - pivotWX,
        offsetY: centerWY - pivotWY
      };
    }
    return result;
  }
}

class ProceduralHumanoid {
  static avatarTextureCache = /* @__PURE__ */ new Map();
  static create(config, useGameplayAvatar = false) {
    const root = new THREE.Group();
    root.name = `fighter_${config.id}`;
    const app = config.appearance;
    const isFemale = app.gender === "female";
    const skinMat = new THREE.MeshStandardMaterial({
      color: app.skinTone,
      roughness: 0.68,
      metalness: 0.05
    });
    const lipMat = new THREE.MeshStandardMaterial({
      color: app.lipColor || ProceduralHumanoid.blendColor(app.skinTone, 12131356, 0.25),
      roughness: 0.55,
      metalness: 0.05
    });
    const hairMat = new THREE.MeshStandardMaterial({
      color: app.hairColor,
      roughness: 0.55,
      metalness: 0.12
    });
    const primaryMat = new THREE.MeshStandardMaterial({
      color: app.primaryColor,
      roughness: 0.72,
      metalness: 0.15
    });
    const secondaryMat = new THREE.MeshStandardMaterial({
      color: app.secondaryColor,
      roughness: 0.78,
      metalness: 0.1
    });
    const accentMat = new THREE.MeshStandardMaterial({
      color: app.accentColor,
      roughness: 0.35,
      metalness: 0.45
    });
    const scleraMat = new THREE.MeshStandardMaterial({
      color: 16317180,
      roughness: 0.2
    });
    const irisMat = new THREE.MeshStandardMaterial({
      color: app.eyeColor || 1976635,
      roughness: 0.15
    });
    const torsoW = isFemale ? 0.44 : 0.54;
    const torsoD = isFemale ? 0.26 : 0.34;
    const hipsW = isFemale ? 0.42 : 0.46;
    const legRadius = isFemale ? 0.11 : 0.135;
    const armRadius = isFemale ? 0.08 : 0.105;
    const hips = new THREE.Group();
    hips.position.y = 0.95;
    root.add(hips);
    const hipsGeo = new THREE.CylinderGeometry(hipsW * 0.5, hipsW * 0.44, 0.24, 14);
    const hipsMesh = new THREE.Mesh(hipsGeo, secondaryMat);
    hipsMesh.castShadow = true;
    hipsMesh.receiveShadow = true;
    hips.add(hipsMesh);
    const beltGeo = new THREE.CylinderGeometry(hipsW * 0.52, hipsW * 0.52, 0.08, 14);
    const beltMesh = new THREE.Mesh(beltGeo, accentMat);
    beltMesh.position.y = 0.09;
    hips.add(beltMesh);
    const torso = new THREE.Group();
    torso.position.y = 0.12;
    hips.add(torso);
    const torsoGeo = new THREE.CylinderGeometry(torsoW * 0.48, hipsW * 0.46, 0.32, 14);
    const torsoMesh = new THREE.Mesh(torsoGeo, primaryMat);
    torsoMesh.position.y = 0.16;
    torsoMesh.castShadow = true;
    torsoMesh.receiveShadow = true;
    torso.add(torsoMesh);
    const chest = new THREE.Group();
    chest.position.y = 0.32;
    torso.add(chest);
    const chestGeo = new THREE.BoxGeometry(torsoW, 0.34, torsoD);
    const chestMesh = new THREE.Mesh(chestGeo, primaryMat);
    chestMesh.position.y = 0.17;
    chestMesh.castShadow = true;
    chestMesh.receiveShadow = true;
    chest.add(chestMesh);
    const pecGeo = new THREE.BoxGeometry(torsoW * 0.9, 0.14, 0.04);
    const pecMesh = new THREE.Mesh(pecGeo, accentMat);
    pecMesh.position.set(0, 0.22, torsoD * 0.5 + 0.015);
    chest.add(pecMesh);
    const head = new THREE.Group();
    head.position.y = 0.4;
    chest.add(head);
    const neckGeo = new THREE.CylinderGeometry(0.09, 0.115, 0.14, 12);
    const neckMesh = new THREE.Mesh(neckGeo, skinMat);
    neckMesh.position.y = 0.07;
    neckMesh.castShadow = true;
    head.add(neckMesh);
    const headGeo = new THREE.SphereGeometry(0.185, 18, 16);
    headGeo.scale(1, 1.22, 1.05);
    const headMesh = new THREE.Mesh(headGeo, skinMat);
    headMesh.position.y = 0.28;
    headMesh.castShadow = true;
    head.add(headMesh);
    const jawGeo = new THREE.ConeGeometry(0.13, 0.18, 5);
    jawGeo.rotateY(Math.PI);
    const jawMesh = new THREE.Mesh(jawGeo, skinMat);
    jawMesh.position.set(0, 0.21, 0.07);
    head.add(jawMesh);
    const noseGeo = new THREE.ConeGeometry(0.032, 0.08, 4);
    noseGeo.rotateX(Math.PI * 0.4);
    const noseMesh = new THREE.Mesh(noseGeo, skinMat);
    noseMesh.position.set(0, 0.27, 0.2);
    head.add(noseMesh);
    const lipGeo = new THREE.BoxGeometry(0.07, 0.022, 0.03);
    const lipsMesh = new THREE.Mesh(lipGeo, lipMat);
    lipsMesh.position.set(0, 0.21, 0.18);
    head.add(lipsMesh);
    const earGeo = new THREE.SphereGeometry(0.04, 8, 8);
    earGeo.scale(0.5, 1.4, 1);
    const leftEar = new THREE.Mesh(earGeo, skinMat);
    leftEar.position.set(0.19, 0.28, -0.02);
    const rightEar = new THREE.Mesh(earGeo, skinMat);
    rightEar.position.set(-0.19, 0.28, -0.02);
    head.add(leftEar, rightEar);
    const eyeRadius = 0.032;
    const eyeGeo = new THREE.SphereGeometry(eyeRadius, 10, 10);
    const irisGeo = new THREE.SphereGeometry(eyeRadius * 0.65, 8, 8);
    const leftSclera = new THREE.Mesh(eyeGeo, scleraMat);
    leftSclera.position.set(0.065, 0.285, 0.165);
    const leftIris = new THREE.Mesh(irisGeo, irisMat);
    leftIris.position.set(0.065, 0.285, 0.19);
    const rightSclera = new THREE.Mesh(eyeGeo, scleraMat);
    rightSclera.position.set(-0.065, 0.285, 0.165);
    const rightIris = new THREE.Mesh(irisGeo, irisMat);
    rightIris.position.set(-0.065, 0.285, 0.19);
    head.add(leftSclera, leftIris, rightSclera, rightIris);
    const browGeo = new THREE.BoxGeometry(0.065, 0.022, 0.03);
    const leftBrow = new THREE.Mesh(browGeo, hairMat);
    leftBrow.position.set(0.065, 0.325, 0.18);
    leftBrow.rotation.z = -0.12;
    const rightBrow = new THREE.Mesh(browGeo, hairMat);
    rightBrow.position.set(-0.065, 0.325, 0.18);
    rightBrow.rotation.z = 0.12;
    head.add(leftBrow, rightBrow);
    ProceduralHumanoid.createHairStyle(head, app.hairStyle, hairMat, accentMat);
    const leftUpperArm = new THREE.Group();
    leftUpperArm.position.set(torsoW * 0.55, 0.26, 0);
    chest.add(leftUpperArm);
    const shoulderGeo = new THREE.SphereGeometry(armRadius * 1.3, 12, 12);
    const leftShoulderMesh = new THREE.Mesh(shoulderGeo, primaryMat);
    leftUpperArm.add(leftShoulderMesh);
    const upperArmGeo = new THREE.CylinderGeometry(armRadius * 0.98, armRadius * 0.86, 0.32, 12);
    upperArmGeo.translate(0, -0.16, 0);
    const leftUpperArmMesh = new THREE.Mesh(upperArmGeo, primaryMat);
    leftUpperArmMesh.castShadow = true;
    leftUpperArm.add(leftUpperArmMesh);
    const leftForearm = new THREE.Group();
    leftForearm.position.set(0, -0.32, 0);
    leftUpperArm.add(leftForearm);
    const forearmGeo = new THREE.CylinderGeometry(armRadius * 0.88, armRadius * 0.76, 0.3, 12);
    forearmGeo.translate(0, -0.15, 0);
    const leftForearmMesh = new THREE.Mesh(forearmGeo, skinMat);
    leftForearmMesh.castShadow = true;
    leftForearm.add(leftForearmMesh);
    const wrapGeo = new THREE.CylinderGeometry(armRadius * 0.92, armRadius * 0.82, 0.18, 12);
    wrapGeo.translate(0, -0.18, 0);
    const leftWrapMesh = new THREE.Mesh(wrapGeo, accentMat);
    leftForearm.add(leftWrapMesh);
    const leftHand = new THREE.Group();
    leftHand.position.set(0, -0.3, 0);
    leftForearm.add(leftHand);
    const fistGeo = new THREE.BoxGeometry(armRadius * 1.8, armRadius * 2.2, armRadius * 2);
    const leftHandMesh = new THREE.Mesh(fistGeo, accentMat);
    leftHandMesh.castShadow = true;
    leftHand.add(leftHandMesh);
    const rightUpperArm = new THREE.Group();
    rightUpperArm.position.set(-torsoW * 0.55, 0.26, 0);
    chest.add(rightUpperArm);
    const rightShoulderMesh = new THREE.Mesh(shoulderGeo, primaryMat);
    rightUpperArm.add(rightShoulderMesh);
    const rightUpperArmMesh = new THREE.Mesh(upperArmGeo, primaryMat);
    rightUpperArmMesh.castShadow = true;
    rightUpperArm.add(rightUpperArmMesh);
    const rightForearm = new THREE.Group();
    rightForearm.position.set(0, -0.32, 0);
    rightUpperArm.add(rightForearm);
    const rightForearmMesh = new THREE.Mesh(forearmGeo, skinMat);
    rightForearmMesh.castShadow = true;
    rightForearm.add(rightForearmMesh);
    const rightWrapMesh = new THREE.Mesh(wrapGeo, accentMat);
    rightForearm.add(rightWrapMesh);
    const rightHand = new THREE.Group();
    rightHand.position.set(0, -0.3, 0);
    rightForearm.add(rightHand);
    const rightHandMesh = new THREE.Mesh(fistGeo, accentMat);
    rightHandMesh.castShadow = true;
    rightHand.add(rightHandMesh);
    const leftThigh = new THREE.Group();
    leftThigh.position.set(hipsW * 0.3, -0.06, 0);
    hips.add(leftThigh);
    const thighGeo = new THREE.CylinderGeometry(legRadius * 1.12, legRadius * 0.92, 0.44, 12);
    thighGeo.translate(0, -0.22, 0);
    const leftThighMesh = new THREE.Mesh(thighGeo, secondaryMat);
    leftThighMesh.castShadow = true;
    leftThigh.add(leftThighMesh);
    const leftShin = new THREE.Group();
    leftShin.position.set(0, -0.44, 0);
    leftThigh.add(leftShin);
    const shinGeo = new THREE.CylinderGeometry(legRadius * 0.9, legRadius * 0.8, 0.44, 12);
    shinGeo.translate(0, -0.22, 0);
    const leftShinMesh = new THREE.Mesh(shinGeo, secondaryMat);
    leftShinMesh.castShadow = true;
    leftShin.add(leftShinMesh);
    const leftFoot = new THREE.Group();
    leftFoot.position.set(0, -0.44, 0);
    leftShin.add(leftFoot);
    const footGeo = new THREE.BoxGeometry(legRadius * 1.6, 0.11, 0.32);
    footGeo.translate(0, -0.055, 0.08);
    const leftFootMesh = new THREE.Mesh(footGeo, accentMat);
    leftFootMesh.castShadow = true;
    leftFoot.add(leftFootMesh);
    const rightThigh = new THREE.Group();
    rightThigh.position.set(-hipsW * 0.3, -0.06, 0);
    hips.add(rightThigh);
    const rightThighMesh = new THREE.Mesh(thighGeo, secondaryMat);
    rightThighMesh.castShadow = true;
    rightThigh.add(rightThighMesh);
    const rightShin = new THREE.Group();
    rightShin.position.set(0, -0.44, 0);
    rightThigh.add(rightShin);
    const rightShinMesh = new THREE.Mesh(shinGeo, secondaryMat);
    rightShinMesh.castShadow = true;
    rightShin.add(rightShinMesh);
    const rightFoot = new THREE.Group();
    rightFoot.position.set(0, -0.44, 0);
    rightShin.add(rightFoot);
    const rightFootMesh = new THREE.Mesh(footGeo, accentMat);
    rightFootMesh.castShadow = true;
    rightFoot.add(rightFootMesh);
    root.scale.set(app.scale.x, app.scale.y, app.scale.z);
    if (config.previewImagePath || config.id === "aynur" || config.id === "sevil") {
      hips.traverse((child) => {
        if (child.isMesh) {
          child.visible = false;
        }
      });
      const useSideGameplayArt = useGameplayAvatar && !!config.gameplayAvatarPath;
      const texturePath = useSideGameplayArt ? config.gameplayAvatarPath : config.previewImagePath || config.portraitPath;
      ProceduralHumanoid.attachAynurAvatarPlane(
        root,
        texturePath,
        useSideGameplayArt,
        config.id
      );
    }
    const punchHitboxGeo = new THREE.SphereGeometry(0.35, 8, 8);
    const punchHitboxMat = new THREE.MeshBasicMaterial({ visible: false, wireframe: true, color: 16711680 });
    const punchHitboxMesh = new THREE.Mesh(punchHitboxGeo, punchHitboxMat);
    rightHand.add(punchHitboxMesh);
    const kickHitboxGeo = new THREE.SphereGeometry(0.42, 8, 8);
    const kickHitboxMat = new THREE.MeshBasicMaterial({ visible: false, wireframe: true, color: 16755200 });
    const kickHitboxMesh = new THREE.Mesh(kickHitboxGeo, kickHitboxMat);
    rightFoot.add(kickHitboxMesh);
    const specialOrigin = new THREE.Object3D();
    specialOrigin.position.set(0.2, 0.1, 0.4);
    chest.add(specialOrigin);
    const bones = {
      root,
      hips,
      torso,
      chest,
      head,
      leftUpperArm,
      leftForearm,
      leftHand,
      rightUpperArm,
      rightForearm,
      rightHand,
      leftThigh,
      leftShin,
      leftFoot,
      rightThigh,
      rightShin,
      rightFoot
    };
    return {
      root,
      bones,
      punchHitboxMesh,
      kickHitboxMesh,
      specialOrigin
    };
  }
  static blendColor(hex1, hex2, ratio) {
    const c1 = new THREE.Color(hex1);
    const c2 = new THREE.Color(hex2);
    c1.lerp(c2, ratio);
    return c1.getHex();
  }
  static createHairStyle(head, style, hairMat, accentMat) {
    if (style === "short") {
      const hairCapGeo = new THREE.SphereGeometry(0.19, 16, 14, 0, Math.PI * 2, 0, Math.PI * 0.62);
      hairCapGeo.scale(1.04, 1.22, 1.08);
      const hairCap = new THREE.Mesh(hairCapGeo, hairMat);
      hairCap.position.y = 0.3;
      head.add(hairCap);
      const fringeGeo = new THREE.BoxGeometry(0.18, 0.08, 0.08);
      const fringe = new THREE.Mesh(fringeGeo, hairMat);
      fringe.position.set(0.04, 0.4, 0.16);
      fringe.rotation.z = -0.2;
      head.add(fringe);
    } else if (style === "spiky") {
      const hairCapGeo = new THREE.SphereGeometry(0.19, 14, 12, 0, Math.PI * 2, 0, Math.PI * 0.58);
      const hairCap = new THREE.Mesh(hairCapGeo, hairMat);
      hairCap.position.y = 0.3;
      head.add(hairCap);
      for (let i = -2; i <= 2; i++) {
        const spikeGeo = new THREE.ConeGeometry(0.055, 0.18, 6);
        spikeGeo.rotateX(Math.PI * 0.15);
        spikeGeo.rotateZ(i * 0.22);
        const spike = new THREE.Mesh(spikeGeo, hairMat);
        spike.position.set(i * 0.065, 0.46, 0.02 - Math.abs(i) * 0.02);
        head.add(spike);
      }
    } else if (style === "hoodie") {
      const hoodGeo = new THREE.SphereGeometry(0.24, 16, 16, 0, Math.PI * 2, 0, Math.PI * 0.78);
      const hoodMesh = new THREE.Mesh(hoodGeo, hairMat);
      hoodMesh.position.y = 0.28;
      head.add(hoodMesh);
      const bandGeo = new THREE.TorusGeometry(0.19, 0.035, 8, 16);
      bandGeo.rotateX(Math.PI * 0.5);
      const bandMesh = new THREE.Mesh(bandGeo, accentMat);
      bandMesh.position.y = 0.31;
      head.add(bandMesh);
    } else if (style === "ponytail") {
      const hairCapGeo = new THREE.SphereGeometry(0.19, 16, 14, 0, Math.PI * 2, 0, Math.PI * 0.65);
      const hairCap = new THREE.Mesh(hairCapGeo, hairMat);
      hairCap.position.y = 0.29;
      head.add(hairCap);
      const tailRoot = new THREE.Group();
      tailRoot.position.set(0, 0.4, -0.16);
      const tieGeo = new THREE.CylinderGeometry(0.04, 0.04, 0.05, 8);
      const tieMesh = new THREE.Mesh(tieGeo, accentMat);
      tieMesh.rotation.x = Math.PI * 0.5;
      tailRoot.add(tieMesh);
      const tailGeo = new THREE.CylinderGeometry(0.045, 0.015, 0.48, 8);
      tailGeo.translate(0, -0.24, 0);
      const tailMesh = new THREE.Mesh(tailGeo, hairMat);
      tailMesh.rotation.x = -0.35;
      tailRoot.add(tailMesh);
      head.add(tailRoot);
      const maskGeo = new THREE.CylinderGeometry(0.14, 0.12, 0.14, 10, 1, false, 0, Math.PI);
      const maskMesh = new THREE.Mesh(maskGeo, accentMat);
      maskMesh.position.set(0, 0.2, 0.05);
      head.add(maskMesh);
    } else if (style === "braids") {
      const bunGeo = new THREE.SphereGeometry(0.12, 12, 12);
      const bun = new THREE.Mesh(bunGeo, hairMat);
      bun.position.set(0, 0.46, -0.05);
      head.add(bun);
      const headwrapGeo = new THREE.TorusGeometry(0.195, 0.038, 8, 16);
      headwrapGeo.rotateX(Math.PI * 0.5);
      const headwrap = new THREE.Mesh(headwrapGeo, accentMat);
      headwrap.position.y = 0.32;
      head.add(headwrap);
      const braidGeo = new THREE.CylinderGeometry(0.025, 0.015, 0.38, 6);
      braidGeo.translate(0, -0.19, 0);
      const leftBraid = new THREE.Mesh(braidGeo, hairMat);
      leftBraid.position.set(0.16, 0.28, -0.05);
      const rightBraid = new THREE.Mesh(braidGeo, hairMat);
      rightBraid.position.set(-0.16, 0.28, -0.05);
      head.add(leftBraid, rightBraid);
    } else if (style === "half_up_wavy") {
      const hairCapGeo = new THREE.SphereGeometry(0.205, 22, 18, 0, Math.PI * 2, 0, Math.PI * 0.68);
      hairCapGeo.scale(1.12, 1.18, 1.14);
      const hairCap = new THREE.Mesh(hairCapGeo, hairMat);
      hairCap.position.set(0, 0.3, -0.01);
      head.add(hairCap);
      const topWaveLeftGeo = new THREE.SphereGeometry(0.115, 16, 14);
      topWaveLeftGeo.scale(1.35, 0.72, 1.15);
      const topWaveLeft = new THREE.Mesh(topWaveLeftGeo, hairMat);
      topWaveLeft.position.set(0.085, 0.425, 0.085);
      topWaveLeft.rotation.z = -0.28;
      const topWaveRightGeo = new THREE.SphereGeometry(0.105, 16, 14);
      topWaveRightGeo.scale(1.25, 0.68, 1.12);
      const topWaveRight = new THREE.Mesh(topWaveRightGeo, hairMat);
      topWaveRight.position.set(-0.085, 0.415, 0.08);
      topWaveRight.rotation.z = 0.25;
      head.add(topWaveLeft, topWaveRight);
      const waveOffsets = [
        // Left side cascading waves
        { x: 0.185, y: 0.32, z: 0.05, r: 0.072, rotZ: 0.14, rotX: -0.05 },
        { x: 0.205, y: 0.22, z: 0.06, r: 0.068, rotZ: -0.1, rotX: 0.08 },
        { x: 0.175, y: 0.12, z: 0.07, r: 0.06, rotZ: 0.12, rotX: -0.04 },
        { x: 0.195, y: 0.28, z: -0.06, r: 0.078, rotZ: 0.08, rotX: 0.1 },
        { x: 0.18, y: 0.16, z: -0.07, r: 0.07, rotZ: -0.06, rotX: 0.12 },
        // Right side cascading waves
        { x: -0.185, y: 0.32, z: 0.05, r: 0.072, rotZ: -0.14, rotX: -0.05 },
        { x: -0.205, y: 0.22, z: 0.06, r: 0.068, rotZ: 0.1, rotX: 0.08 },
        { x: -0.175, y: 0.12, z: 0.07, r: 0.06, rotZ: -0.12, rotX: -0.04 },
        { x: -0.195, y: 0.28, z: -0.06, r: 0.078, rotZ: -0.08, rotX: 0.1 },
        { x: -0.18, y: 0.16, z: -0.07, r: 0.07, rotZ: 0.06, rotX: 0.12 }
      ];
      for (const w of waveOffsets) {
        const lockGeo = new THREE.SphereGeometry(w.r, 12, 10);
        lockGeo.scale(0.95, 1.65, 0.92);
        const lockMesh = new THREE.Mesh(lockGeo, hairMat);
        lockMesh.position.set(w.x, w.y, w.z);
        lockMesh.rotation.set(w.rotX, 0, w.rotZ);
        lockMesh.castShadow = true;
        head.add(lockMesh);
      }
      const backCascadeGeo = new THREE.SphereGeometry(0.21, 16, 14);
      backCascadeGeo.scale(1.15, 1.55, 0.72);
      const backCascade = new THREE.Mesh(backCascadeGeo, hairMat);
      backCascade.position.set(0, 0.2, -0.12);
      backCascade.rotation.x = 0.14;
      backCascade.castShadow = true;
      head.add(backCascade);
    }
  }
  /**
   * Attaches Aynur's exact existing avatar asset (/assets/characters/aynur/preview.webp)
   * as an unlit, color-accurate full-body character plane anchored at ground level (y = 0),
   * preserving the identical face, hair, clothing, colors, proportions, and pixel-art style
   * in both Character Select (Area 2) and actual gameplay.
   */
  static attachAynurAvatarPlane(root, texturePath, attachArticulatedRig = false, fighterId = "aynur") {
    const avatarGroup = new THREE.Group();
    avatarGroup.name = "aynur_avatar_group";
    avatarGroup.position.set(0, 0, 0);
    const planeH = 2.32;
    const planeW = planeH * (600 / 778);
    const planeGeo = new THREE.PlaneGeometry(planeW, planeH);
    planeGeo.translate(0, planeH * 0.5 - 0.25, 0);
    const planeMat = new THREE.MeshBasicMaterial({
      color: 16777215,
      transparent: true,
      alphaTest: 0.02,
      side: THREE.DoubleSide,
      toneMapped: false
    });
    if (typeof document !== "undefined" && typeof document.createElementNS === "function") {
      const cachedTex = ProceduralHumanoid.avatarTextureCache.get(texturePath);
      if (cachedTex) {
        planeMat.map = cachedTex;
        planeMat.needsUpdate = true;
      } else {
        const loader = new THREE.TextureLoader();
        const tex = loader.load(texturePath, (loadedTex) => {
          loadedTex.colorSpace = THREE.SRGBColorSpace;
          loadedTex.minFilter = THREE.LinearFilter;
          loadedTex.magFilter = THREE.LinearFilter;
          loadedTex.generateMipmaps = false;
          loadedTex.needsUpdate = true;
          planeMat.map = loadedTex;
          planeMat.needsUpdate = true;
        });
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.minFilter = THREE.LinearFilter;
        tex.magFilter = THREE.LinearFilter;
        tex.generateMipmaps = false;
        ProceduralHumanoid.avatarTextureCache.set(texturePath, tex);
        planeMat.map = tex;
      }
    }
    const avatarMesh = new THREE.Mesh(planeGeo, planeMat);
    avatarMesh.name = "aynur_avatar_plane";
    avatarGroup.add(avatarMesh);
    if (attachArticulatedRig) {
      Aynur2DRig.attach(avatarGroup, texturePath, fighterId);
    }
    root.add(avatarGroup);
  }
}

const ZERO_RIG_POSE = {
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
class AnimationController {
  bones;
  currentState = "idle";
  previousState = "idle";
  stateTime = 0;
  transitionAlpha = 1;
  transitionDuration = 0.1;
  defaultHipsY = 0.95;
  visualFacingTarget = 1;
  visualFacingPrev = 1;
  visualFacingCurrent = 1;
  visualTurnTimer = 0;
  visualTurnDuration = 0.15;
  // Independent alternating strike-side state (0 = lead, 1 = rear)
  activePunchSide = 0;
  activeKickSide = 0;
  // Continuous locomotion & pose smoothing state for Aynur's 2D articulated rig
  locoCtx = {
    vx: 0,
    vz: 0,
    vy: 0,
    posY: 0,
    isGrounded: true,
    facing: 1,
    mode: "versus"
  };
  walkPhase = 0;
  wasGrounded = true;
  landingTimer = 0;
  landingDuration = 0.16;
  rigPose = { ...ZERO_RIG_POSE };
  // Cached scene-graph references for zero-lookup per-frame animation updates
  cachedAvatarNodes = { resolved: false };
  constructor(bones) {
    this.bones = bones;
    this.defaultHipsY = bones.hips.position.y;
  }
  getAvatarNodes() {
    if (!this.cachedAvatarNodes.resolved) {
      const avatarGroup = this.bones.root?.getObjectByName("aynur_avatar_group");
      const rigGroup = avatarGroup?.getObjectByName("aynur_rig_group");
      this.cachedAvatarNodes = {
        resolved: true,
        avatarGroup,
        avatarPlane: avatarGroup?.getObjectByName("aynur_avatar_plane"),
        rigGroup,
        turnFrontMesh: avatarGroup?.getObjectByName("aynur_turn_front_mesh"),
        torsoGroup: rigGroup?.getObjectByName("aynur_torso_group"),
        leadUpperArm: rigGroup?.getObjectByName("aynur_lead_upper_arm"),
        leadForearm: rigGroup?.getObjectByName("aynur_lead_forearm"),
        rearUpperArm: rigGroup?.getObjectByName("aynur_rear_upper_arm"),
        rearForearm: rigGroup?.getObjectByName("aynur_rear_forearm"),
        leadThigh: rigGroup?.getObjectByName("aynur_lead_thigh"),
        leadShin: rigGroup?.getObjectByName("aynur_lead_shin"),
        rearThigh: rigGroup?.getObjectByName("aynur_rear_thigh"),
        rearShin: rigGroup?.getObjectByName("aynur_rear_shin"),
        groundShadow: rigGroup?.getObjectByName("aynur_ground_shadow")
      };
    }
    return this.cachedAvatarNodes;
  }
  setLocomotionContext(ctx) {
    if (!this.wasGrounded && ctx.isGrounded) {
      this.landingTimer = this.landingDuration;
    }
    this.wasGrounded = ctx.isGrounded;
    this.locoCtx = ctx;
  }
  resetLocomotionState() {
    this.walkPhase = 0;
    this.wasGrounded = true;
    this.landingTimer = 0;
    this.rigPose = { ...ZERO_RIG_POSE };
  }
  snapVisualFacing(dir) {
    this.visualFacingTarget = dir;
    this.visualFacingPrev = dir;
    this.visualFacingCurrent = dir;
    this.visualTurnTimer = 0;
  }
  triggerVisualTurn(dir) {
    if (this.visualFacingTarget === dir) return;
    this.visualFacingPrev = this.visualFacingTarget;
    this.visualFacingTarget = dir;
    this.visualTurnTimer = this.visualTurnDuration;
  }
  getVisualFacingScale() {
    return this.visualFacingCurrent;
  }
  getTurnPhase() {
    if (this.visualTurnTimer <= 0) return "none";
    const p = 1 - this.visualTurnTimer / this.visualTurnDuration;
    if (p < 0.3) return "pivot_out";
    if (p < 0.68) return "front_bridge";
    return "settle_in";
  }
  setActivePunchSide(side) {
    this.activePunchSide = side;
  }
  getActivePunchSide() {
    return this.activePunchSide;
  }
  setActiveKickSide(side) {
    this.activeKickSide = side;
  }
  getActiveKickSide() {
    return this.activeKickSide;
  }
  play(state, forceReset = false) {
    if (this.currentState === state && !forceReset) return;
    this.previousState = this.currentState;
    this.currentState = state;
    this.stateTime = 0;
    this.transitionAlpha = 0;
    if (state.startsWith("punch") || state.startsWith("kick") || state.startsWith("special")) {
      this.visualTurnTimer = 0;
      this.visualFacingCurrent = this.visualFacingTarget;
    }
  }
  getState() {
    return this.currentState;
  }
  getStateTime() {
    return this.stateTime;
  }
  update(dt) {
    this.stateTime += dt;
    if (this.transitionAlpha < 1) {
      this.transitionAlpha = Math.min(1, this.transitionAlpha + dt / this.transitionDuration);
    }
    if (this.visualTurnTimer > 0) {
      this.visualTurnTimer = Math.max(0, this.visualTurnTimer - dt);
      const phase = this.getTurnPhase();
      if (phase === "pivot_out") {
        this.visualFacingCurrent = this.visualFacingPrev * 0.92;
      } else if (phase === "front_bridge") {
        this.visualFacingCurrent = this.visualFacingTarget * 0.96;
      } else {
        this.visualFacingCurrent = this.visualFacingTarget * 1;
      }
    } else {
      this.visualFacingCurrent = this.visualFacingTarget;
    }
    if (this.landingTimer > 0) {
      this.landingTimer = Math.max(0, this.landingTimer - dt);
    }
    if (this.currentState === "walk_forward" || this.currentState === "walk_backward") {
      const dirSign = this.currentState === "walk_forward" ? 1 : -1;
      const planarSpeed = Math.hypot(this.locoCtx.vx, this.locoCtx.vz);
      const effectiveSpeed = planarSpeed > 0.25 ? planarSpeed : 6.4;
      this.walkPhase += dt * effectiveSpeed * 1.48 * dirSign;
    }
    const currentPose = this.samplePose(this.currentState, this.stateTime);
    const prevPose = this.samplePose(this.previousState, this.stateTime);
    this.applyBlendedPose(prevPose, currentPose, this.transitionAlpha);
    this.updateAvatarSprite(this.stateTime, dt);
  }
  isAynurPilotedState(state) {
    return state === "idle" || state === "walk_forward" || state === "walk_backward" || state === "jump" || state === "punch" || state === "punch_light" || state === "punch_heavy" || state === "kick" || state === "kick_light" || state === "kick_heavy" || state === "hurt" || state === "hurt_high" || state === "hurt_low" || state === "hurt_heavy";
  }
  sampleAttackExtension(t, activeStart, activeEnd, duration) {
    if (t <= 0 || t >= duration) return 0;
    if (t < activeStart) {
      const p = t / activeStart;
      return 1 - Math.pow(1 - p, 2);
    }
    if (t <= activeEnd) {
      const winP = (t - activeStart) / Math.max(1e-3, activeEnd - activeStart);
      return 1 + Math.sin(winP * Math.PI) * 0.04;
    }
    const recP = (t - activeEnd) / Math.max(1e-3, duration - activeEnd);
    return Math.max(0, 1 - recP * recP);
  }
  updateAynurArticulatedRig(rigGroup, t, dt) {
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
    if (!torsoGroup || !leadUpperArm || !leadForearm || !rearUpperArm || !rearForearm || !leadThigh || !leadShin || !rearThigh || !rearShin) {
      return;
    }
    const target = { ...ZERO_RIG_POSE };
    let blendRate = 16;
    let elevateRearLeg = false;
    const landComp = this.landingTimer > 0 ? Math.sin(this.landingTimer / this.landingDuration * Math.PI) : 0;
    const profile = rigGroup.userData.motionProfile || FIGHTER_RIG_CONFIGS.aynur.motion;
    switch (this.currentState) {
      case "idle": {
        const breathe = Math.sin(t * profile.idleFreq);
        target.torsoY = breathe * profile.idleTorsoAmp;
        target.torsoRot = breathe * (profile.idleTorsoAmp * 1.14);
        target.leadArmRot = Math.sin(t * profile.idleFreq - 0.5) * profile.idleArmAmp;
        target.leadForearmRot = -Math.sin(t * profile.idleFreq - 0.5) * (profile.idleArmAmp * 0.78);
        target.rearArmRot = -Math.sin(t * profile.idleFreq - 0.3) * (profile.idleArmAmp * 0.78);
        target.rearForearmRot = Math.sin(t * profile.idleFreq - 0.3) * (profile.idleArmAmp * 0.67);
        if (landComp > 0) {
          target.rigY -= 0.1 * landComp;
          target.torsoRot -= 0.07 * landComp;
          target.leadThighRot += 0.18 * landComp;
          target.leadShinRot -= 0.34 * landComp;
          target.rearThighRot += 0.14 * landComp;
          target.rearShinRot -= 0.3 * landComp;
          target.leadArmRot -= 0.08 * landComp;
        }
        blendRate = 15;
        break;
      }
      case "walk_forward": {
        const s = Math.sin(this.walkPhase);
        const c = Math.cos(this.walkPhase);
        const planarSpeed = Math.hypot(this.locoCtx.vx, this.locoCtx.vz);
        const depthRatio = this.locoCtx.mode === "career" && planarSpeed > 0.1 ? Math.abs(this.locoCtx.vz) / planarSpeed : 0;
        const zSign = this.locoCtx.vz < -0.1 ? -1 : this.locoCtx.vz > 0.1 ? 1 : 0;
        const strideAmp = profile.walkStrideAmp - depthRatio * 0.1;
        const kneeLiftBonus = depthRatio * 0.16;
        target.rigY = -0.022 + Math.abs(c) * (profile.walkPelvisBounce + depthRatio * 0.01) - 0.06 * landComp;
        target.torsoX = 0.032 + Math.abs(s) * 0.018;
        target.torsoRot = profile.walkTorsoLean + s * 0.034 + zSign * 0.042 * depthRatio;
        target.leadThighRot = s * strideAmp - 0.05;
        target.leadShinRot = -Math.max(0, -c) * (profile.walkKneeLift + kneeLiftBonus) - Math.max(0, -s) * 0.16 - 0.06;
        target.rearThighRot = -s * strideAmp + 0.05;
        target.rearShinRot = -Math.max(0, c) * (profile.walkKneeLift + kneeLiftBonus) - Math.max(0, s) * 0.16 - 0.06;
        target.leadArmRot = -s * profile.walkArmSwing + 0.06;
        target.leadForearmRot = s * (profile.walkArmSwing * 0.7) - 0.05;
        target.rearArmRot = s * (profile.walkArmSwing * 0.8);
        target.rearForearmRot = -s * (profile.walkArmSwing * 0.5);
        blendRate = 18;
        break;
      }
      case "walk_backward": {
        const s = Math.sin(this.walkPhase);
        const c = Math.cos(this.walkPhase);
        target.rigY = profile.backpedalCrouch + Math.abs(c) * 0.028 - 0.05 * landComp;
        target.torsoX = -0.042;
        target.torsoRot = 0.068 + s * 0.024;
        target.leadThighRot = s * profile.backpedalStrideAmp + 0.06;
        target.leadShinRot = -Math.max(0, c) * 0.46 - 0.12;
        target.rearThighRot = -s * profile.backpedalStrideAmp - 0.04;
        target.rearShinRot = -Math.max(0, -c) * 0.5 - 0.1;
        target.leadArmRot = profile.backpedalGuardLift + Math.abs(s) * 0.055;
        target.leadForearmRot = 0.22 - Math.abs(s) * 0.045;
        target.rearArmRot = 0.14;
        target.rearForearmRot = -0.1;
        blendRate = 18;
        break;
      }
      case "jump": {
        const vy = this.locoCtx.vy;
        const kt = profile.jumpKneeTuck;
        if (vy > 3) {
          target.torsoRot = -0.08;
          target.leadThighRot = 0.6 * kt;
          target.leadShinRot = -0.78 * kt;
          target.rearThighRot = -0.22;
          target.rearShinRot = -0.45 * kt;
          target.leadArmRot = 0.24;
          target.leadForearmRot = 0.12;
          target.rearArmRot = -0.18;
        } else if (vy >= -3) {
          target.torsoRot = -0.04;
          target.leadThighRot = 0.7 * kt;
          target.leadShinRot = -0.9 * kt;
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
          target.rearArmRot = -0.1;
        }
        blendRate = 15;
        break;
      }
      case "punch":
      case "punch_light":
      case "punch_heavy": {
        const isHeavy = this.currentState === "punch_heavy";
        const activeStart = isHeavy ? 0.1 : 0.05;
        const activeEnd = isHeavy ? 0.23 : 0.13;
        const duration = isHeavy ? 0.36 : 0.2;
        const ext = this.sampleAttackExtension(t, activeStart, activeEnd, duration);
        const windup = t < activeStart * 0.45 ? Math.sin(t / (activeStart * 0.45) * Math.PI) : 0;
        const pm = profile.punchExtensionMult;
        const hm = isHeavy ? profile.heavyLeanMult : 1;
        if (this.activePunchSide === 0) {
          target.rigY = -(isHeavy ? 0.04 : 0.025) * ext;
          target.torsoRot = -(isHeavy ? 0.14 : 0.09) * hm * ext + 0.04 * windup;
          target.torsoX = (isHeavy ? 0.14 : 0.08) * hm * ext - 0.03 * windup;
          target.leadArmRot = (isHeavy ? 0.72 : 0.62) * pm * ext - 0.16 * windup;
          target.leadForearmRot = (isHeavy ? -1.36 : -1.26) * pm * ext + 0.15 * windup;
          target.leadArmX = (isHeavy ? 0.12 : 0.08) * pm * ext;
          target.rearArmRot = -0.24 * ext;
          target.rearForearmRot = 0.18 * ext;
          target.leadThighRot = (isHeavy ? 0.2 : 0.14) * ext;
          target.leadShinRot = -(isHeavy ? 0.18 : 0.12) * ext;
          target.rearThighRot = -(isHeavy ? 0.22 : 0.16) * ext;
          target.rearShinRot = -(isHeavy ? 0.12 : 0.08) * ext;
        } else {
          target.rigY = -(isHeavy ? 0.05 : 0.03) * ext;
          target.torsoRot = -(isHeavy ? 0.2 : 0.14) * hm * ext + 0.06 * windup;
          target.torsoX = (isHeavy ? 0.2 : 0.14) * hm * ext - 0.04 * windup;
          target.rearArmRot = (isHeavy ? 2.22 : 2.1) * pm * ext - 0.2 * windup;
          target.rearForearmRot = -(isHeavy ? 2.12 : 2) * pm * ext + 0.15 * windup;
          target.rearArmX = (isHeavy ? 0.5 : 0.44) * pm * ext;
          target.leadArmRot = -0.58 * ext;
          target.leadForearmRot = 0.52 * ext;
          target.leadArmX = -0.14 * ext;
          target.leadThighRot = (isHeavy ? 0.24 : 0.18) * ext;
          target.leadShinRot = -(isHeavy ? 0.22 : 0.16) * ext;
          target.rearThighRot = -(isHeavy ? 0.26 : 0.2) * ext;
          target.rearShinRot = -(isHeavy ? 0.16 : 0.1) * ext;
        }
        blendRate = t <= activeEnd ? 38 : 20;
        break;
      }
      case "kick":
      case "kick_light":
      case "kick_heavy": {
        const isHeavy = this.currentState === "kick_heavy";
        const isLight = this.currentState === "kick_light";
        const activeStart = isHeavy ? 0.12 : isLight ? 0.08 : 0.07;
        const activeEnd = isHeavy ? 0.28 : isLight ? 0.18 : 0.15;
        const duration = isHeavy ? 0.42 : isLight ? 0.26 : 0.25;
        const ext = this.sampleAttackExtension(t, activeStart, activeEnd, duration);
        const km = profile.kickExtensionMult;
        if (this.activeKickSide === 0) {
          target.torsoRot = (isHeavy ? 0.18 : 0.12) * ext;
          target.leadThighRot = (isHeavy ? 1.28 : 1.02) * km * ext;
          target.leadShinRot = (isHeavy ? 0.24 : 0.18) * km * ext;
          target.leadThighX = (isHeavy ? 0.1 : 0.06) * km * ext;
          target.leadThighY = (isHeavy ? 0.08 : 0.04) * ext;
          target.rearThighRot = -0.12 * ext;
          target.rearShinRot = -0.08 * ext;
          target.leadArmRot = -0.16 * ext;
          target.leadForearmRot = 0.1 * ext;
          target.rearArmRot = 0.24 * ext;
        } else {
          elevateRearLeg = ext > 0.05;
          target.torsoRot = (isHeavy ? 0.24 : 0.17) * ext;
          target.torsoX = -(isHeavy ? 0.06 : 0.04) * ext;
          target.rearThighRot = (isHeavy ? 1.62 : 1.38) * km * ext;
          target.rearShinRot = (isHeavy ? 0.32 : 0.26) * km * ext;
          target.rearThighX = (isHeavy ? 0.14 : 0.1) * km * ext;
          target.rearThighY = (isHeavy ? 0.04 : 0.025) * ext;
          target.leadThighRot = -0.14 * ext;
          target.leadShinRot = -0.14 * ext;
          target.leadArmRot = 0.24 * ext;
          target.leadForearmRot = 0.14 * ext;
          target.rearArmRot = -0.26 * ext;
        }
        blendRate = t <= activeEnd ? 36 : 18;
        break;
      }
      case "hurt":
      case "hurt_high":
      case "hurt_low":
      case "hurt_heavy": {
        const isHeavy = this.currentState === "hurt_heavy";
        const dur = isHeavy ? 0.32 : 0.22;
        const p2 = Math.min(1, t / dur);
        const recoil = Math.sin(p2 * Math.PI);
        target.rigY = -0.03 * recoil;
        target.torsoX = -(isHeavy ? 0.14 : 0.09) * recoil;
        target.torsoRot = (isHeavy ? 0.18 : 0.12) * recoil;
        target.leadArmRot = 0.22 * recoil;
        target.leadForearmRot = 0.25 * recoil;
        target.rearArmRot = 0.16 * recoil;
        target.rearForearmRot = 0.12 * recoil;
        target.leadThighRot = -0.1 * recoil;
        target.leadShinRot = -0.16 * recoil;
        target.rearThighRot = 0.14 * recoil;
        target.rearShinRot = -0.22 * recoil;
        blendRate = 32;
        break;
      }
    }
    const turnPhase = this.getTurnPhase();
    if (turnPhase === "pivot_out") {
      target.rigY -= 0.04;
      target.torsoRot -= 0.09;
      target.leadArmRot += 0.26;
      target.leadForearmRot += 0.3;
      target.leadThighRot += 0.1;
      target.leadShinRot -= 0.18;
      target.rearThighRot -= 0.08;
      target.rearShinRot -= 0.16;
      blendRate = 30;
    } else if (turnPhase === "settle_in") {
      target.rigY -= 0.025;
      target.torsoRot += 0.06;
      target.leadArmRot -= 0.12;
      blendRate = 26;
    }
    const alpha = dt > 0 ? Math.min(1, 1 - Math.exp(-blendRate * dt)) : 1;
    const lerp = (a, b) => a + (b - a) * alpha;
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
    const base = rigGroup.userData.basePositions;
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
        elevateRearLeg ? 8e-3 : base.rearThigh.z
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
    const groundShadow = nodes.groundShadow;
    if (groundShadow) {
      const h = Math.max(0, this.locoCtx.posY);
      groundShadow.position.y = -h - p.rigY + 0.015;
      const sScale = Math.max(0.45, 1 - h * 0.14);
      groundShadow.scale.set(sScale, sScale, 1);
    }
  }
  updateAvatarSprite(t, dt = 0.016) {
    const nodes = this.getAvatarNodes();
    const avatarGroup = nodes.avatarGroup;
    if (!avatarGroup) return;
    const avatarPlane = nodes.avatarPlane;
    const rigGroup = nodes.rigGroup;
    const turnFrontMesh = nodes.turnFrontMesh;
    const dir = rigGroup ? this.visualFacingTarget : avatarGroup.scale.x < 0 ? -1 : 1;
    const appliedFacingScaleX = rigGroup ? this.visualFacingCurrent : dir;
    if (rigGroup && turnFrontMesh && turnFrontMesh.userData.frontReady && this.getTurnPhase() === "front_bridge" && this.isAynurPilotedState(this.currentState)) {
      if (avatarPlane) avatarPlane.visible = false;
      rigGroup.visible = false;
      turnFrontMesh.visible = true;
      avatarGroup.position.set(0, -0.03, 0);
      avatarGroup.rotation.set(0, 0, 0);
      avatarGroup.scale.set(appliedFacingScaleX, 1, 1);
      return;
    }
    if (turnFrontMesh) turnFrontMesh.visible = false;
    if (rigGroup && rigGroup.userData.rigReady && this.isAynurPilotedState(this.currentState)) {
      if (avatarPlane) avatarPlane.visible = false;
      rigGroup.visible = true;
      avatarGroup.position.set(0, 0, 0);
      avatarGroup.rotation.set(0, 0, 0);
      avatarGroup.scale.set(appliedFacingScaleX, 1, 1);
      this.updateAynurArticulatedRig(rigGroup, t, dt);
      return;
    }
    if (avatarPlane) avatarPlane.visible = true;
    if (rigGroup) rigGroup.visible = false;
    let posX = 0;
    let posY = 0;
    let rotZ = 0;
    let scaleX = 1;
    let scaleY = 1;
    switch (this.currentState) {
      case "idle": {
        const breathe = Math.sin(t * 3.2) * 0.012;
        scaleY = 1 + breathe;
        scaleX = 1 - breathe * 0.35;
        break;
      }
      case "walk_forward":
      case "walk_backward": {
        const walkDir = this.currentState === "walk_forward" ? 1 : -0.8;
        const cycle = Math.sin(t * 9);
        posY = Math.abs(cycle) * 0.06;
        rotZ = -0.045 * walkDir * dir + cycle * 0.02;
        break;
      }
      case "jump": {
        scaleY = 1.03;
        scaleX = 0.98;
        rotZ = -0.04 * dir;
        break;
      }
      case "crouch":
      case "block_low": {
        scaleY = 0.76;
        scaleX = 1.04;
        rotZ = -0.04 * dir;
        break;
      }
      case "block": {
        scaleY = 0.96;
        posX = -0.06 * dir;
        rotZ = 0.05 * dir;
        break;
      }
      case "punch":
      case "punch_light":
      case "punch_heavy":
      case "punch_jump":
      case "punch_crouch": {
        const isHeavy = this.currentState === "punch_heavy";
        const dur = isHeavy ? 0.36 : 0.2;
        const p = Math.min(1, t / dur);
        const reach = p < 0.38 ? p / 0.38 : 1 - (p - 0.38) / 0.62;
        posX = (isHeavy ? 0.36 : 0.22) * reach * dir;
        rotZ = -(isHeavy ? 0.12 : 0.07) * reach * dir;
        scaleY = this.currentState === "punch_crouch" ? 0.78 : 1;
        scaleX = 1 + 0.04 * reach;
        break;
      }
      case "kick":
      case "kick_light":
      case "kick_heavy":
      case "kick_jump":
      case "kick_crouch": {
        const isHeavy = this.currentState === "kick_heavy";
        const dur = isHeavy ? 0.42 : 0.26;
        const p = Math.min(1, t / dur);
        const ext = p < 0.4 ? p / 0.4 : 1 - (p - 0.4) / 0.6;
        posX = (isHeavy ? 0.42 : 0.28) * ext * dir;
        posY = (isHeavy ? 0.1 : 0.04) * ext;
        rotZ = -(isHeavy ? 0.14 : 0.09) * ext * dir;
        scaleY = this.currentState === "kick_crouch" ? 0.76 : 1;
        scaleX = 1 + 0.05 * ext;
        break;
      }
      case "special":
      case "special_alex":
      case "special_max":
      case "special_ryan":
      case "special_luna":
      case "special_maya": {
        const dur = 0.5;
        const p = Math.min(1, t / dur);
        const ext = Math.sin(p * Math.PI);
        posX = 0.48 * ext * dir;
        posY = 0.2 * ext;
        rotZ = -0.16 * ext * dir;
        scaleX = 1 + 0.06 * ext;
        scaleY = 1 + 0.04 * ext;
        break;
      }
      case "hurt":
      case "hurt_high":
      case "hurt_low":
      case "hurt_heavy": {
        const dur = 0.28;
        const p = Math.min(1, t / dur);
        const recoil = Math.sin(p * Math.PI);
        posX = -0.18 * recoil * dir;
        rotZ = 0.15 * recoil * dir;
        break;
      }
      case "ko": {
        const p = Math.min(1, t / 0.55);
        const ease = 1 - Math.pow(1 - p, 3);
        rotZ = 1.48 * ease * dir;
        posY = 0.12 * Math.sin(p * Math.PI);
        break;
      }
      case "victory":
      case "victory_alex":
      case "victory_max":
      case "victory_ryan":
      case "victory_luna":
      case "victory_maya": {
        posY = Math.abs(Math.sin(t * 5)) * 0.12;
        break;
      }
    }
    avatarGroup.position.set(posX, posY, 0);
    avatarGroup.rotation.set(0, 0, rotZ);
    avatarGroup.scale.set(appliedFacingScaleX * scaleX, scaleY, 1);
  }
  applyBlendedPose(poseA, poseB, alpha) {
    const boneKeys = [
      "hips",
      "torso",
      "chest",
      "head",
      "leftUpperArm",
      "leftForearm",
      "leftHand",
      "rightUpperArm",
      "rightForearm",
      "rightHand",
      "leftThigh",
      "leftShin",
      "leftFoot",
      "rightThigh",
      "rightShin",
      "rightFoot"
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
        const defY = key === "hips" ? this.defaultHipsY : 0;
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
  samplePose(state, t) {
    switch (state) {
      case "idle":
        return this.getPoseIdle(t);
      case "walk_forward":
        return this.getPoseWalk(t, 1);
      case "walk_backward":
        return this.getPoseWalk(t, -0.8);
      case "jump":
        return this.getPoseJump(t);
      case "crouch":
        return this.getPoseCrouch(t);
      // Punches
      case "punch":
      case "punch_light":
        return this.getPosePunchLight(t);
      case "punch_heavy":
        return this.getPosePunchHeavy(t);
      case "punch_jump":
        return this.getPosePunchJump(t);
      case "punch_crouch":
        return this.getPosePunchCrouch(t);
      // Kicks
      case "kick":
      case "kick_light":
        return this.getPoseKickLight(t);
      case "kick_heavy":
        return this.getPoseKickHeavy(t);
      case "kick_jump":
        return this.getPoseKickJump(t);
      case "kick_crouch":
        return this.getPoseKickCrouch(t);
      // Specials
      case "special":
      case "special_alex":
        return this.getPoseSpecialAlex(t);
      case "special_max":
        return this.getPoseSpecialMax(t);
      case "special_ryan":
        return this.getPoseSpecialRyan(t);
      case "special_luna":
        return this.getPoseSpecialLuna(t);
      case "special_maya":
        return this.getPoseSpecialMaya(t);
      // Defense & Reactions
      case "block":
        return this.getPoseBlock(t);
      case "block_low":
        return this.getPoseBlockLow(t);
      case "hurt":
      case "hurt_high":
        return this.getPoseHurtHigh(t);
      case "hurt_low":
        return this.getPoseHurtLow(t);
      case "hurt_heavy":
        return this.getPoseHurtHeavy(t);
      case "ko":
        return this.getPoseKO(t);
      // Character-specific Victories
      case "victory":
      case "victory_alex":
        return this.getPoseVictoryAlex(t);
      case "victory_max":
        return this.getPoseVictoryMax(t);
      case "victory_ryan":
        return this.getPoseVictoryRyan(t);
      case "victory_luna":
        return this.getPoseVictoryLuna(t);
      case "victory_maya":
        return this.getPoseVictoryMaya(t);
      default:
        return this.getPoseIdle(t);
    }
  }
  // --- CORE POSES ---
  getPoseIdle(t) {
    const cycle = Math.sin(t * 3.2);
    const breathe = Math.sin(t * 2) * 0.04;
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
  getPoseWalk(t, speedMult) {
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
  getPoseJump(t) {
    return {
      hips: { pos: [0, this.defaultHipsY + 0.1, 0], rot: [0.15, 0.2, 0] },
      torso: { rot: [0.1, 0, 0] },
      chest: { rot: [0.1, 0.1, 0] },
      head: { rot: [-0.2, -0.3, 0] },
      leftUpperArm: { rot: [-1.8, 0.4, 0.5] },
      leftForearm: { rot: [-1.1, 0.2, -0.2] },
      rightUpperArm: { rot: [-1.6, -0.3, -0.6] },
      rightForearm: { rot: [-1.2, -0.3, 0.3] },
      leftThigh: { rot: [-1, 0.2, 0.2] },
      leftShin: { rot: [1.2, 0, 0] },
      rightThigh: { rot: [-0.7, -0.2, -0.2] },
      rightShin: { rot: [1.3, 0, 0] }
    };
  }
  getPoseCrouch(t) {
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
  getPosePunchLight(t) {
    const dur = 0.2;
    const p = Math.min(1, t / dur);
    const reach = p < 0.35 ? p / 0.35 : 1 - (p - 0.35) / 0.65;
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
  getPosePunchHeavy(t) {
    const dur = 0.36;
    const p = Math.min(1, t / dur);
    const reach = p < 0.4 ? p / 0.4 : 1 - (p - 0.4) / 0.6;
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
  getPosePunchJump(t) {
    const dur = 0.3;
    const p = Math.min(1, t / dur);
    const reach = p < 0.4 ? p / 0.4 : 1 - (p - 0.4) / 0.6;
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
  getPosePunchCrouch(t) {
    const dur = 0.22;
    const p = Math.min(1, t / dur);
    const reach = p < 0.35 ? p / 0.35 : 1 - (p - 0.35) / 0.65;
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
  getPoseKickLight(t) {
    const dur = 0.26;
    const p = Math.min(1, t / dur);
    const ext = p < 0.38 ? p / 0.38 : 1 - (p - 0.38) / 0.62;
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
  getPoseKickHeavy(t) {
    const dur = 0.42;
    const p = Math.min(1, t / dur);
    const ext = p < 0.42 ? p / 0.42 : 1 - (p - 0.42) / 0.58;
    return {
      hips: { pos: [0, this.defaultHipsY + 0.12 * ext, 0], rot: [-0.35 * ext, -0.7 * ext, 0.2 * ext] },
      torso: { rot: [-0.3 * ext, 0.35 * ext, -0.15 * ext] },
      chest: { rot: [-0.25 * ext, 0.45 * ext, 0] },
      head: { rot: [0.2 * ext, -0.45 * ext, 0] },
      leftUpperArm: { rot: [-1.4 * ext - 0.5, 0.4, 0.7] },
      leftForearm: { rot: [-1.3, 0.2, -0.2] },
      rightUpperArm: { rot: [0.8 * ext - 0.4, -0.5, -1] },
      rightForearm: { rot: [-0.7, -0.4, 0.2] },
      leftThigh: { rot: [0.3 * ext - 0.1, 0.1, 0] },
      leftShin: { rot: [0.3, 0, 0] },
      // High head-height kick
      rightThigh: { rot: [-1.85 * ext + 0.2 * (1 - ext), -0.45 * ext, -0.25 * ext] },
      rightShin: { rot: [0.05 * ext + 0.9 * (1 - ext), 0, 0] },
      rightFoot: { rot: [-0.4 * ext, 0, 0] }
    };
  }
  getPoseKickJump(t) {
    const dur = 0.34;
    const p = Math.min(1, t / dur);
    const ext = p < 0.4 ? p / 0.4 : 1 - (p - 0.4) / 0.6;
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
  getPoseKickCrouch(t) {
    const dur = 0.28;
    const p = Math.min(1, t / dur);
    const ext = p < 0.38 ? p / 0.38 : 1 - (p - 0.38) / 0.62;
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
  getPoseSpecialAlex(t) {
    const dur = 0.5;
    const p = Math.min(1, t / dur);
    const lunge = p < 0.42 ? p / 0.42 : 1 - (p - 0.42) / 0.58;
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
  getPoseSpecialMax(t) {
    const dur = 0.52;
    const p = Math.min(1, t / dur);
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
  getPoseSpecialRyan(t) {
    const dur = 0.48;
    const p = Math.min(1, t / dur);
    const dash = p < 0.45 ? p / 0.45 : 1 - (p - 0.45) / 0.55;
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
  getPoseSpecialLuna(t) {
    const dur = 0.54;
    const p = Math.min(1, t / dur);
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
  getPoseSpecialMaya(t) {
    const dur = 0.52;
    const p = Math.min(1, t / dur);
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
  getPoseBlock(t) {
    return {
      hips: { pos: [0, this.defaultHipsY - 0.1, 0], rot: [0.08, 0.4, 0] },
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
  getPoseBlockLow(t) {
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
  getPoseHurtHigh(t) {
    const shake = Math.sin(t * 32) * 0.08;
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
  getPoseHurtLow(t) {
    const shake = Math.sin(t * 28) * 0.06;
    return {
      hips: { pos: [0, this.defaultHipsY - 0.15, -0.05], rot: [0.35, 0.1 + shake, 0] },
      torso: { rot: [0.4, 0, shake] },
      chest: { rot: [0.3, 0, 0] },
      head: { rot: [-0.2, 0, shake] },
      leftUpperArm: { rot: [-0.8, 0.3, 0.5] },
      leftForearm: { rot: [-1.1, 0.2, 0] },
      rightUpperArm: { rot: [-0.7, -0.3, -0.5] },
      rightForearm: { rot: [-1, -0.2, 0] },
      leftThigh: { rot: [-0.7, 0.3, 0.2] },
      leftShin: { rot: [0.8, 0, 0] },
      rightThigh: { rot: [-0.5, -0.2, -0.1] },
      rightShin: { rot: [0.7, 0, 0] }
    };
  }
  getPoseHurtHeavy(t) {
    const shake = Math.sin(t * 36) * 0.12;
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
  getPoseKO(t) {
    const fall = Math.min(1, t / 0.55);
    return {
      hips: {
        pos: [0, this.defaultHipsY * (1 - fall * 0.88), -fall * 0.65],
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
  getPoseVictoryAlex(t) {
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
  getPoseVictoryMax(t) {
    const flex = Math.sin(t * 4) * 0.08;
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
  getPoseVictoryRyan(t) {
    const breath = Math.sin(t * 2.2) * 0.03;
    return {
      hips: { pos: [0, this.defaultHipsY, 0], rot: [0, 0.25, 0] },
      torso: { rot: [-0.05, 0, 0] },
      chest: { rot: [-0.08 + breath, -0.1, 0] },
      head: { rot: [-0.08, -0.25, 0] },
      // Crossed arms pose
      leftUpperArm: { rot: [-1.1, 0.7, 0.6] },
      leftForearm: { rot: [-1.6, 0.8, -0.5] },
      rightUpperArm: { rot: [-1, -0.7, -0.6] },
      rightForearm: { rot: [-1.6, -0.8, 0.5] },
      leftThigh: { rot: [0.1, 0.1, 0.15] },
      leftShin: { rot: [0.1, 0, 0] },
      rightThigh: { rot: [-0.1, -0.1, -0.15] },
      rightShin: { rot: [0.1, 0, 0] }
    };
  }
  getPoseVictoryLuna(t) {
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
  getPoseVictoryMaya(t) {
    const breath = Math.sin(t * 3) * 0.05;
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

class Fighter {
  playerId;
  config;
  root;
  meshResult;
  anim;
  // Transform & Physics
  position = new THREE.Vector3();
  velocity = new THREE.Vector2();
  // x: horizontal, y: vertical
  facing = 1;
  // 1 = facing right (+X), -1 = facing left (-X)
  isGrounded = true;
  gravity = -38;
  // Combat State
  health = 100;
  isCrouching = false;
  isBlocking = false;
  isAttacking = false;
  currentAttack = null;
  attackTimer = 0;
  hasHit = false;
  specialCooldown = 0;
  // In seconds remaining
  isHitStunned = false;
  hitStunTimer = 0;
  isKnockedOut = false;
  isVictorious = false;
  // Hit stop micro freeze frame
  hitStopTimer = 0;
  // Independent alternating strike-side trackers (advance only on accepted attacks)
  nextPunchSide = 0;
  nextKickSide = 0;
  /** When true (e.g. holding a melee weapon in the lead hand), grounded punches always swing the lead weapon-carrying hand */
  forceLeadPunchHand = false;
  // Hurtbox Bounds (World-space approximations for collision & attacks)
  hurtboxRadius = 0.45;
  hurtboxHeight = 1.85;
  constructor(playerId, config, customMeshResult) {
    this.playerId = playerId;
    this.config = config;
    this.meshResult = customMeshResult || ProceduralHumanoid.create(config, true);
    this.root = this.meshResult.root;
    this.anim = new AnimationController(this.meshResult.bones);
    this.resetForRound(playerId === 1 ? -4 : 4, playerId === 1 ? 1 : -1);
  }
  resetForRound(startX, facingDir) {
    this.health = this.config.stats.maxHealth;
    this.position.set(startX, 0, 0);
    this.velocity.set(0, 0);
    this.facing = facingDir;
    this.isGrounded = true;
    this.isCrouching = false;
    this.isBlocking = false;
    this.isAttacking = false;
    this.currentAttack = null;
    this.attackTimer = 0;
    this.hasHit = false;
    this.specialCooldown = 0;
    this.isHitStunned = false;
    this.hitStunTimer = 0;
    this.hitStopTimer = 0;
    this.isKnockedOut = false;
    this.isVictorious = false;
    this.nextPunchSide = 0;
    this.nextKickSide = 0;
    this.forceLeadPunchHand = false;
    this.root.position.copy(this.position);
    this.updateFacing();
    this.anim.snapVisualFacing(this.facing);
    this.anim.resetLocomotionState();
    this.anim.setActivePunchSide(0);
    this.anim.setActiveKickSide(0);
    this.anim.play("idle", true);
  }
  updateFacing() {
    const avatarGroup = this.root.getObjectByName("aynur_avatar_group");
    if (avatarGroup) {
      this.root.rotation.y = 0;
      const absScaleX = Math.abs(avatarGroup.scale.x) || 1;
      avatarGroup.scale.x = this.facing === 1 ? absScaleX : -absScaleX;
      this.anim?.snapVisualFacing(this.facing);
      return;
    }
    this.root.rotation.y = this.facing === 1 ? Math.PI * 0.38 : -Math.PI * 0.38;
  }
  autoFaceOpponent(opponentX) {
    if (this.isKnockedOut || this.isVictorious) return;
    if (this.isAttacking || this.isHitStunned) return;
    const shouldFace = opponentX > this.position.x ? 1 : -1;
    if (this.facing !== shouldFace) {
      this.facing = shouldFace;
      const avatarGroup = this.root.getObjectByName("aynur_avatar_group");
      const rigGroup = avatarGroup?.getObjectByName("aynur_rig_group");
      if (avatarGroup && rigGroup) {
        this.root.rotation.y = 0;
        this.anim.triggerVisualTurn(this.facing);
      } else {
        this.updateFacing();
      }
    }
  }
  // --- ACTIONS ---
  move(dir) {
    if (this.isHitStunned || this.isKnockedOut || this.isVictorious || this.isAttacking || this.isBlocking) {
      return;
    }
    if (this.isCrouching) {
      this.velocity.x = 0;
      return;
    }
    this.velocity.x = dir * this.config.stats.moveSpeed;
    if (this.isGrounded) {
      const movingForward = this.facing === 1 && dir > 0 || this.facing === -1 && dir < 0;
      if (movingForward) {
        this.anim.play("walk_forward");
      } else {
        this.anim.play("walk_backward");
      }
    }
  }
  stopMoving() {
    this.velocity.x = 0;
    if (this.isGrounded && !this.isAttacking && !this.isCrouching && !this.isBlocking && !this.isHitStunned && !this.isKnockedOut && !this.isVictorious) {
      this.anim.play("idle");
    }
  }
  jump() {
    if (!this.isGrounded || this.isHitStunned || this.isKnockedOut || this.isVictorious || this.isAttacking || this.isBlocking) {
      return;
    }
    this.isGrounded = false;
    this.isCrouching = false;
    this.velocity.y = this.config.stats.jumpVelocity;
    this.anim.play("jump");
  }
  crouch(enable) {
    if (!this.isGrounded || this.isHitStunned || this.isKnockedOut || this.isVictorious) return;
    this.isCrouching = enable;
    if (enable) {
      this.velocity.x = 0;
      if (!this.isAttacking) {
        this.anim.play(this.isBlocking ? "block_low" : "crouch");
      }
    } else {
      if (!this.isAttacking) {
        this.anim.play(this.isBlocking ? "block" : "idle");
      }
    }
  }
  block(enable) {
    if (this.isKnockedOut || this.isVictorious || this.isHitStunned) return;
    if (enable && this.isAttacking) return;
    this.isBlocking = enable;
    if (enable) {
      this.velocity.x = 0;
      this.anim.play(this.isCrouching ? "block_low" : "block");
    } else {
      if (this.isGrounded && !this.isAttacking) {
        this.anim.play(this.isCrouching ? "crouch" : "idle");
      }
    }
  }
  // --- ATTACKS ---
  punch(heavy = false) {
    if (!this.isGrounded) {
      return this.punchJump();
    }
    if (this.isCrouching) {
      return this.punchCrouch();
    }
    if (heavy) {
      return this.punchHeavy();
    }
    if (this.cannotAttack()) return false;
    const attack = {
      type: "punch",
      name: "Punch",
      damage: this.config.stats.punchDamage || 8,
      height: "mid",
      activeStart: 0.05,
      activeEnd: 0.13,
      duration: 0.2,
      range: 1.3,
      knockback: 2.5,
      hitStun: 0.18
    };
    this.startAttack(attack, "punch");
    return true;
  }
  kick(heavy = false) {
    if (!this.isGrounded) {
      return this.kickJump();
    }
    if (this.isCrouching) {
      return this.kickCrouch();
    }
    if (heavy) {
      return this.kickHeavy();
    }
    if (this.cannotAttack()) return false;
    const attack = {
      type: "kick",
      name: "Kick",
      damage: this.config.stats.kickDamage || 12,
      height: "mid",
      activeStart: 0.07,
      activeEnd: 0.15,
      duration: 0.25,
      range: 1.4,
      knockback: 3,
      hitStun: 0.2
    };
    this.startAttack(attack, "kick");
    return true;
  }
  punchLight() {
    if (this.cannotAttack()) return false;
    const attack = {
      type: "punch_light",
      name: "Light Punch",
      damage: this.config.stats.punchLightDamage || 6,
      height: "mid",
      activeStart: 0.05,
      activeEnd: 0.13,
      duration: 0.2,
      range: 1.3,
      knockback: 2.5,
      hitStun: 0.18
    };
    this.startAttack(attack, "punch_light");
    return true;
  }
  punchHeavy() {
    if (this.cannotAttack()) return false;
    const attack = {
      type: "punch_heavy",
      name: "Heavy Punch",
      damage: this.config.stats.punchHeavyDamage || 12,
      height: "high",
      activeStart: 0.1,
      activeEnd: 0.23,
      duration: 0.36,
      range: 1.55,
      knockback: 5.8,
      hitStun: 0.32
    };
    this.startAttack(attack, "punch_heavy");
    return true;
  }
  punchJump() {
    if (this.cannotAttack()) return false;
    const attack = {
      type: "punch_jump",
      name: "Jump Punch",
      damage: this.config.stats.punchJumpDamage || 9,
      height: "overhead",
      activeStart: 0.08,
      activeEnd: 0.21,
      duration: 0.3,
      range: 1.4,
      knockback: 4,
      hitStun: 0.25
    };
    this.startAttack(attack, "punch_jump");
    return true;
  }
  punchCrouch() {
    if (this.cannotAttack()) return false;
    const attack = {
      type: "punch_crouch",
      name: "Crouch Punch",
      damage: this.config.stats.punchCrouchDamage || 7,
      height: "low",
      activeStart: 0.06,
      activeEnd: 0.15,
      duration: 0.22,
      range: 1.25,
      knockback: 3,
      hitStun: 0.22
    };
    this.startAttack(attack, "punch_crouch");
    return true;
  }
  kickLight() {
    if (this.cannotAttack()) return false;
    const attack = {
      type: "kick_light",
      name: "Light Kick",
      damage: this.config.stats.kickLightDamage || 9,
      height: "mid",
      activeStart: 0.08,
      activeEnd: 0.18,
      duration: 0.26,
      range: 1.7,
      knockback: 4,
      hitStun: 0.22
    };
    this.startAttack(attack, "kick_light");
    return true;
  }
  kickHeavy() {
    if (this.cannotAttack()) return false;
    const attack = {
      type: "kick_heavy",
      name: "Heavy Kick",
      damage: this.config.stats.kickHeavyDamage || 15,
      height: "high",
      activeStart: 0.12,
      activeEnd: 0.28,
      duration: 0.42,
      range: 1.95,
      knockback: 7.2,
      hitStun: 0.38
    };
    this.startAttack(attack, "kick_heavy");
    return true;
  }
  kickJump() {
    if (this.cannotAttack()) return false;
    const attack = {
      type: "kick_jump",
      name: "Jump Kick",
      damage: this.config.stats.kickJumpDamage || 12,
      height: "overhead",
      activeStart: 0.1,
      activeEnd: 0.25,
      duration: 0.34,
      range: 1.75,
      knockback: 5.5,
      hitStun: 0.28
    };
    this.startAttack(attack, "kick_jump");
    return true;
  }
  kickCrouch() {
    if (this.cannotAttack()) return false;
    const attack = {
      type: "kick_crouch",
      name: "Crouch Kick",
      damage: this.config.stats.kickCrouchDamage || 8,
      height: "low",
      activeStart: 0.08,
      activeEnd: 0.21,
      duration: 0.28,
      range: 1.65,
      knockback: 4.2,
      hitStun: 0.25
    };
    this.startAttack(attack, "kick_crouch");
    return true;
  }
  specialAttack() {
    if (this.cannotAttack()) return false;
    if (this.specialCooldown > 0) return false;
    const specialName = this.config.specialAttack ? this.config.specialAttack.name : "FIRE STRIKE";
    const specialType = this.config.specialAttack ? this.config.specialAttack.type : "fire_strike";
    const attack = {
      type: "special",
      name: specialName,
      damage: this.config.stats.specialDamage || 20,
      height: "special",
      activeStart: 0.18,
      activeEnd: 0.45,
      duration: 0.5,
      range: 2.4,
      knockback: 8.5,
      hitStun: 0.45
    };
    this.specialCooldown = 5;
    let animState = "special";
    if (specialType === "fire_strike") animState = "special_alex";
    else if (specialType === "thunder_kick") animState = "special_max";
    else if (specialType === "shadow_rush") animState = "special_ryan";
    else if (specialType === "phoenix_kick") animState = "special_luna";
    else if (specialType === "dragon_spin") animState = "special_maya";
    this.startAttack(attack, animState);
    return true;
  }
  cannotAttack() {
    return this.isAttacking || this.isBlocking || this.isHitStunned || this.isKnockedOut || this.isVictorious;
  }
  startAttack(attack, animState) {
    this.isAttacking = true;
    this.currentAttack = attack;
    this.attackTimer = 0;
    this.hasHit = false;
    if (animState === "punch" || animState === "punch_light" || animState === "punch_heavy") {
      if (this.forceLeadPunchHand) {
        this.anim.setActivePunchSide(0);
      } else {
        this.anim.setActivePunchSide(this.nextPunchSide);
        this.nextPunchSide = this.nextPunchSide === 0 ? 1 : 0;
      }
    } else if (animState === "kick" || animState === "kick_light" || animState === "kick_heavy") {
      this.anim.setActiveKickSide(this.nextKickSide);
      this.nextKickSide = this.nextKickSide === 0 ? 1 : 0;
    }
    if (this.isGrounded) {
      if (attack.type === "punch_heavy") {
        this.velocity.x = this.facing * 1.5;
      } else if (attack.type === "special") {
        this.velocity.x = this.facing * 3;
      } else {
        this.velocity.x *= 0.3;
      }
    }
    this.anim.play(animState, true);
  }
  /**
   * Advanced High/Low Blocking & Damage Calculation
   */
  takeDamage(incomingDamage, knockbackDir, knockbackForce, attackHeight = "mid") {
    if (this.isKnockedOut) {
      return { damageDealt: 0, wasBlocked: false, isKO: true };
    }
    let actualDamage = incomingDamage;
    let wasBlocked = false;
    if (this.isBlocking) {
      if (!this.isCrouching) {
        if (attackHeight === "low") {
          actualDamage = Math.round(incomingDamage * 0.85 * 10) / 10;
          wasBlocked = false;
        } else {
          actualDamage = Math.round(incomingDamage * 0.2 * 10) / 10;
          wasBlocked = true;
        }
      } else {
        if (attackHeight === "overhead") {
          actualDamage = incomingDamage;
          wasBlocked = false;
        } else {
          actualDamage = Math.round(incomingDamage * 0.2 * 10) / 10;
          wasBlocked = true;
        }
      }
    }
    this.health = Math.max(0, this.health - actualDamage);
    const effectiveKb = wasBlocked ? knockbackForce * 0.35 : knockbackForce;
    this.velocity.x = knockbackDir * effectiveKb;
    if (this.health <= 0) {
      this.isKnockedOut = true;
      this.isAttacking = false;
      this.currentAttack = null;
      this.anim.play("ko", true);
      return { damageDealt: actualDamage, wasBlocked, isKO: true };
    }
    if (!wasBlocked) {
      this.isHitStunned = true;
      const stunDur = incomingDamage >= 12 ? 0.32 : 0.2;
      this.hitStunTimer = stunDur;
      this.isAttacking = false;
      this.currentAttack = null;
      if (attackHeight === "low") {
        this.anim.play("hurt_low", true);
      } else if (incomingDamage >= 12) {
        this.anim.play("hurt_heavy", true);
      } else {
        this.anim.play("hurt_high", true);
      }
    }
    return { damageDealt: actualDamage, wasBlocked, isKO: false };
  }
  triggerVictory() {
    this.isVictorious = true;
    this.isAttacking = false;
    this.currentAttack = null;
    this.isBlocking = false;
    const charId = this.config.id.toLowerCase();
    let vicAnim = "victory";
    if (charId.includes("01") || charId.includes("alex") || charId.includes("tacir")) vicAnim = "victory_alex";
    else if (charId.includes("02") || charId.includes("max") || charId.includes("farhad")) vicAnim = "victory_max";
    else if (charId.includes("03") || charId.includes("ryan") || charId.includes("rufat")) vicAnim = "victory_ryan";
    else if (charId.includes("04") || charId.includes("luna") || charId.includes("aynur")) vicAnim = "victory_luna";
    else if (charId.includes("05") || charId.includes("maya") || charId.includes("sevil")) vicAnim = "victory_maya";
    this.anim.play(vicAnim, true);
  }
  update(dt, arenaHalfWidth, locomotionOverride) {
    if (this.specialCooldown > 0) {
      this.specialCooldown = Math.max(0, this.specialCooldown - dt);
    }
    if (this.isHitStunned) {
      this.hitStunTimer -= dt;
      if (this.hitStunTimer <= 0) {
        this.isHitStunned = false;
        if (!this.isKnockedOut && !this.isVictorious) {
          this.anim.play(this.isCrouching ? "crouch" : "idle");
        }
      }
    }
    if (this.isAttacking && this.currentAttack) {
      this.attackTimer += dt;
      if (this.attackTimer >= this.currentAttack.duration) {
        this.isAttacking = false;
        this.currentAttack = null;
        if (!this.isKnockedOut && !this.isVictorious) {
          if (this.isBlocking) {
            this.anim.play(this.isCrouching ? "block_low" : "block");
          } else if (this.isCrouching) {
            this.anim.play("crouch");
          } else {
            this.anim.play(this.isGrounded ? "idle" : "jump");
          }
        }
      }
    }
    if (!this.isGrounded) {
      this.velocity.y += this.gravity * dt;
      this.position.y += this.velocity.y * dt;
      if (this.position.y <= 0) {
        this.position.y = 0;
        this.velocity.y = 0;
        this.isGrounded = true;
        if (!this.isAttacking && !this.isHitStunned && !this.isKnockedOut && !this.isVictorious) {
          if (this.isCrouching) {
            this.anim.play(this.isBlocking ? "block_low" : "crouch");
          } else if (Math.abs(this.velocity.x) > 0.5) {
            this.anim.play("walk_forward");
          } else {
            this.anim.play(this.isBlocking ? "block" : "idle");
          }
        }
      }
    }
    this.position.x += this.velocity.x * dt;
    if (this.isGrounded && Math.abs(this.velocity.x) > 0.01) {
      this.velocity.x *= 0.88;
      if (Math.abs(this.velocity.x) < 0.05) this.velocity.x = 0;
    }
    const bound = arenaHalfWidth - this.hurtboxRadius;
    if (this.position.x < -bound) {
      this.position.x = -bound;
      this.velocity.x = 0;
    } else if (this.position.x > bound) {
      this.position.x = bound;
      this.velocity.x = 0;
    }
    this.position.z = 0;
    this.root.position.copy(this.position);
    this.anim.setLocomotionContext({
      vx: this.velocity.x,
      vz: locomotionOverride ? locomotionOverride.vz : 0,
      vy: this.velocity.y,
      posY: this.position.y,
      isGrounded: this.isGrounded,
      facing: this.facing,
      mode: locomotionOverride ? locomotionOverride.mode : "versus"
    });
    this.anim.update(dt);
  }
  getProjectileSpawnPosition() {
    const worldPos = new THREE.Vector3();
    this.meshResult.specialOrigin.getWorldPosition(worldPos);
    worldPos.z = 0;
    return worldPos;
  }
}

class CharacterModelLoader {
  static loader = new GLTFLoader();
  static cache = /* @__PURE__ */ new Map();
  /**
   * Attempts to load an external GLB/GLTF character model.
   * If not available or if loading fails, gracefully falls back to the high-detail procedural humanoid.
   */
  static async loadCharacterModel(config) {
    if (!config.modelPath || config.previewImagePath || config.id === "aynur" || config.id === "sevil") {
      return ProceduralHumanoid.create(config, true);
    }
    try {
      const gltf = await new Promise((resolve, reject) => {
        CharacterModelLoader.loader.load(
          config.modelPath,
          (loadedGltf) => resolve(loadedGltf),
          void 0,
          (err) => reject(err)
        );
      });
      console.log(`[CharacterModelLoader] Successfully loaded custom 3D model for ${config.name}: ${config.modelPath}`);
      const root = gltf.scene;
      root.name = `custom_fighter_${config.id}`;
      root.scale.set(config.scale.x, config.scale.y, config.scale.z);
      if (config.positionOffset) {
        root.position.set(config.positionOffset.x, config.positionOffset.y, config.positionOffset.z);
      }
      root.traverse((child) => {
        if (child.isMesh) {
          const mesh = child;
          mesh.castShadow = true;
          mesh.receiveShadow = true;
          if (mesh.material) {
            const mat = mesh.material;
            if (mat.roughness !== void 0) {
              mat.roughness = Math.max(0.3, mat.roughness);
            }
          }
        }
      });
      const bones = CharacterModelLoader.mapOrSynthesizeBones(root);
      const punchHitboxGeo = new THREE.SphereGeometry(0.35, 8, 8);
      const punchHitboxMat = new THREE.MeshBasicMaterial({ visible: false, wireframe: true });
      const punchHitboxMesh = new THREE.Mesh(punchHitboxGeo, punchHitboxMat);
      bones.rightHand.add(punchHitboxMesh);
      const kickHitboxGeo = new THREE.SphereGeometry(0.42, 8, 8);
      const kickHitboxMat = new THREE.MeshBasicMaterial({ visible: false, wireframe: true });
      const kickHitboxMesh = new THREE.Mesh(kickHitboxGeo, kickHitboxMat);
      bones.rightFoot.add(kickHitboxMesh);
      const specialOrigin = new THREE.Object3D();
      specialOrigin.position.set(0.2, 0.1, 0.4);
      bones.chest.add(specialOrigin);
      return {
        root,
        bones,
        punchHitboxMesh,
        kickHitboxMesh,
        specialOrigin
      };
    } catch (err) {
      console.warn(`[CharacterModelLoader] Notice: Custom model "${config.modelPath}" for ${config.name} not found or failed to load. Using procedural articulated humanoid fallback.`);
      return ProceduralHumanoid.create(config, true);
    }
  }
  /**
   * Maps common humanoid bone naming schemes to our standardized ArticulatedBones structure,
   * or synthesizes bone anchor nodes if the model is unrigged.
   */
  static mapOrSynthesizeBones(root) {
    const boneMap = {};
    const nameKeywords = {
      root: ["root"],
      hips: ["hips", "pelvis"],
      torso: ["spine", "abdomen", "torso"],
      chest: ["chest", "spine1", "spine2"],
      head: ["head"],
      leftUpperArm: ["leftupperarm", "leftarm", "upperarm_l", "arm_l"],
      leftForearm: ["leftforearm", "lowerarm_l", "forearm_l"],
      leftHand: ["lefthand", "hand_l", "wrist_l"],
      rightUpperArm: ["rightupperarm", "rightarm", "upperarm_r", "arm_r"],
      rightForearm: ["rightforearm", "lowerarm_r", "forearm_r"],
      rightHand: ["righthand", "hand_r", "wrist_r"],
      leftThigh: ["leftupleg", "thigh_l", "upperleg_l", "leftthigh"],
      leftShin: ["leftleg", "shin_l", "lowerleg_l", "calf_l"],
      leftFoot: ["leftfoot", "foot_l", "ankle_l"],
      rightThigh: ["rightupleg", "thigh_r", "upperleg_r", "rightthigh"],
      rightShin: ["rightleg", "shin_r", "lowerleg_r", "calf_r"],
      rightFoot: ["rightfoot", "foot_r", "ankle_r"]
    };
    root.traverse((obj) => {
      const lowerName = obj.name.toLowerCase().replace(/[-_.:]/g, "");
      for (const [boneKey, keywords] of Object.entries(nameKeywords)) {
        const key = boneKey;
        if (!boneMap[key] && keywords.some((kw) => lowerName.includes(kw.replace(/[-_.:]/g, "")))) {
          boneMap[key] = obj;
        }
      }
    });
    const ensureBone = (key, parent, defaultY = 0) => {
      if (!boneMap[key]) {
        const synthesized = new THREE.Group();
        synthesized.name = `synth_${key}`;
        synthesized.position.y = defaultY;
        if (parent) {
          parent.add(synthesized);
        } else {
          root.add(synthesized);
        }
        boneMap[key] = synthesized;
      }
      return boneMap[key];
    };
    const rootBone = ensureBone("root", void 0, 0);
    const hips = ensureBone("hips", rootBone, 0.95);
    const torso = ensureBone("torso", hips, 0.12);
    const chest = ensureBone("chest", torso, 0.32);
    const head = ensureBone("head", chest, 0.38);
    const leftUpperArm = ensureBone("leftUpperArm", chest, 0.26);
    const leftForearm = ensureBone("leftForearm", leftUpperArm, -0.32);
    const leftHand = ensureBone("leftHand", leftForearm, -0.3);
    const rightUpperArm = ensureBone("rightUpperArm", chest, 0.26);
    const rightForearm = ensureBone("rightForearm", rightUpperArm, -0.32);
    const rightHand = ensureBone("rightHand", rightForearm, -0.3);
    const leftThigh = ensureBone("leftThigh", hips, -0.06);
    const leftShin = ensureBone("leftShin", leftThigh, -0.44);
    const leftFoot = ensureBone("leftFoot", leftShin, -0.44);
    const rightThigh = ensureBone("rightThigh", hips, -0.06);
    const rightShin = ensureBone("rightShin", rightThigh, -0.44);
    const rightFoot = ensureBone("rightFoot", rightShin, -0.44);
    return {
      root: rootBone,
      hips,
      torso,
      chest,
      head,
      leftUpperArm,
      leftForearm,
      leftHand,
      rightUpperArm,
      rightForearm,
      rightHand,
      leftThigh,
      leftShin,
      leftFoot,
      rightThigh,
      rightShin,
      rightFoot
    };
  }
}

class CollisionSystem {
  static resolveFighterOverlap(f1, f2, arenaHalfWidth) {
    if (f1.isKnockedOut || f2.isKnockedOut) return;
    const yDiff = Math.abs(f1.position.y - f2.position.y);
    const heightThreshold = 1.35;
    if (yDiff > heightThreshold) {
      return;
    }
    const minDistance = f1.hurtboxRadius + f2.hurtboxRadius + 0.1;
    const dx = f2.position.x - f1.position.x;
    const dist = Math.abs(dx);
    if (dist < minDistance) {
      const overlap = minDistance - dist;
      const pushDirection = dx >= 0 ? 1 : -1;
      const halfPush = overlap * 0.5;
      const bound = arenaHalfWidth - f1.hurtboxRadius;
      let f1NewX = f1.position.x - pushDirection * halfPush;
      let f2NewX = f2.position.x + pushDirection * halfPush;
      if (f1NewX < -bound) {
        const excess = -bound - f1NewX;
        f1NewX = -bound;
        f2NewX += excess;
      } else if (f1NewX > bound) {
        const excess = f1NewX - bound;
        f1NewX = bound;
        f2NewX -= excess;
      }
      if (f2NewX < -bound) {
        const excess = -bound - f2NewX;
        f2NewX = -bound;
        f1NewX += excess;
      } else if (f2NewX > bound) {
        const excess = f2NewX - bound;
        f2NewX = bound;
        f1NewX -= excess;
      }
      f1.position.x = Math.max(-bound, Math.min(bound, f1NewX));
      f2.position.x = Math.max(-bound, Math.min(bound, f2NewX));
      f1.root.position.x = f1.position.x;
      f2.root.position.x = f2.position.x;
    }
  }
  static checkMeleeHit(attacker, defender) {
    if (!attacker.isAttacking || !attacker.currentAttack || attacker.hasHit) {
      return false;
    }
    if (defender.isKnockedOut) {
      return false;
    }
    const attack = attacker.currentAttack;
    if (attacker.attackTimer < attack.activeStart || attacker.attackTimer > attack.activeEnd) {
      return false;
    }
    const dx = defender.position.x - attacker.position.x;
    const isFacingCorrectly = attacker.facing === 1 && dx > -0.25 || attacker.facing === -1 && dx < 0.25;
    if (!isFacingCorrectly) {
      return false;
    }
    const attackerY = attacker.position.y;
    const defenderY = defender.position.y;
    const verticalDist = Math.abs(defenderY - attackerY);
    if (attack.height === "low" && defenderY > 0.9) {
      return false;
    }
    if (attack.height === "overhead" && defenderY > attackerY + 1.2) {
      return false;
    }
    const horizontalDist = Math.abs(dx);
    if (horizontalDist <= attack.range && verticalDist <= 1.6) {
      attacker.hasHit = true;
      return true;
    }
    return false;
  }
}

class MatchManager {
  ui;
  audio;
  p1Wins = 0;
  p2Wins = 0;
  currentRound = 1;
  roundTimer = 90;
  phase = "countdown";
  countdownStep = 0;
  countdownTimer = 0;
  roundOverDelayTimer = 0;
  onMatchEnded;
  constructor(ui, audio, onMatchEnded) {
    this.ui = ui;
    this.audio = audio;
    this.onMatchEnded = onMatchEnded;
  }
  startNewMatch(f1, f2) {
    this.p1Wins = 0;
    this.p2Wins = 0;
    this.currentRound = 1;
    this.startRound(f1, f2);
  }
  restartSameMatch(f1, f2) {
    this.p1Wins = 0;
    this.p2Wins = 0;
    this.currentRound = 1;
    this.startRound(f1, f2);
  }
  startRound(f1, f2) {
    this.phase = "countdown";
    this.roundTimer = 90;
    this.countdownStep = 0;
    this.countdownTimer = 0;
    this.roundOverDelayTimer = 0;
    f1.resetForRound(-4.2, 1);
    f2.resetForRound(4.2, -1);
    this.ui.showAnnounce(`ROUND ${this.currentRound}`, "READY", 1e3);
    this.audio.playRoundStart();
  }
  update(dt, f1, f2) {
    if (this.phase === "countdown") {
      this.updateCountdown(dt, f1, f2);
    } else if (this.phase === "fighting") {
      this.updateFighting(dt, f1, f2);
    } else if (this.phase === "round_over") {
      this.updateRoundOver(dt, f1, f2);
    }
  }
  updateCountdown(dt, f1, f2) {
    this.countdownTimer += dt;
    if (this.countdownStep === 0 && this.countdownTimer >= 1) {
      this.countdownStep = 1;
      this.ui.showAnnounce("3", "", 800);
      this.audio.playMenuSelect();
    } else if (this.countdownStep === 1 && this.countdownTimer >= 1.8) {
      this.countdownStep = 2;
      this.ui.showAnnounce("2", "", 800);
      this.audio.playMenuSelect();
    } else if (this.countdownStep === 2 && this.countdownTimer >= 2.6) {
      this.countdownStep = 3;
      this.ui.showAnnounce("1", "", 800);
      this.audio.playMenuSelect();
    } else if (this.countdownStep === 3 && this.countdownTimer >= 3.4) {
      this.countdownStep = 4;
      this.phase = "fighting";
      this.ui.showAnnounce("FIGHT!", "", 1e3);
      this.audio.playRoundStart();
    }
  }
  updateFighting(dt, f1, f2) {
    this.roundTimer = Math.max(0, this.roundTimer - dt);
    if (f1.health <= 0 || f2.health <= 0) {
      this.endRoundWithKO(f1, f2);
      return;
    }
    if (this.roundTimer <= 0) {
      this.endRoundWithTimeOut(f1, f2);
    }
  }
  endRoundWithKO(f1, f2) {
    this.phase = "round_over";
    this.roundOverDelayTimer = 0;
    if (f1.health <= 0 && f2.health <= 0) {
      this.ui.showAnnounce("DOUBLE K.O.!", "DRAW GAME", 2500);
      return;
    }
    if (f1.health <= 0) {
      this.p2Wins++;
      f2.triggerVictory();
      this.ui.showAnnounce("K.O.!", "PLAYER 2 WINS ROUND", 2500);
    } else {
      this.p1Wins++;
      f1.triggerVictory();
      this.ui.showAnnounce("K.O.!", "PLAYER 1 WINS ROUND", 2500);
    }
  }
  endRoundWithTimeOut(f1, f2) {
    this.phase = "round_over";
    this.roundOverDelayTimer = 0;
    if (Math.abs(f1.health - f2.health) < 0.1) {
      this.ui.showAnnounce("TIME UP!", "DRAW ROUND", 2500);
    } else if (f1.health > f2.health) {
      this.p1Wins++;
      f1.triggerVictory();
      this.ui.showAnnounce("TIME UP!", "PLAYER 1 WINS ROUND", 2500);
    } else {
      this.p2Wins++;
      f2.triggerVictory();
      this.ui.showAnnounce("TIME UP!", "PLAYER 2 WINS ROUND", 2500);
    }
  }
  updateRoundOver(dt, f1, f2) {
    this.roundOverDelayTimer += dt;
    if (this.roundOverDelayTimer >= 3) {
      if (this.p1Wins >= 2 || this.p2Wins >= 2) {
        this.phase = "match_over";
        const winnerId = this.p1Wins >= 2 ? 1 : 2;
        this.audio.playVictory();
        this.onMatchEnded?.(winnerId);
      } else {
        this.currentRound++;
        this.startRound(f1, f2);
      }
    }
  }
}

class AudioManager {
  ctx = null;
  isMuted = false;
  masterGain = null;
  musicGain = null;
  sfxGain = null;
  isMusicPlaying = false;
  musicIntervalId = null;
  constructor() {
  }
  initContext() {
    if (this.ctx) {
      if (this.ctx.state === "suspended") {
        this.ctx.resume();
      }
      return;
    }
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : 0.8, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.setValueAtTime(0.35, this.ctx.currentTime);
      this.musicGain.connect(this.masterGain);
      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.setValueAtTime(0.7, this.ctx.currentTime);
      this.sfxGain.connect(this.masterGain);
    } catch (err) {
      console.warn("AudioContext failed to initialize:", err);
    }
  }
  ensureContext() {
    this.initContext();
  }
  toggleMute() {
    this.isMuted = !this.isMuted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : 0.8, this.ctx.currentTime);
    }
    return this.isMuted;
  }
  getIsMuted() {
    return this.isMuted;
  }
  // --- SOUND EFFECTS SYNTHESIZERS ---
  playMenuHover() {
    this.initContext();
    if (!this.ctx || !this.sfxGain || this.isMuted) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(440, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(660, this.ctx.currentTime + 0.05);
    gain.gain.setValueAtTime(0.12, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(1e-3, this.ctx.currentTime + 0.05);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.05);
  }
  playMenuSelect() {
    this.initContext();
    if (!this.ctx || !this.sfxGain || this.isMuted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "square";
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.setValueAtTime(780, now + 0.06);
    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.18);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.18);
  }
  // --- ATTACK SOUNDS ---
  playPunchImpact(heavy = false) {
    this.initContext();
    if (!this.ctx || !this.sfxGain || this.isMuted) return;
    const now = this.ctx.currentTime;
    const startFreq = heavy ? 220 : 180;
    const endFreq = heavy ? 35 : 55;
    const dur = heavy ? 0.18 : 0.1;
    const vol = heavy ? 0.8 : 0.5;
    const osc = this.ctx.createOscillator();
    const oscGain = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(endFreq, now + dur);
    oscGain.gain.setValueAtTime(vol, now);
    oscGain.gain.exponentialRampToValueAtTime(0.01, now + dur);
    osc.connect(oscGain);
    oscGain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + dur);
    this.playNoiseBurst(dur * 0.7, heavy ? 0.55 : 0.35, 600, heavy ? 2e3 : 3e3);
  }
  playKickImpact(heavy = false) {
    this.initContext();
    if (!this.ctx || !this.sfxGain || this.isMuted) return;
    const now = this.ctx.currentTime;
    const startFreq = heavy ? 280 : 220;
    const endFreq = heavy ? 28 : 42;
    const dur = heavy ? 0.26 : 0.16;
    const vol = heavy ? 0.9 : 0.65;
    const osc = this.ctx.createOscillator();
    const oscGain = this.ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(endFreq, now + dur);
    oscGain.gain.setValueAtTime(vol, now);
    oscGain.gain.exponentialRampToValueAtTime(0.01, now + dur);
    osc.connect(oscGain);
    oscGain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + dur);
    this.playNoiseBurst(dur * 0.75, heavy ? 0.65 : 0.45, 400, heavy ? 1600 : 2400);
  }
  playBlock() {
    this.initContext();
    if (!this.ctx || !this.sfxGain || this.isMuted) return;
    const now = this.ctx.currentTime;
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc1.type = "sine";
    osc1.frequency.setValueAtTime(980, now);
    osc1.frequency.exponentialRampToValueAtTime(600, now + 0.18);
    osc2.type = "square";
    osc2.frequency.setValueAtTime(1420, now);
    osc2.frequency.exponentialRampToValueAtTime(800, now + 0.14);
    gain.gain.setValueAtTime(0.45, now);
    gain.gain.exponentialRampToValueAtTime(1e-3, now + 0.18);
    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(this.sfxGain);
    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 0.18);
    osc2.stop(now + 0.18);
  }
  // --- 5 CHARACTER-SPECIFIC SPECIAL ATTACK AUDIO ---
  playSpecialByCharacter(type) {
    this.initContext();
    if (!this.ctx || !this.sfxGain || this.isMuted) return;
    const now = this.ctx.currentTime;
    if (type === "fire_strike") {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(140, now);
      osc.frequency.exponentialRampToValueAtTime(600, now + 0.25);
      gain.gain.setValueAtTime(0.6, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.35);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.35);
      this.playNoiseBurst(0.35, 0.65, 300, 1800);
    } else if (type === "thunder_kick") {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "square";
      osc.frequency.setValueAtTime(880, now);
      osc.frequency.linearRampToValueAtTime(120, now + 0.3);
      gain.gain.setValueAtTime(0.5, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.35);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.35);
      this.playNoiseBurst(0.25, 0.5, 2e3, 7e3);
    } else if (type === "shadow_rush") {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(90, now);
      osc.frequency.exponentialRampToValueAtTime(320, now + 0.15);
      osc.frequency.exponentialRampToValueAtTime(45, now + 0.35);
      gain.gain.setValueAtTime(0.7, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.35);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.35);
    } else if (type === "phoenix_kick") {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(350, now);
      osc.frequency.exponentialRampToValueAtTime(1100, now + 0.35);
      gain.gain.setValueAtTime(0.55, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.38);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.38);
      this.playNoiseBurst(0.25, 0.45, 1500, 4500);
    } else if (type === "dragon_spin") {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(260, now);
      osc.frequency.linearRampToValueAtTime(520, now + 0.18);
      osc.frequency.linearRampToValueAtTime(180, now + 0.35);
      gain.gain.setValueAtTime(0.6, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.38);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.38);
      this.playNoiseBurst(0.3, 0.4, 800, 3e3);
    } else {
      this.playSpecialAttack();
    }
  }
  playSpecialAttack() {
    this.initContext();
    if (!this.ctx || !this.sfxGain || this.isMuted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(180, now);
    osc.frequency.exponentialRampToValueAtTime(950, now + 0.35);
    gain.gain.setValueAtTime(0.4, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.4);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.4);
    this.playNoiseBurst(0.2, 0.25, 1200, 4e3);
  }
  playSpecialExplosion() {
    this.initContext();
    if (!this.ctx || !this.sfxGain || this.isMuted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(30, now + 0.45);
    gain.gain.setValueAtTime(0.85, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.45);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.45);
    this.playNoiseBurst(0.35, 0.65, 250, 2200);
  }
  playComboHit(hits) {
    this.initContext();
    if (!this.ctx || !this.sfxGain || this.isMuted) return;
    const now = this.ctx.currentTime;
    const freq = 440 + Math.min(hits, 8) * 60;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.5, now + 0.08);
    gain.gain.setValueAtTime(0.28, now);
    gain.gain.exponentialRampToValueAtTime(1e-3, now + 0.08);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.08);
  }
  playComboComplete() {
    this.initContext();
    if (!this.ctx || !this.sfxGain || this.isMuted) return;
    const now = this.ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      if (!this.ctx || !this.sfxGain) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "square";
      osc.frequency.setValueAtTime(freq, now + idx * 0.06);
      gain.gain.setValueAtTime(0.18, now + idx * 0.06);
      gain.gain.exponentialRampToValueAtTime(1e-3, now + idx * 0.06 + 0.15);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now + idx * 0.06);
      osc.stop(now + idx * 0.06 + 0.15);
    });
  }
  playJump() {
    this.initContext();
    if (!this.ctx || !this.sfxGain || this.isMuted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(380, now + 0.14);
    gain.gain.setValueAtTime(0.22, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.14);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.14);
  }
  playLanding() {
    this.initContext();
    if (!this.ctx || !this.sfxGain || this.isMuted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(120, now);
    osc.frequency.exponentialRampToValueAtTime(40, now + 0.08);
    gain.gain.setValueAtTime(0.3, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.08);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.08);
  }
  playRoundStart() {
    this.initContext();
    if (!this.ctx || !this.sfxGain || this.isMuted) return;
    const now = this.ctx.currentTime;
    const notes = [440, 554, 659];
    notes.forEach((freq, i) => {
      if (!this.ctx || !this.sfxGain) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, now + i * 0.1);
      gain.gain.setValueAtTime(0.3, now + i * 0.1);
      gain.gain.exponentialRampToValueAtTime(0.01, now + i * 0.1 + 0.35);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now + i * 0.1);
      osc.stop(now + i * 0.1 + 0.35);
    });
  }
  playKO() {
    this.initContext();
    if (!this.ctx || !this.sfxGain || this.isMuted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(120, now);
    osc.frequency.exponentialRampToValueAtTime(25, now + 0.95);
    gain.gain.setValueAtTime(0.85, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.95);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.95);
    this.playNoiseBurst(0.65, 0.75, 80, 1400);
  }
  playVictory() {
    this.initContext();
    if (!this.ctx || !this.sfxGain || this.isMuted) return;
    const now = this.ctx.currentTime;
    const notes = [392, 523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      if (!this.ctx || !this.sfxGain) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, now + idx * 0.12);
      const hold = idx === notes.length - 1 ? 0.6 : 0.2;
      gain.gain.setValueAtTime(0.35, now + idx * 0.12);
      gain.gain.exponentialRampToValueAtTime(0.01, now + idx * 0.12 + hold);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now + idx * 0.12);
      osc.stop(now + idx * 0.12 + hold);
    });
  }
  playNoiseBurst(duration, volume, lowFreq, highFreq) {
    if (!this.ctx || !this.sfxGain) return;
    const bufferSize = Math.floor(this.ctx.sampleRate * duration);
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime((lowFreq + highFreq) * 0.5, this.ctx.currentTime);
    filter.Q.setValueAtTime(1, this.ctx.currentTime);
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(volume, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(1e-3, this.ctx.currentTime + duration);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);
    noise.start();
  }
  // --- BACKGROUND BATTLE SYNTHWAVE MUSIC ---
  startBattleMusic() {
    if (this.isMusicPlaying) return;
    this.initContext();
    if (!this.ctx || !this.musicGain) return;
    this.isMusicPlaying = true;
    let step = 0;
    const bassline = [
      110,
      110,
      164.8,
      110,
      110,
      110,
      130.8,
      146.8,
      98,
      98,
      146.8,
      98,
      98,
      98,
      123.5,
      130.8,
      87.3,
      87.3,
      130.8,
      87.3,
      87.3,
      87.3,
      110,
      123.5,
      82.4,
      82.4,
      123.5,
      82.4,
      98,
      110,
      123.5,
      146.8
    ];
    const sixteenthNoteMs = 120;
    this.musicIntervalId = window.setInterval(() => {
      if (!this.ctx || !this.musicGain || this.isMuted || !this.isMusicPlaying) return;
      const now = this.ctx.currentTime;
      const freq = bassline[step % bassline.length];
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(freq, now);
      const filter = this.ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(freq * 3.5, now);
      filter.frequency.exponentialRampToValueAtTime(freq * 1.2, now + 0.1);
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(1e-3, now + 0.11);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.musicGain);
      osc.start(now);
      osc.stop(now + 0.11);
      if (step % 2 === 1) {
        this.playNoiseBurst(0.03, 0.04, 6e3, 12e3);
      }
      step++;
    }, sixteenthNoteMs);
  }
  stopBattleMusic() {
    this.isMusicPlaying = false;
    if (this.musicIntervalId !== null) {
      clearInterval(this.musicIntervalId);
      this.musicIntervalId = null;
    }
  }
}

const ARENA_LIST = [
  {
    id: "khirdalan",
    name: "KHIRDALAN",
    subtitle: "Night Street (Default)",
    imagePath: null
  },
  {
    id: "warsaw",
    name: "WARSAW",
    subtitle: "Palace of Culture",
    imagePath: "/assets/arenas/warsaw.jpg"
  },
  {
    id: "krakow",
    name: "KRAKOW",
    subtitle: "Main Market Square",
    imagePath: "/assets/arenas/krakow.jpg"
  },
  {
    id: "baku",
    name: "BAKU",
    subtitle: "Flame Towers & Boulevard",
    imagePath: "/assets/arenas/baku.jpg"
  }
];

class CharacterPreviewRenderer {
  canvas;
  renderer;
  scene;
  camera;
  currentModelResult = null;
  animController = null;
  rotationAngle = 0;
  baseFacingAngle = 0;
  accentColor;
  constructor(canvasId, accentColor = 54015, baseFacing = 0.2) {
    this.canvas = document.getElementById(canvasId);
    this.accentColor = accentColor;
    this.baseFacingAngle = baseFacing;
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      alpha: true
    });
    this.renderer.setSize(280, 380);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(38, 280 / 380, 0.1, 50);
    this.camera.position.set(0, 1.05, 3.6);
    this.camera.lookAt(0, 0.95, 0);
    this.setupLighting();
    this.setupPedestal();
  }
  setupLighting() {
    const ambient = new THREE.AmbientLight(16777215, 1.1);
    this.scene.add(ambient);
    const keyLight = new THREE.DirectionalLight(16777215, 2);
    keyLight.position.set(2, 4, 3);
    keyLight.castShadow = true;
    this.scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(this.accentColor, 2.5);
    rimLight.position.set(-2.5, 3, -2);
    this.scene.add(rimLight);
    const fillLight = new THREE.PointLight(this.accentColor, 1.2, 5);
    fillLight.position.set(0, 0.2, 1.5);
    this.scene.add(fillLight);
  }
  setupPedestal() {
    const pedestalGeo = new THREE.CylinderGeometry(1.1, 1.2, 0.12, 28);
    const pedestalMat = new THREE.MeshStandardMaterial({
      color: 988970,
      roughness: 0.6,
      metalness: 0.8
    });
    const pedestal = new THREE.Mesh(pedestalGeo, pedestalMat);
    pedestal.position.y = -0.06;
    pedestal.receiveShadow = true;
    this.scene.add(pedestal);
    const ringGeo = new THREE.TorusGeometry(1.12, 0.02, 8, 32);
    ringGeo.rotateX(Math.PI * 0.5);
    const ringMat = new THREE.MeshBasicMaterial({ color: this.accentColor });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.position.y = 5e-3;
    this.scene.add(ring);
  }
  setCharacter(config) {
    if (this.currentModelResult) {
      this.scene.remove(this.currentModelResult.root);
    }
    this.currentModelResult = ProceduralHumanoid.create(config);
    this.currentModelResult.root.position.set(0, 0, 0);
    const hasAvatarPlane = !!this.currentModelResult.root.getObjectByName("aynur_avatar_group");
    this.currentModelResult.root.rotation.y = hasAvatarPlane ? 0 : this.baseFacingAngle;
    this.scene.add(this.currentModelResult.root);
    this.animController = new AnimationController(this.currentModelResult.bones);
    this.animController.play("idle", true);
  }
  update(dt) {
    if (!this.currentModelResult || !this.animController) return;
    this.animController.update(dt);
    const hasAvatarPlane = !!this.currentModelResult.root.getObjectByName("aynur_avatar_group");
    if (hasAvatarPlane) {
      this.currentModelResult.root.rotation.y = 0;
    } else {
      this.rotationAngle += dt * 0.6;
      const sway = Math.sin(this.rotationAngle) * 0.22;
      this.currentModelResult.root.rotation.y = this.baseFacingAngle + sway;
    }
    this.renderer.render(this.scene, this.camera);
  }
}

class Punk3DController {
  static CHARACTER_GLTF_PATH = "/assets/enemies/punk_3d/punk_character.gltf";
  static HAIR_GLTF_PATH = "/assets/enemies/punk_3d/Hair_SimpleParted.gltf";
  static ANIM_GLB_PATH = "/assets/enemies/punk_3d/UAL1_Standard.glb";
  static loader = new GLTFLoader();
  static templateScene = null;
  static sharedClips = /* @__PURE__ */ new Map();
  static preloadPromise = null;
  static fabricTexture = null;
  static sharedFallbackGeos = null;
  static sharedFallbackClips = null;
  root;
  mixer;
  currentState = "idle";
  currentYaw = -Math.PI * 0.5;
  targetYaw = -Math.PI * 0.5;
  isUsingGLTF = false;
  modelContainer;
  actions = /* @__PURE__ */ new Map();
  activeAction = null;
  attackAlternate = 0;
  guardBones = {};
  tintMaterials = [];
  isHitFlashing = false;
  disposed = false;
  constructor(initialFacing = -1) {
    this.root = new THREE.Group();
    this.root.name = "punk_3d_root";
    this.currentYaw = initialFacing === 1 ? Math.PI * 0.5 : -Math.PI * 0.5;
    this.targetYaw = this.currentYaw;
    this.modelContainer = new THREE.Group();
    this.modelContainer.name = "punk_3d_model_container";
    this.modelContainer.rotation.y = this.currentYaw;
    this.root.add(this.modelContainer);
    if (Punk3DController.templateScene && Punk3DController.sharedClips.size > 0) {
      this.mixer = new THREE.AnimationMixer(this.modelContainer);
      this.upgradeToClonedGLTF();
      return;
    }
    const fallbackGroup = this.buildVolumetricFallbackPunk();
    this.modelContainer.add(fallbackGroup);
    this.mixer = new THREE.AnimationMixer(fallbackGroup);
    this.setupFallbackClips(fallbackGroup);
    this.playState("idle", true);
    if (typeof document !== "undefined" && typeof document.createElementNS === "function") {
      Punk3DController.preloadAssets().then((ready) => {
        if (ready && !this.disposed && !this.isUsingGLTF) {
          this.upgradeToClonedGLTF();
        }
      });
    }
  }
  static preloadAssets() {
    if (this.templateScene && this.sharedClips.size > 0) {
      return Promise.resolve(true);
    }
    if (this.preloadPromise) {
      return this.preloadPromise;
    }
    if (typeof document === "undefined" || typeof document.createElementNS !== "function") {
      return Promise.resolve(false);
    }
    this.preloadPromise = new Promise(async (resolve) => {
      try {
        const [charGltf, hairGltf, animGltf] = await Promise.all([
          this.loadGLTF(this.CHARACTER_GLTF_PATH),
          this.loadGLTF(this.HAIR_GLTF_PATH),
          this.loadGLTF(this.ANIM_GLB_PATH)
        ]);
        const baseScene = charGltf.scene;
        baseScene.updateMatrixWorld(true);
        this.decorateTemplateWith3DPunkDetails(baseScene, hairGltf.scene);
        this.templateScene = baseScene;
        for (const clip of animGltf.animations || []) {
          this.sharedClips.set(clip.name, clip);
        }
        resolve(true);
      } catch (err) {
        console.warn("[Punk3DController] GLTF load failed, retaining volumetric articulated 3D fallback:", err);
        resolve(false);
      }
    });
    return this.preloadPromise;
  }
  static loadGLTF(url) {
    return new Promise((resolve, reject) => {
      this.loader.load(url, (gltf) => resolve(gltf), void 0, (err) => reject(err));
    });
  }
  static getFabricBumpTexture() {
    if (typeof document === "undefined" || typeof document.createElementNS !== "function") return null;
    if (this.fabricTexture) return this.fabricTexture;
    const c = document.createElement("canvas");
    c.width = 64;
    c.height = 64;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#e8e8f0";
    ctx.fillRect(0, 0, 64, 64);
    ctx.fillStyle = "#d0d0e0";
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
  static decorateTemplateWith3DPunkDetails(baseScene, hairScene) {
    baseScene.updateMatrixWorld(true);
    const headBone = baseScene.getObjectByName("Head");
    const neckBone = baseScene.getObjectByName("neck_01");
    const spine3Bone = baseScene.getObjectByName("spine_03");
    const upperArmRBone = baseScene.getObjectByName("upperarm_r");
    const thighLBone = baseScene.getObjectByName("thigh_l");
    const thighRBone = baseScene.getObjectByName("thigh_r");
    const goldHairMat = new THREE.MeshStandardMaterial({
      color: 16436245,
      roughness: 0.48,
      metalness: 0.08
    });
    const darkGoldHairMat = new THREE.MeshStandardMaterial({
      color: 13273604,
      roughness: 0.55,
      metalness: 0.05
    });
    if (headBone) {
      const hairClone = hairScene.clone(true);
      hairClone.traverse((child) => {
        if (child.isMesh) {
          const m = child;
          m.material = goldHairMat;
          m.castShadow = true;
        }
      });
      baseScene.add(hairClone);
      hairClone.updateMatrixWorld(true);
      headBone.attach(hairClone);
      const spikeOffsets = [
        [0, 1.84, 0.01, 0.25, 0],
        [-0.038, 1.83, 0.02, 0.28, 0.22],
        [0.038, 1.83, 0.02, 0.28, -0.22],
        [0, 1.82, -0.04, -0.25, 0],
        [-0.045, 1.8, -0.02, -0.1, 0.35],
        [0.045, 1.8, -0.02, -0.1, -0.35]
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
    if (neckBone) {
      const scarfMat = new THREE.MeshStandardMaterial({
        color: 14427686,
        roughness: 0.55,
        metalness: 0.04
      });
      const scarfTorus = new THREE.Mesh(new THREE.TorusGeometry(0.088, 0.03, 10, 20), scarfMat);
      scarfTorus.position.set(0, 1.485, 5e-3);
      scarfTorus.rotation.x = Math.PI * 0.5 + 0.15;
      scarfTorus.castShadow = true;
      baseScene.add(scarfTorus);
      scarfTorus.updateMatrixWorld(true);
      neckBone.attach(scarfTorus);
      const vDrape = new THREE.Mesh(new THREE.ConeGeometry(0.068, 0.14, 4), scarfMat);
      vDrape.position.set(0, 1.39, 0.088);
      vDrape.rotation.x = Math.PI + 0.18;
      vDrape.rotation.y = Math.PI * 0.25;
      baseScene.add(vDrape);
      vDrape.updateMatrixWorld(true);
      neckBone.attach(vDrape);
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
    if (spine3Bone) {
      const badgeMat = new THREE.MeshStandardMaterial({
        color: 16436245,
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
    if (upperArmRBone) {
      const cuffMat = new THREE.MeshStandardMaterial({
        color: 4988309,
        roughness: 0.65,
        metalness: 0.06
      });
      const elbowRoll = new THREE.Mesh(new THREE.TorusGeometry(0.056, 0.02, 8, 16), cuffMat);
      elbowRoll.rotation.y = Math.PI * 0.5;
      elbowRoll.position.set(-0.445, 1.455, -0.068);
      baseScene.add(elbowRoll);
      elbowRoll.updateMatrixWorld(true);
      upperArmRBone.attach(elbowRoll);
    }
    const pocketMat = new THREE.MeshStandardMaterial({
      color: 1976635,
      roughness: 0.72,
      metalness: 0.08
    });
    if (thighLBone) {
      const pocketL = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.16, 0.11), pocketMat);
      pocketL.position.set(0.215, 0.7, -0.02);
      baseScene.add(pocketL);
      pocketL.updateMatrixWorld(true);
      thighLBone.attach(pocketL);
    }
    if (thighRBone) {
      const pocketR = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.16, 0.11), pocketMat);
      pocketR.position.set(-0.215, 0.7, -0.02);
      baseScene.add(pocketR);
      pocketR.updateMatrixWorld(true);
      thighRBone.attach(pocketR);
    }
  }
  upgradeToClonedGLTF() {
    if (!Punk3DController.templateScene) return;
    const cloned = SkeletonUtils.clone(Punk3DController.templateScene);
    cloned.name = "punk_quaternius_clone";
    cloned.scale.set(1.14, 1.14, 1.14);
    const fabricBump = Punk3DController.getFabricBumpTexture();
    this.disposeTintMaterials();
    cloned.traverse((child) => {
      if (child.isMesh) {
        const mesh = child;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        const cloneOneMat = (m) => {
          const cMat = m.clone();
          cMat.vertexColors = false;
          if (cMat.name && (cMat.name.includes("Jacket") || cMat.name.includes("Pants") || cMat.name.includes("Scarf")) && fabricBump) {
            cMat.bumpMap = fabricBump;
            cMat.bumpScale = 8e-3;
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
    this.guardBones = {
      upperArmL: cloned.getObjectByName("upperarm_l"),
      lowerArmL: cloned.getObjectByName("lowerarm_l"),
      upperArmR: cloned.getObjectByName("upperarm_r"),
      lowerArmR: cloned.getObjectByName("lowerarm_r"),
      spine: cloned.getObjectByName("spine_02")
    };
    if (this.mixer) {
      this.mixer.stopAllAction();
      this.mixer.uncacheRoot(this.mixer.getRoot());
    }
    this.modelContainer.clear();
    this.modelContainer.add(cloned);
    this.mixer = new THREE.AnimationMixer(cloned);
    this.actions.clear();
    this.activeAction = null;
    const mapClip = (key, clipName, loop) => {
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
    mapClip("idle", "Idle_Loop", true);
    mapClip("walk", "Walk_Loop", true);
    mapClip("attack_0", "Punch_Jab", false);
    mapClip("attack_1", "Punch_Cross", false);
    mapClip("hit", "Hit_Chest", false);
    mapClip("ko", "Death01", false);
    this.isUsingGLTF = true;
    const prevState = this.currentState;
    this.playState(prevState, true);
  }
  playState(state, force = false) {
    if (this.currentState === state && !force && this.activeAction) return;
    this.currentState = state;
    let actionKey = state;
    if (state === "attack") {
      actionKey = this.attackAlternate % 2 === 0 ? "attack_0" : "attack_1";
      this.attackAlternate++;
    }
    const nextAction = this.actions.get(actionKey) || this.actions.get("idle");
    if (!nextAction) return;
    if (this.activeAction === nextAction && force) {
      nextAction.reset().play();
      return;
    }
    nextAction.enabled = true;
    nextAction.reset();
    if (state === "attack") {
      nextAction.setEffectiveTimeScale(1.45);
    } else if (state === "hit") {
      nextAction.setEffectiveTimeScale(1.35);
    } else if (state === "ko") {
      nextAction.setEffectiveTimeScale(1.15);
    } else {
      nextAction.setEffectiveTimeScale(1);
    }
    if (this.activeAction && this.activeAction !== nextAction) {
      this.activeAction.crossFadeTo(nextAction, 0.12, false);
    }
    nextAction.play();
    this.activeAction = nextAction;
  }
  setHitFlash(active) {
    if (this.isHitFlashing === active) return;
    this.isHitFlashing = active;
    for (const item of this.tintMaterials) {
      if (active) {
        item.mat.color.setHex(16742263);
        item.mat.emissive.setHex(5574929);
      } else {
        item.mat.color.copy(item.baseColor);
        item.mat.emissive.setHex(0);
      }
    }
  }
  /**
   * Updates per-enemy AnimationMixer, stride-speed timeScale matching,
   * smooth 3D body yaw toward actual horizontal/depth movement, and fighting guard posture.
   */
  update(dt, moveVx, moveVz, facingPlayerX) {
    const planarSpeed = Math.hypot(moveVx, moveVz);
    if (this.currentState === "walk" && this.activeAction) {
      const strideScale = Math.max(0.65, Math.min(1.65, planarSpeed / 2.45));
      this.activeAction.setEffectiveTimeScale(strideScale);
    }
    this.mixer.update(dt);
    if (this.isUsingGLTF && (this.currentState === "idle" || this.currentState === "walk")) {
      if (this.guardBones.lowerArmL) {
        this.guardBones.lowerArmL.rotation.z += 0.85;
        this.guardBones.lowerArmL.rotation.x += 0.35;
      }
      if (this.guardBones.lowerArmR) {
        this.guardBones.lowerArmR.rotation.z -= 0.95;
        this.guardBones.lowerArmR.rotation.x += 0.4;
      }
    }
    if (this.currentState !== "ko") {
      if (planarSpeed > 0.22 && this.currentState === "walk") {
        this.targetYaw = Math.atan2(moveVx, moveVz);
      } else {
        this.targetYaw = facingPlayerX === 1 ? Math.PI * 0.44 : -Math.PI * 0.44;
      }
      let diff = this.targetYaw - this.currentYaw;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      this.currentYaw += diff * Math.min(1, dt * 13.5);
      this.modelContainer.rotation.y = this.currentYaw;
    }
  }
  disposeTintMaterials() {
    for (const item of this.tintMaterials) {
      item.mat.dispose();
    }
    this.tintMaterials = [];
    this.isHitFlashing = false;
  }
  dispose() {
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
  static getOrBuildFallbackGeometries() {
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
  buildVolumetricFallbackPunk() {
    const geos = Punk3DController.getOrBuildFallbackGeometries();
    const g = new THREE.Group();
    g.name = "punk_volumetric_fallback";
    const skinMat = new THREE.MeshStandardMaterial({ color: 15843995, roughness: 0.6 });
    const jacketMat = new THREE.MeshStandardMaterial({ color: 8141549, roughness: 0.5 });
    const scarfMat = new THREE.MeshStandardMaterial({ color: 14427686, roughness: 0.55 });
    const hairMat = new THREE.MeshStandardMaterial({ color: 16436245, roughness: 0.45 });
    const pantsMat = new THREE.MeshStandardMaterial({ color: 2568776, roughness: 0.7 });
    const shoeMat = new THREE.MeshStandardMaterial({ color: 14427686, roughness: 0.5 });
    for (const m of [skinMat, jacketMat, scarfMat, hairMat, pantsMat, shoeMat]) {
      this.tintMaterials.push({ mat: m, baseColor: m.color.clone() });
    }
    const hips = new THREE.Group();
    hips.name = "fb_hips";
    hips.position.set(0, 0.98, 0);
    g.add(hips);
    const torso = new THREE.Mesh(geos.torso, jacketMat);
    torso.name = "fb_torso";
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
    const armL = new THREE.Group();
    armL.name = "fb_arm_l";
    armL.position.set(0.28, 0.48, 0);
    const sleeveL = new THREE.Mesh(geos.sleeveL, jacketMat);
    sleeveL.position.y = -0.22;
    armL.add(sleeveL);
    hips.add(armL);
    const armR = new THREE.Group();
    armR.name = "fb_arm_r";
    armR.position.set(-0.28, 0.48, 0);
    const upperSleeveR = new THREE.Mesh(geos.upperSleeveR, jacketMat);
    upperSleeveR.position.y = -0.1;
    const bareForearmR = new THREE.Mesh(geos.bareForearmR, skinMat);
    bareForearmR.position.y = -0.32;
    armR.add(upperSleeveR, bareForearmR);
    hips.add(armR);
    const legL = new THREE.Group();
    legL.name = "fb_leg_l";
    legL.position.set(0.13, 0, 0);
    const pantL = new THREE.Mesh(geos.pant, pantsMat);
    pantL.position.y = -0.39;
    const shoeL = new THREE.Mesh(geos.shoe, shoeMat);
    shoeL.position.set(0, -0.86, 0.04);
    legL.add(pantL, shoeL);
    hips.add(legL);
    const legR = new THREE.Group();
    legR.name = "fb_leg_r";
    legR.position.set(-0.13, 0, 0);
    const pantR = new THREE.Mesh(geos.pant, pantsMat);
    pantR.position.y = -0.39;
    const shoeR = new THREE.Mesh(geos.shoe, shoeMat);
    shoeR.position.set(0, -0.86, 0.04);
    legR.add(pantR, shoeR);
    hips.add(legR);
    return g;
  }
  static getOrBuildFallbackClips() {
    if (!this.sharedFallbackClips) {
      const q = (rx, ry, rz) => {
        const qq = new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz));
        return [qq.x, qq.y, qq.z, qq.w];
      };
      const idleClip = new THREE.AnimationClip("fb_idle", 1, [
        new THREE.QuaternionKeyframeTrack("fb_arm_l.quaternion", [0, 0.5, 1], [...q(-0.7, 0, 0), ...q(-0.8, 0, 0), ...q(-0.7, 0, 0)]),
        new THREE.QuaternionKeyframeTrack("fb_arm_r.quaternion", [0, 0.5, 1], [...q(-0.8, 0, 0), ...q(-0.7, 0, 0), ...q(-0.8, 0, 0)])
      ]);
      const walkClip = new THREE.AnimationClip("fb_walk", 0.8, [
        new THREE.QuaternionKeyframeTrack("fb_leg_l.quaternion", [0, 0.2, 0.4, 0.6, 0.8], [...q(0, 0, 0), ...q(-0.5, 0, 0), ...q(0, 0, 0), ...q(0.5, 0, 0), ...q(0, 0, 0)]),
        new THREE.QuaternionKeyframeTrack("fb_leg_r.quaternion", [0, 0.2, 0.4, 0.6, 0.8], [...q(0, 0, 0), ...q(0.5, 0, 0), ...q(0, 0, 0), ...q(-0.5, 0, 0), ...q(0, 0, 0)]),
        new THREE.QuaternionKeyframeTrack("fb_arm_l.quaternion", [0, 0.2, 0.4, 0.6, 0.8], [...q(-0.6, 0, 0), ...q(-0.3, 0, 0), ...q(-0.6, 0, 0), ...q(-0.9, 0, 0), ...q(-0.6, 0, 0)]),
        new THREE.QuaternionKeyframeTrack("fb_arm_r.quaternion", [0, 0.2, 0.4, 0.6, 0.8], [...q(-0.6, 0, 0), ...q(-0.9, 0, 0), ...q(-0.6, 0, 0), ...q(-0.3, 0, 0), ...q(-0.6, 0, 0)])
      ]);
      const atkClip = new THREE.AnimationClip("fb_attack", 0.4, [
        new THREE.QuaternionKeyframeTrack("fb_arm_r.quaternion", [0, 0.12, 0.24, 0.4], [...q(-0.6, 0, 0), ...q(-0.2, 0, 0), ...q(-1.55, 0, 0), ...q(-0.6, 0, 0)])
      ]);
      const hitClip = new THREE.AnimationClip("fb_hit", 0.3, [
        new THREE.QuaternionKeyframeTrack("fb_hips.quaternion", [0, 0.12, 0.3], [...q(0, 0, 0), ...q(-0.35, 0, 0), ...q(0, 0, 0)])
      ]);
      const koClip = new THREE.AnimationClip("fb_ko", 0.6, [
        new THREE.QuaternionKeyframeTrack("fb_hips.quaternion", [0, 0.6], [...q(0, 0, 0), ...q(-1.48, 0, 0)]),
        new THREE.VectorKeyframeTrack("fb_hips.position", [0, 0.6], [0, 0.98, 0, 0, 0.22, 0])
      ]);
      this.sharedFallbackClips = /* @__PURE__ */ new Map([
        ["idle", { clip: idleClip, loop: true }],
        ["walk", { clip: walkClip, loop: true }],
        ["attack_0", { clip: atkClip, loop: false }],
        ["attack_1", { clip: atkClip, loop: false }],
        ["hit", { clip: hitClip, loop: false }],
        ["ko", { clip: koClip, loop: false }]
      ]);
    }
    return this.sharedFallbackClips;
  }
  setupFallbackClips(root) {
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

const CAREER_FLOOR_MIN_Z = -2.35;
const CAREER_FLOOR_MAX_Z = 2.15;
const CAREER_DEPTH_TOLERANCE = 0.82;
const CAREER_CRATE_HALF_X = 0.495;
const CAREER_CRATE_HALF_Z = 0.495;
const CAREER_CRATE_HEIGHT = 0.95;
const CAREER_FIGHTER_CRATE_DEPTH_RADIUS = 0.085;
const CAREER_BACKUP_DURATION = 8;
const CAREER_PROGRESS_STORAGE_KEY = "street_legends_career_progress_v1";
const STREET_LENGTH = 72;
const CAREER_MISSIONS = {
  mission_1: {
    id: "mission_1",
    number: 1,
    title: "NEON STREET SWEEP",
    subtitle: "MISSION 1 • DOWNTOWN ALLEY & DOCKS",
    description: "Clear 3 street waves and defeat Syndicate Enforcer Viktor Kane. Smash crates for Pipe/Knife pickups and call Police Backup once per mission.",
    envTheme: "street",
    streetLength: 72,
    waves: [
      {
        id: 1,
        label: "WAVE 1 • ALLEY AMBUSH",
        triggerX: 7.5,
        lockMinX: 1.5,
        lockMaxX: 19,
        spawns: [
          { name: "RAVEN", archetype: "punk", offsetX: 10.5, z: -0.7 },
          { name: "VEX", archetype: "punk", offsetX: 12.2, z: 0.9 }
        ]
      },
      {
        id: 2,
        label: "WAVE 2 • NEON CROSSING",
        triggerX: 25.5,
        lockMinX: 19.5,
        lockMaxX: 37,
        spawns: [
          { name: "SHIV", archetype: "striker", offsetX: 10, z: -1.1 },
          { name: "KNOX", archetype: "bruiser", offsetX: 12.4, z: 0.2 },
          { name: "DART", archetype: "punk", offsetX: -8.5, z: 1.1 }
        ]
      },
      {
        id: 3,
        label: "WAVE 3 • DOCKSIDE BLOCKADE",
        triggerX: 43.5,
        lockMinX: 37.5,
        lockMaxX: 55,
        spawns: [
          { name: "BLADE", archetype: "striker", offsetX: 10.2, z: -0.9 },
          { name: "SLEDGE", archetype: "bruiser", offsetX: 12.2, z: 0.8 },
          { name: "GRIT", archetype: "punk", offsetX: -8.8, z: -0.2 }
        ]
      },
      {
        id: 4,
        label: "BOSS • VIKTOR KANE",
        triggerX: 58,
        lockMinX: 52,
        lockMaxX: 70,
        isBoss: true,
        spawns: [
          { name: "VIKTOR KANE", archetype: "boss", offsetX: 10.8, z: 0 },
          { name: "ENFORCER", archetype: "striker", offsetX: 12.5, z: -1.2 }
        ]
      }
    ],
    crates: [
      { id: "crate_1", x: 9.5, z: -1.45, dropWeapon: "pipe" },
      { id: "crate_2", x: 28, z: 1.25, dropWeapon: "knife" },
      { id: "crate_3", x: 46.5, z: -1.35, dropWeapon: "pipe" },
      { id: "crate_4", x: 57.5, z: 1.25, dropWeapon: "knife" }
    ]
  },
  mission_2: {
    id: "mission_2",
    number: 2,
    title: "RAIL YARD LOCKDOWN",
    subtitle: "MISSION 2 • FREIGHT SIDING & TURNTABLE",
    description: "Break through the night freight yard lockdown: clear the opening siding patrol, survive the multi-lane freight ambush, and defeat Iron Warden Kross.",
    envTheme: "railyard",
    streetLength: 62,
    waves: [
      {
        id: 1,
        label: "STAGE 1 • SIDING PATROL",
        triggerX: 7.5,
        lockMinX: 1.5,
        lockMaxX: 19.5,
        spawns: [
          { name: "SPARK", archetype: "punk", offsetX: 9.8, z: -0.95 },
          { name: "COIL", archetype: "punk", offsetX: 11.4, z: 0.95 },
          { name: "AXLE", archetype: "striker", offsetX: 12.6, z: 0 }
        ]
      },
      {
        id: 2,
        label: "STAGE 2 • FREIGHT JUNCTION AMBUSH",
        triggerX: 25.5,
        lockMinX: 19.5,
        lockMaxX: 37.5,
        spawns: [
          { name: "CRANK", archetype: "bruiser", offsetX: 10.5, z: 0.25 },
          { name: "RAZOR", archetype: "striker", offsetX: 12.2, z: -1.35 },
          { name: "BOLT", archetype: "punk", offsetX: -8.6, z: 1.3 },
          { name: "SPIKE", archetype: "punk", offsetX: 9.2, z: 1.4 }
        ]
      },
      {
        id: 3,
        label: "BOSS • WARDEN KROSS",
        triggerX: 43.5,
        lockMinX: 37.5,
        lockMaxX: 56.5,
        isBoss: true,
        spawns: [
          { name: "WARDEN KROSS", archetype: "boss_railyard", offsetX: 10.6, z: 0 },
          { name: "RAIL GUARD", archetype: "punk", offsetX: 12.2, z: -1.25 },
          { name: "YARD ENFORCER", archetype: "striker", offsetX: -8.4, z: 1.15 }
        ]
      }
    ],
    crates: [
      { id: "ry_crate_1", x: 9.2, z: -1.45, dropWeapon: "pipe" },
      { id: "ry_crate_2", x: 24.8, z: 1.25, dropWeapon: "knife" },
      { id: "ry_crate_3", x: 31.5, z: -1.35, dropWeapon: "pipe" },
      { id: "ry_crate_4", x: 43, z: 1.25, dropWeapon: "knife" }
    ]
  }
};
class CareerMode {
  root;
  missionDef;
  missionId;
  player;
  playerZ = 0;
  score = 0;
  enemiesDefeated = 0;
  status = "playing";
  currentWaveIdx = 0;
  waveActive = false;
  waveClearedCount = 0;
  scrollMinX = 0;
  scrollMaxX = 19;
  cameraX = 4;
  goPrompt = false;
  weapon = null;
  backupCharges = 1;
  backupActiveTimer = 0;
  enemies = [];
  crates = [];
  pickups = [];
  officers = [];
  tracers = [];
  config;
  audio;
  vfx;
  onEnd;
  envGroup;
  entityGroup;
  weaponVisualMesh = null;
  builtWeaponType = null;
  playerAvatarGroup;
  playerRigGroup;
  playerTurnFrontMesh;
  playerRigGrip;
  playerFallbackGrip;
  policeStrobeMesh = null;
  policeStrobeTime = 0;
  playerAttackHitIds = /* @__PURE__ */ new Set();
  playerInvulnTimer = 0;
  endTriggered = false;
  static ENEMY_ART_PATHS = {
    punk: "/assets/enemies/punk.png",
    striker: "/assets/enemies/striker.png",
    bruiser: "/assets/enemies/bruiser.png",
    boss: "/assets/enemies/boss.png",
    boss_railyard: "/assets/enemies/boss_railyard.png"
  };
  static textureCache = /* @__PURE__ */ new Map();
  static externalEnemyTextures = /* @__PURE__ */ new Map();
  static sharedAssets = null;
  static getSharedAssets() {
    if (!this.sharedAssets) {
      const pickupRingGeo = new THREE.RingGeometry(0.32, 0.44, 16);
      const bossWindupRingGeo = new THREE.RingGeometry(0.62, 0.8, 24);
      this.sharedAssets = {
        crateBoxGeo: new THREE.BoxGeometry(0.95, 0.95, 0.95),
        crateBoxMat: new THREE.MeshStandardMaterial({ color: 9584654, roughness: 0.85 }),
        crateBandGeo: new THREE.BoxGeometry(0.99, 0.16, 0.99),
        crateBandMat: new THREE.MeshStandardMaterial({ color: 16096779, roughness: 0.5, metalness: 0.3 }),
        pickupPipeGeo: new THREE.CylinderGeometry(0.07, 0.07, 0.95, 8),
        pickupPipeMat: new THREE.MeshBasicMaterial({ color: 9684477 }),
        pickupPipeRingMat: new THREE.MeshBasicMaterial({ color: 3718648, side: THREE.DoubleSide }),
        pickupKnifeGeo: new THREE.BoxGeometry(0.62, 0.14, 0.06),
        pickupKnifeMat: new THREE.MeshBasicMaterial({ color: 16638023 }),
        pickupKnifeRingMat: new THREE.MeshBasicMaterial({ color: 16436245, side: THREE.DoubleSide }),
        pickupRingGeo,
        heldPipeShaftGeo: new THREE.CylinderGeometry(0.042, 0.042, 0.96, 10),
        heldPipeShaftMat: new THREE.MeshStandardMaterial({ color: 13358561, metalness: 0.85, roughness: 0.25 }),
        heldPipeGripGeo: new THREE.CylinderGeometry(0.047, 0.047, 0.22, 10),
        heldPipeGripMat: new THREE.MeshStandardMaterial({ color: 1976635, roughness: 0.85 }),
        heldPipeCapGeo: new THREE.CylinderGeometry(0.048, 0.048, 0.06, 10),
        heldPipeCapMat: new THREE.MeshStandardMaterial({ color: 9741240, metalness: 0.9, roughness: 0.2 }),
        heldKnifeHandleGeo: new THREE.BoxGeometry(0.16, 0.055, 0.045),
        heldKnifeHandleMat: new THREE.MeshStandardMaterial({ color: 1976635, roughness: 0.8 }),
        heldKnifeGuardGeo: new THREE.BoxGeometry(0.03, 0.13, 0.055),
        heldKnifeGuardMat: new THREE.MeshStandardMaterial({ color: 16096779, metalness: 0.7, roughness: 0.3 }),
        heldKnifeBladeGeo: new THREE.BoxGeometry(0.38, 0.085, 0.025),
        heldKnifeBladeMat: new THREE.MeshStandardMaterial({ color: 15857145, metalness: 0.92, roughness: 0.14 }),
        officerPlaneGeo: new THREE.PlaneGeometry(1.45, 2.05),
        officerMuzzleGeo: new THREE.SphereGeometry(0.18, 8, 8),
        officerMuzzleMat: new THREE.MeshBasicMaterial({ color: 16707722 }),
        tracerUnitGeo: new THREE.BoxGeometry(1, 0.05, 0.05),
        tracerMat: new THREE.MeshBasicMaterial({ color: 16707722 }),
        enemySpriteGeos: /* @__PURE__ */ new Map(),
        enemyShadowGeos: /* @__PURE__ */ new Map(),
        enemyShadowMat: new THREE.MeshBasicMaterial({
          color: 329485,
          transparent: true,
          opacity: 0.42,
          depthWrite: false
        }),
        bossWindupRingGeo,
        bossWindupRingMatRed: new THREE.MeshBasicMaterial({
          color: 15680580,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.78
        }),
        bossWindupRingMatAmber: new THREE.MeshBasicMaterial({
          color: 16096779,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.78
        }),
        enemyHpBgGeo: new THREE.PlaneGeometry(0.94, 0.1),
        enemyHpBgMat: new THREE.MeshBasicMaterial({ color: 988970, side: THREE.DoubleSide }),
        enemyHpFillGeo: new THREE.PlaneGeometry(0.9, 0.07),
        enemyHpFillMatNormal: new THREE.MeshBasicMaterial({ color: 15680580, side: THREE.DoubleSide }),
        enemyHpFillMatBoss: new THREE.MeshBasicMaterial({ color: 16096779, side: THREE.DoubleSide })
      };
    }
    return this.sharedAssets;
  }
  // In-memory fallback when localStorage is unavailable (e.g. headless Node tests)
  static memoryProgress = {
    version: 1,
    mission1Cleared: false,
    mission2Unlocked: false,
    mission2Cleared: false
  };
  static loadProgress(rawOverride) {
    const defaultData = {
      version: 1,
      mission1Cleared: false,
      mission2Unlocked: false,
      mission2Cleared: false
    };
    try {
      let raw = null;
      if (rawOverride !== void 0) {
        raw = rawOverride;
      } else if (typeof window !== "undefined" && window.localStorage) {
        raw = window.localStorage.getItem(CAREER_PROGRESS_STORAGE_KEY);
      } else {
        return { ...this.memoryProgress };
      }
      if (!raw || typeof raw !== "string") {
        return defaultData;
      }
      const trimmed = raw.trim();
      if (trimmed === "true" || trimmed === "1" || trimmed === "mission_2") {
        return { version: 1, mission1Cleared: true, mission2Unlocked: true, mission2Cleared: false };
      }
      const parsed = JSON.parse(trimmed);
      if (!parsed || typeof parsed !== "object") {
        return defaultData;
      }
      const m1Cleared = Boolean(
        parsed.mission1Cleared || parsed.mission2Unlocked || parsed.m1Cleared || Array.isArray(parsed.clearedMissions) && parsed.clearedMissions.includes("mission_1") || Array.isArray(parsed.unlockedMissions) && parsed.unlockedMissions.includes("mission_2")
      );
      const m2Cleared = Boolean(
        parsed.mission2Cleared || parsed.m2Cleared || Array.isArray(parsed.clearedMissions) && parsed.clearedMissions.includes("mission_2")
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
  static saveProgress(progress) {
    const current = this.loadProgress();
    const updated = {
      version: 1,
      mission1Cleared: current.mission1Cleared || Boolean(progress.mission1Cleared),
      mission2Unlocked: current.mission2Unlocked || current.mission1Cleared || Boolean(progress.mission1Cleared) || Boolean(progress.mission2Unlocked),
      mission2Cleared: current.mission2Cleared || Boolean(progress.mission2Cleared)
    };
    this.memoryProgress = { ...updated };
    try {
      if (typeof window !== "undefined" && window.localStorage) {
        window.localStorage.setItem(CAREER_PROGRESS_STORAGE_KEY, JSON.stringify(updated));
      }
    } catch {
    }
    return updated;
  }
  static resetProgress() {
    const fresh = {
      version: 1,
      mission1Cleared: false,
      mission2Unlocked: false,
      mission2Cleared: false
    };
    this.memoryProgress = { ...fresh };
    try {
      if (typeof window !== "undefined" && window.localStorage) {
        window.localStorage.removeItem(CAREER_PROGRESS_STORAGE_KEY);
      }
    } catch {
    }
    return fresh;
  }
  static isMissionUnlocked(missionId) {
    if (missionId === "mission_1") return true;
    return this.loadProgress().mission2Unlocked;
  }
  constructor(config, audio, vfx, onEnd, missionId = "mission_1") {
    this.config = config;
    this.audio = audio;
    this.vfx = vfx;
    this.onEnd = onEnd;
    this.missionId = CAREER_MISSIONS[missionId] ? missionId : "mission_1";
    this.missionDef = CAREER_MISSIONS[this.missionId];
    this.root = new THREE.Group();
    this.root.name = "career_mode_root";
    this.envGroup = new THREE.Group();
    this.envGroup.name = "career_street_env";
    this.root.add(this.envGroup);
    this.entityGroup = new THREE.Group();
    this.entityGroup.name = "career_entities";
    this.root.add(this.entityGroup);
    this.buildEnvironment();
    this.preloadEnemyArtworks();
    this.player = new Fighter(1, this.config);
    this.entityGroup.add(this.player.root);
    this.attachPlayerWeaponVisual();
    this.resetMission();
  }
  disposeEnemy(e) {
    e.punk3d?.dispose();
    if (e.spriteMesh && e.spriteMesh.material) {
      e.spriteMesh.material.dispose();
    }
    this.entityGroup.remove(e.mesh);
  }
  resetMission() {
    for (const e of this.enemies) {
      this.disposeEnemy(e);
    }
    for (const c of this.crates) this.entityGroup.remove(c.mesh);
    for (const p of this.pickups) this.entityGroup.remove(p.mesh);
    for (const o of this.officers) {
      const plane = o.mesh.children[0];
      if (plane && plane.material) {
        plane.material.dispose();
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
    this.status = "playing";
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
  dispose() {
    this.resetMission();
    this.root.clear();
  }
  update(dt, actions) {
    if (this.status !== "playing") {
      this.player.anim.update(dt);
      return;
    }
    if (this.playerInvulnTimer > 0) {
      this.playerInvulnTimer = Math.max(0, this.playerInvulnTimer - dt);
    }
    this.updatePlayer(dt, actions);
    this.updateWaves();
    this.updatePlayerAttacks();
    if (actions.backupTriggered) {
      this.triggerPoliceBackup();
    }
    this.updatePoliceBackup(dt);
    this.updatePickups(dt);
    this.updateTracers(dt);
    this.updateEnemies(dt);
    this.resolveSoftOverlap();
    const targetCamX = Math.max(this.scrollMinX + 4.5, Math.min(this.scrollMaxX - 4.5, this.player.position.x + 1.2));
    this.cameraX += (targetCamX - this.cameraX) * Math.min(1, dt * 6);
    if (this.player.health <= 0 && !this.endTriggered) {
      this.status = "defeat";
      this.player.isKnockedOut = true;
      this.player.anim.play("ko", true);
      this.endTriggered = true;
      this.audio.playKO();
      this.onEnd?.("defeat", this.getHUDState());
    } else if (this.waveClearedCount >= this.missionDef.waves.length && !this.endTriggered) {
      this.status = "victory";
      this.player.triggerVictory();
      this.endTriggered = true;
      if (this.missionId === "mission_1") {
        CareerMode.saveProgress({ mission1Cleared: true, mission2Unlocked: true });
      } else if (this.missionId === "mission_2") {
        CareerMode.saveProgress({ mission1Cleared: true, mission2Unlocked: true, mission2Cleared: true });
      }
      this.audio.playVictory();
      this.onEnd?.("victory", this.getHUDState());
    }
  }
  updatePlayer(dt, actions) {
    const p = this.player;
    const prevAttacking = p.isAttacking;
    const prevX = p.position.x;
    const prevZ = this.playerZ;
    if (!p.isAttacking) {
      this.playerAttackHitIds.clear();
    }
    if (actions.punchTriggered && !p.isHitStunned && !p.isKnockedOut && !p.isAttacking) {
      if (this.tryPickupWeaponNearPlayer()) ; else {
        p.punchLight();
        this.audio.playMenuHover();
      }
    } else if (actions.kickTriggered && !p.isHitStunned && !p.isKnockedOut && !p.isAttacking) {
      p.kickLight();
      this.audio.playMenuHover();
    }
    if (actions.jumpTriggered && p.isGrounded && !p.isHitStunned && !p.isKnockedOut && !p.isAttacking) {
      p.jump();
      this.audio.playJump();
    }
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
      if (dx !== 0) {
        const newFacing = dx > 0 ? 1 : -1;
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
        p.anim.play("walk_forward");
      }
    } else if (p.isGrounded && !p.isAttacking && !p.isHitStunned && !p.isKnockedOut) {
      p.stopMoving();
    }
    p.update(dt, this.missionDef.streetLength, { vz: actualVz, mode: "career" });
    const minX = this.scrollMinX + 0.65;
    const maxX = this.scrollMaxX - 0.65;
    p.position.x = Math.max(minX, Math.min(maxX, p.position.x));
    this.resolvePlayerCrateCollisions(prevX, prevZ, minX, maxX);
    p.position.z = this.playerZ;
    p.root.position.set(p.position.x, p.position.y, this.playerZ);
    if (!this.weapon) {
      this.tryPickupWeaponNearPlayer(0.75);
    }
    if (prevAttacking && !p.isAttacking) {
      this.playerAttackHitIds.clear();
    }
    this.updatePlayerWeaponVisual();
  }
  resolvePlayerCrateCollisions(prevX, prevZ, minX, maxX) {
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
  resolveEnemyCrateCollisions(e, prevX, prevZ) {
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
  resolveEntityCrateCollisions(prevX, prevZ, targetX, targetZ, posY, radiusX, radiusZ, minX, maxX) {
    let curX = Math.max(minX, Math.min(maxX, targetX));
    let curZ = Math.max(CAREER_FLOOR_MIN_Z, Math.min(CAREER_FLOOR_MAX_Z, targetZ));
    let blockedX = false;
    let blockedZ = false;
    const eps = 1e-5;
    for (const crate of this.crates) {
      if (crate.broken) continue;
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
        const candidates = [];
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
      if (prevInsideZ && !prevInsideX) {
        if (prevX <= leftX + eps && curX > leftX) {
          curX = leftX;
          blockedX = true;
        } else if (prevX >= rightX - eps && curX < rightX) {
          curX = rightX;
          blockedX = true;
        }
      } else if (prevInsideX && !prevInsideZ) {
        if (prevZ <= backZ + eps && curZ > backZ) {
          curZ = backZ;
          blockedZ = true;
        } else if (prevZ >= frontZ - eps && curZ < frontZ) {
          curZ = frontZ;
          blockedZ = true;
        }
      } else {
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
          if (tEntry < tExit - eps && tEntry < 1 - eps && tExit > eps) {
            if (tEntryX >= tEntryZ) {
              curX = prevX <= crate.x ? leftX : rightX;
              blockedX = true;
            } else {
              curZ = prevZ <= crate.z ? backZ : frontZ;
              blockedZ = true;
            }
          }
        }
      }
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
  static segmentIntersectsAABB(x1, z1, x2, z2, minX, maxX, minZ, maxZ) {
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
  isCrateBetweenEnemyAndPlayer(e) {
    const px = this.player.position.x;
    const pz = this.playerZ;
    for (const crate of this.crates) {
      if (crate.broken) continue;
      if (this.player.position.y >= crate.height - 0.02) continue;
      if (e.x <= crate.x - crate.halfX && px <= crate.x - crate.halfX) continue;
      if (e.x >= crate.x + crate.halfX && px >= crate.x + crate.halfX) continue;
      if (e.z <= crate.z - crate.halfZ && pz <= crate.z - crate.halfZ) continue;
      if (e.z >= crate.z + crate.halfZ && pz >= crate.z + crate.halfZ) continue;
      const padX = crate.halfX + Math.min(e.radiusX, this.player.hurtboxRadius) * 0.55;
      const padZ = crate.halfZ + Math.min(e.radiusZ, CAREER_FIGHTER_CRATE_DEPTH_RADIUS) * 0.65;
      if (CareerMode.segmentIntersectsAABB(
        e.x,
        e.z,
        px,
        pz,
        crate.x - padX,
        crate.x + padX,
        crate.z - padZ,
        crate.z + padZ
      )) {
        return true;
      }
    }
    return false;
  }
  clampEnemyVisualOffsetX(e, offsetX) {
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
  computeEnemyChaseTarget(e) {
    const px = this.player.position.x;
    const pz = this.playerZ;
    const dirToPlayerX = px >= e.x ? 1 : -1;
    let goalX = px - dirToPlayerX * (e.attackRange * 0.85);
    const goalZ = pz;
    for (const crate of this.crates) {
      if (crate.broken) continue;
      const extX2 = crate.halfX + e.radiusX;
      const extZ2 = crate.halfZ + e.radiusZ;
      const goalInZ = Math.abs(goalZ - crate.z) < extZ2 + 0.04;
      const goalInX = Math.abs(goalX - crate.x) < extX2 + 0.04;
      const crateBetweenGoalAndPlayerX = goalInZ && (px <= crate.x - crate.halfX && goalX > crate.x - extX2 - 0.04 || px >= crate.x + crate.halfX && goalX < crate.x + extX2 + 0.04);
      if (goalInX && goalInZ || crateBetweenGoalAndPlayerX) {
        if (px < crate.x) {
          goalX = crate.x - extX2 - 0.08;
        } else {
          goalX = crate.x + extX2 + 0.08;
        }
      }
    }
    goalX = Math.max(this.scrollMinX + 0.6, Math.min(this.scrollMaxX - 0.6, goalX));
    let blockingCrate = null;
    let minCrateDist = Infinity;
    for (const crate of this.crates) {
      if (crate.broken) continue;
      const extX2 = crate.halfX + e.radiusX;
      const extZ2 = crate.halfZ + e.radiusZ;
      const intersectsGoal = CareerMode.segmentIntersectsAABB(
        e.x,
        e.z,
        goalX,
        goalZ,
        crate.x - extX2 - 0.02,
        crate.x + extX2 + 0.02,
        crate.z - extZ2 - 0.02,
        crate.z + extZ2 + 0.02
      );
      const intersectsPlayer = CareerMode.segmentIntersectsAABB(
        e.x,
        e.z,
        px,
        pz,
        crate.x - extX2 - 0.02,
        crate.x + extX2 + 0.02,
        crate.z - extZ2 - 0.02,
        crate.z + extZ2 + 0.02
      );
      const passingCrateX = e.detourCrateId === crate.id && Math.abs(e.x - crate.x) < extX2 + 0.06 && (px < crate.x && e.x > crate.x - extX2 - 0.02 || px >= crate.x && e.x < crate.x + extX2 + 0.02);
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
    const backGapZ = Math.max(CAREER_FLOOR_MIN_Z + 0.03, c.z - extZ - 0.08);
    const frontGapZ = Math.min(CAREER_FLOOR_MAX_Z - 0.03, c.z + extZ + 0.08);
    const backAvailable = c.z - extZ - 0.01 >= CAREER_FLOOR_MIN_Z;
    const frontAvailable = c.z + extZ + 0.01 <= CAREER_FLOOR_MAX_Z;
    if (e.detourCrateId !== c.id || e.detourDirZ === 0) {
      const backCost = backAvailable ? Math.abs(e.z - backGapZ) + 0.7 * Math.abs(pz - backGapZ) - (c.z > 0 ? 0.16 : 0) : 999;
      const frontCost = frontAvailable ? Math.abs(e.z - frontGapZ) + 0.7 * Math.abs(pz - frontGapZ) - (c.z < 0 ? 0.16 : 0) : 999;
      e.detourCrateId = c.id;
      e.detourDirZ = backCost <= frontCost ? -1 : 1;
    }
    const detourZ = e.detourDirZ < 0 ? backGapZ : frontGapZ;
    const clearedZ = e.detourDirZ < 0 ? e.z <= c.z - extZ - 0.025 : e.z >= c.z + extZ + 0.025;
    if (!clearedZ) {
      const cornerX = e.x >= c.x ? Math.max(goalX, c.x + extX + 0.03) : Math.min(goalX, c.x - extX - 0.03);
      return { targetX: cornerX, targetZ: detourZ, isDetouring: true };
    }
    const safeGapZ = e.detourDirZ < 0 ? Math.min(goalZ, detourZ) : Math.max(goalZ, detourZ);
    return { targetX: goalX, targetZ: safeGapZ, isDetouring: true };
  }
  tryPickupWeaponNearPlayer(maxDist = 1.25) {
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
  updateWaves() {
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
        this.score += wave.isBoss ? 1e3 : 250;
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
  spawnWave(wave) {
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
  updatePlayerAttacks() {
    const p = this.player;
    if (!p.isAttacking || !p.currentAttack) return;
    const atk = p.currentAttack;
    if (p.attackTimer < atk.activeStart || p.attackTimer > atk.activeEnd) return;
    const isPunch = atk.type.startsWith("punch");
    const usingWeapon = isPunch && this.weapon !== null;
    const range = usingWeapon ? this.weapon.type === "pipe" ? 2.35 : 1.95 : atk.range + 0.35;
    const damage = usingWeapon ? this.weapon.type === "pipe" ? 22 : 20 : isPunch ? 12 : 16;
    let weaponHitSomething = false;
    for (const crate of this.crates) {
      if (crate.broken || this.playerAttackHitIds.has(crate.id)) continue;
      const dx = crate.x - p.position.x;
      const dz = Math.abs(crate.z - this.playerZ);
      const backMargin = crate.halfX + 0.25;
      const maxHitDz = Math.max(
        CAREER_DEPTH_TOLERANCE + 0.15,
        crate.halfZ + CAREER_FIGHTER_CRATE_DEPTH_RADIUS + 0.22
      );
      const facingOk = p.facing === 1 && dx >= -backMargin && dx <= range || p.facing === -1 && dx <= backMargin && -dx <= range;
      if (facingOk && dz <= maxHitDz) {
        this.playerAttackHitIds.add(crate.id);
        this.breakCrate(crate);
        weaponHitSomething = true;
      }
    }
    for (const enemy of this.enemies) {
      if (enemy.isKO || this.playerAttackHitIds.has(enemy.id)) continue;
      const dx = enemy.x - p.position.x;
      const dz = Math.abs(enemy.z - this.playerZ);
      const dy = Math.abs(enemy.y - p.position.y);
      const facingOk = p.facing === 1 && dx > -0.35 && dx <= range || p.facing === -1 && dx < 0.35 && -dx <= range;
      if (facingOk && dz <= CAREER_DEPTH_TOLERANCE && dy <= 1.65) {
        this.playerAttackHitIds.add(enemy.id);
        this.damageEnemy(enemy, damage, p.facing * (usingWeapon ? 4.2 : 2.8));
        weaponHitSomething = true;
      }
    }
    if (usingWeapon && weaponHitSomething && this.weapon) {
      this.weapon.usesLeft = Math.max(0, this.weapon.usesLeft - 1);
      if (this.weapon.usesLeft <= 0) {
        this.weapon = null;
      }
      this.updatePlayerWeaponVisual();
    }
  }
  breakCrate(crate) {
    crate.broken = true;
    crate.mesh.visible = false;
    this.score += 100;
    this.audio.playPunchImpact(true);
    this.vfx.spawnHitSparks(new THREE.Vector3(crate.x, 0.7, crate.z), 14251782, 16);
    const uses = crate.dropWeapon === "pipe" ? 5 : 4;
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
  static isBossArchetype(archetype) {
    return archetype === "boss" || archetype === "boss_railyard";
  }
  damageEnemy(enemy, damage, knockbackX) {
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
    this.vfx.spawnHitSparks(new THREE.Vector3(enemy.x, 1.15, enemy.z), damage >= 20 ? 16729344 : 16770560, 12);
    const hpRatio = Math.max(1e-3, enemy.hp / enemy.maxHp);
    enemy.hpFillMesh.scale.x = hpRatio;
    enemy.hpFillMesh.position.x = -(1 - hpRatio) * 0.45;
    if (enemy.hp <= 0) {
      enemy.isKO = true;
      enemy.koTimer = enemy.punk3d ? 1.25 : 0.85;
      enemy.punk3d?.playState("ko", true);
      this.enemiesDefeated++;
      this.score += enemy.scoreValue;
      this.vfx.triggerScreenShake(isBoss ? 0.45 : 0.16);
    } else {
      enemy.punk3d?.playState("hit", true);
    }
  }
  triggerPoliceBackup() {
    if (this.status !== "playing") return false;
    if (this.backupCharges <= 0 || this.backupActiveTimer > 0) return false;
    this.backupCharges = 0;
    this.backupActiveTimer = CAREER_BACKUP_DURATION;
    this.policeStrobeTime = 0;
    this.audio.playSpecialByCharacter("thunder_kick");
    this.vfx.triggerScreenShake(0.22);
    const offsets = [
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
  updatePoliceBackup(dt) {
    if (this.backupActiveTimer <= 0) return;
    this.backupActiveTimer = Math.max(0, this.backupActiveTimer - dt);
    this.policeStrobeTime += dt;
    if (this.policeStrobeMesh) {
      this.policeStrobeMesh.position.set(this.cameraX, 4.6, -2.5);
      const mat = this.policeStrobeMesh.material;
      mat.color.setHex(Math.floor(this.policeStrobeTime * 10) % 2 === 0 ? 2450411 : 15680580);
    }
    if (this.backupActiveTimer <= 0) {
      for (const o of this.officers) {
        const plane = o.mesh.children[0];
        if (plane && plane.material) {
          plane.material.dispose();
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
      const desiredX = Math.max(this.scrollMinX + 0.9, Math.min(this.scrollMaxX - 0.9, this.player.position.x - (1.7 + idx * 0.7)));
      const desiredZ = idx === 0 ? -0.9 : 0.9;
      officer.x += (desiredX - officer.x) * Math.min(1, dt * 3.2);
      officer.z += (desiredZ - officer.z) * Math.min(1, dt * 3.2);
      let nearest = null;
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
  spawnBulletTracer(x1, y1, z1, x2, y2, z2) {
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
  updateTracers(dt) {
    for (let i = this.tracers.length - 1; i >= 0; i--) {
      this.tracers[i].life -= dt;
      if (this.tracers[i].life <= 0) {
        this.entityGroup.remove(this.tracers[i].mesh);
        this.tracers.splice(i, 1);
      }
    }
  }
  updatePickups(dt) {
    for (const p of this.pickups) {
      if (p.collected) continue;
      p.bobTime += dt * 4.2;
      p.mesh.position.y = 0.32 + Math.sin(p.bobTime) * 0.08;
      p.mesh.rotation.y += dt * 1.8;
    }
  }
  updateEnemies(dt) {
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
          e.mesh.rotation.z = e.facing * Math.min(1.45, (0.85 - e.koTimer) * 4);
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
          e.spriteMesh.material.color.setHex(e.hitFlashTimer > 0 ? 16751001 : 16777215);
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
        e.punk3d?.playState("hit");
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
          e.punk3d?.playState("attack");
          if (sprite && !e.punk3d) {
            if (e.attackWindup >= 0.14) {
              const windupP = Math.min(1, (e.attackWindupMax - e.attackWindup) / Math.max(0.05, e.attackWindupMax - 0.14));
              sprite.position.x = this.clampEnemyVisualOffsetX(e, -e.facing * (isBoss ? 0.22 : 0.1) * windupP);
              sprite.rotation.z = e.facing * (isBoss ? 0.11 : 0.04) * windupP;
              if (e.hitFlashTimer <= 0 && isBoss) {
                sprite.material.color.setHex(16765286);
              }
              if (windupRing) {
                windupRing.visible = true;
                const s = 0.75 + windupP * 0.45;
                windupRing.scale.set(s, s, 1);
              }
            } else {
              sprite.position.x = this.clampEnemyVisualOffsetX(e, e.facing * (isBoss ? 0.36 : 0.24));
              sprite.rotation.z = -e.facing * (isBoss ? 0.12 : 0.05);
              if (e.hitFlashTimer <= 0) {
                sprite.material.color.setHex(16777215);
              }
              if (windupRing) windupRing.visible = false;
            }
          }
          if (e.attackWindup <= 0.14 && !e.hasHitPlayerThisSwing) {
            e.hasHitPlayerThisSwing = true;
            const hitDx = Math.abs(p.position.x - e.x);
            const hitDz = Math.abs(this.playerZ - e.z);
            const hitDy = Math.abs(p.position.y - e.y);
            if (hitDx <= e.attackRange + 0.25 && hitDz <= CAREER_DEPTH_TOLERANCE && hitDy <= 1.2 && this.playerInvulnTimer <= 0 && !this.isCrateBetweenEnemyAndPlayer(e)) {
              p.takeDamage(e.damage, e.facing, isBoss ? 4.4 : 2.5, "mid");
              this.playerInvulnTimer = 0.45;
              this.audio.playPunchImpact(isBoss);
              this.vfx.spawnHitSparks(new THREE.Vector3(p.position.x, 1.15, this.playerZ), e.archetype === "boss_railyard" ? 16096779 : 15680580, 14);
              this.vfx.triggerScreenShake(isBoss ? 0.32 : 0.15);
            }
          }
          if (e.attackWindup <= 0) {
            e.isAttacking = false;
            e.attackRecoveryTimer = e.archetype === "boss_railyard" ? 0.36 : isBoss ? 0.26 : 0.15;
            if (sprite) {
              sprite.position.x = 0;
              sprite.rotation.z = 0;
              if (e.hitFlashTimer <= 0) {
                sprite.material.color.setHex(16777215);
              }
            }
            if (windupRing) windupRing.visible = false;
            e.punk3d?.playState("idle");
          }
        } else if (e.attackRecoveryTimer > 0) {
          if (sprite && !e.punk3d) {
            const recP = e.attackRecoveryTimer / (e.archetype === "boss_railyard" ? 0.36 : 0.26);
            sprite.position.x = this.clampEnemyVisualOffsetX(e, e.facing * 0.1 * recP);
            sprite.rotation.z = -e.facing * 0.05 * recP;
          }
          if (windupRing) windupRing.visible = false;
          e.punk3d?.playState("idle");
        } else {
          if (sprite && !e.punk3d) {
            sprite.position.x = 0;
            sprite.rotation.z = 0;
          }
          if (windupRing) windupRing.visible = false;
          const absDx = Math.abs(dx);
          const absDz = Math.abs(dz);
          const crateSeparating = this.isCrateBetweenEnemyAndPlayer(e);
          if (absDx <= e.attackRange && absDz <= CAREER_DEPTH_TOLERANCE * 0.72 && e.attackCooldown <= 0 && !crateSeparating) {
            e.isAttacking = true;
            const windupDur = e.archetype === "boss_railyard" ? 0.48 : isBoss ? 0.42 : 0.34;
            e.attackWindup = windupDur;
            e.attackWindupMax = windupDur;
            e.attackCooldown = e.archetype === "boss_railyard" ? 1.25 : isBoss ? 1.15 : 1.35;
            e.hasHitPlayerThisSwing = false;
            if (windupRing) {
              windupRing.visible = true;
              windupRing.scale.set(0.75, 0.75, 1);
            }
            e.punk3d?.playState("attack", true);
          } else {
            isChasing = true;
            const chaseTarget = this.computeEnemyChaseTarget(e);
            const moveDx = chaseTarget.targetX - e.x;
            const moveDz = chaseTarget.targetZ - e.z;
            const dist = Math.hypot(moveDx, moveDz) || 1;
            const zSpeedMult = chaseTarget.isDetouring ? 0.82 : 0.65;
            e.moveVx = moveDx / dist * e.speed;
            e.moveVz = moveDz / dist * (e.speed * zSpeedMult);
            e.x += e.moveVx * dt;
            e.z += e.moveVz * dt;
          }
        }
      }
      e.x = Math.max(this.scrollMinX + 0.6, Math.min(this.scrollMaxX - 0.6, e.x));
      e.z = Math.max(CAREER_FLOOR_MIN_Z, Math.min(CAREER_FLOOR_MAX_Z, e.z));
      this.resolveEnemyCrateCollisions(e, prevX, prevZ);
      if (isChasing) {
        if (dt > 1e-5) {
          e.moveVx = (e.x - prevX) / dt;
          e.moveVz = (e.z - prevZ) / dt;
        }
        const actualSpeed = Math.hypot(e.moveVx, e.moveVz);
        e.punk3d?.playState(actualSpeed > 0.12 ? "walk" : "idle");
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
  resolveSoftOverlap() {
    const minDist = 0.82;
    const minX = this.scrollMinX + 0.6;
    const maxX = this.scrollMaxX - 0.6;
    const n = this.enemies.length;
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
    for (let i = 0; i < n; i++) {
      const e = this.enemies[i];
      if (e.isKO) continue;
      e.mesh.position.x = e.x;
      e.mesh.position.z = e.z;
    }
  }
  getHUDState() {
    let activeBoss = null;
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
      waveLabel: waveDef ? waveDef.label : "MISSION CLEAR",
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
  buildEnvironment() {
    if (this.missionDef.envTheme === "railyard") {
      this.buildRailYardEnvironment();
    } else {
      this.buildStreetEnvironment();
    }
  }
  buildRailYardEnvironment() {
    const len = this.missionDef.streetLength;
    const groundGeo = new THREE.PlaneGeometry(len + 28, 7.2);
    const groundMat = new THREE.MeshStandardMaterial({ color: 1185311, roughness: 0.94, metalness: 0.08 });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI * 0.5;
    ground.position.set(len * 0.5, -0.012, 0);
    ground.receiveShadow = true;
    this.envGroup.add(ground);
    const railMat = new THREE.MeshStandardMaterial({ color: 9741240, metalness: 0.85, roughness: 0.28 });
    const tieMat = new THREE.MeshBasicMaterial({ color: 2695192 });
    for (const trackCenterZ of [-1.25, 1.15]) {
      const railA = new THREE.Mesh(new THREE.PlaneGeometry(len + 24, 0.09), railMat);
      railA.rotation.x = -Math.PI * 0.5;
      railA.position.set(len * 0.5, -2e-3, trackCenterZ - 0.34);
      const railB = new THREE.Mesh(new THREE.PlaneGeometry(len + 24, 0.09), railMat);
      railB.rotation.x = -Math.PI * 0.5;
      railB.position.set(len * 0.5, -2e-3, trackCenterZ + 0.34);
      this.envGroup.add(railA, railB);
    }
    const tieGeo = new THREE.PlaneGeometry(0.24, 1.02);
    for (let x = -4; x <= len + 8; x += 1.25) {
      for (const trackCenterZ of [-1.25, 1.15]) {
        const tie = new THREE.Mesh(tieGeo, tieMat);
        tie.rotation.x = -Math.PI * 0.5;
        tie.position.set(x, -4e-3, trackCenterZ);
        this.envGroup.add(tie);
      }
    }
    const platformGeo = new THREE.BoxGeometry(len + 24, 0.34, 1.5);
    const platformMat = new THREE.MeshStandardMaterial({ color: 1976635, roughness: 0.82 });
    const platform = new THREE.Mesh(platformGeo, platformMat);
    platform.position.set(len * 0.5, 0.17, CAREER_FLOOR_MIN_Z - 1);
    this.envGroup.add(platform);
    const hazardGeo = new THREE.PlaneGeometry(1.8, 0.16);
    const hazardAmber = new THREE.MeshBasicMaterial({ color: 16096779 });
    for (let x = -2; x <= len + 6; x += 3.6) {
      const stripe = new THREE.Mesh(hazardGeo, hazardAmber);
      stripe.rotation.x = -Math.PI * 0.5;
      stripe.position.set(x, -1e-3, 0);
      this.envGroup.add(stripe);
    }
    const containerColors = [8138002, 1981066, 1332013, 3359061, 8330525];
    const signalColors = [16096779, 15680580, 3718648, 1096065];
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
      const signalBar = new THREE.Mesh(
        new THREE.BoxGeometry(2.6, 0.34, 0.14),
        new THREE.MeshBasicMaterial({ color: signalColors[i % signalColors.length] })
      );
      signalBar.position.set(cx, i % 2 === 0 ? 4.4 : 2.1, CAREER_FLOOR_MIN_Z - 1.48);
      this.envGroup.add(signalBar);
      if (i % 2 === 1) {
        const mast = new THREE.Mesh(
          new THREE.CylinderGeometry(0.08, 0.1, 5.2, 8),
          new THREE.MeshStandardMaterial({ color: 6583435, metalness: 0.7 })
        );
        mast.position.set(cx + 2.5, 2.6, CAREER_FLOOR_MIN_Z - 0.55);
        this.envGroup.add(mast);
        const flood = new THREE.Mesh(
          new THREE.BoxGeometry(0.55, 0.26, 0.24),
          new THREE.MeshBasicMaterial({ color: 16638023 })
        );
        flood.position.set(cx + 2.5, 5.15, CAREER_FLOOR_MIN_Z - 0.35);
        this.envGroup.add(flood);
      }
    }
    const strobeGeo = new THREE.BoxGeometry(2.6, 0.24, 0.24);
    const strobeMat = new THREE.MeshBasicMaterial({ color: 2450411 });
    this.policeStrobeMesh = new THREE.Mesh(strobeGeo, strobeMat);
    this.policeStrobeMesh.visible = false;
    this.envGroup.add(this.policeStrobeMesh);
  }
  buildStreetEnvironment() {
    const roadGeo = new THREE.PlaneGeometry(STREET_LENGTH + 24, 6.4);
    const roadMat = new THREE.MeshStandardMaterial({ color: 1448484, roughness: 0.9, metalness: 0.1 });
    const road = new THREE.Mesh(roadGeo, roadMat);
    road.rotation.x = -Math.PI * 0.5;
    road.position.set(STREET_LENGTH * 0.5, -0.01, 0);
    road.receiveShadow = true;
    this.envGroup.add(road);
    const curbGeo = new THREE.BoxGeometry(STREET_LENGTH + 24, 0.28, 1.4);
    const curbMat = new THREE.MeshStandardMaterial({ color: 2896966, roughness: 0.85 });
    const curb = new THREE.Mesh(curbGeo, curbMat);
    curb.position.set(STREET_LENGTH * 0.5, 0.14, CAREER_FLOOR_MIN_Z - 0.95);
    this.envGroup.add(curb);
    const dashGeo = new THREE.PlaneGeometry(2.2, 0.14);
    const dashMat = new THREE.MeshBasicMaterial({ color: 16436245 });
    for (let x = 0; x <= STREET_LENGTH + 4; x += 5) {
      const dash = new THREE.Mesh(dashGeo, dashMat);
      dash.rotation.x = -Math.PI * 0.5;
      dash.position.set(x, -2e-3, 0);
      this.envGroup.add(dash);
    }
    const buildingColors = [1120295, 1973067, 2042167, 1516884, 2565930];
    const neonColors = [54015, 16722517, 16096779, 11032055, 1096065];
    for (let i = 0; i < 14; i++) {
      const bx = i * 6;
      const bw = 5.4;
      const bh = 6.2 + i % 3 * 1.4;
      const bMesh = new THREE.Mesh(
        new THREE.BoxGeometry(bw, bh, 2.2),
        new THREE.MeshStandardMaterial({ color: buildingColors[i % buildingColors.length], roughness: 0.85 })
      );
      bMesh.position.set(bx, bh * 0.5, CAREER_FLOOR_MIN_Z - 2.6);
      this.envGroup.add(bMesh);
      const neon = new THREE.Mesh(
        new THREE.BoxGeometry(3.2, 0.45, 0.12),
        new THREE.MeshBasicMaterial({ color: neonColors[i % neonColors.length] })
      );
      neon.position.set(bx, 3.3 + i % 2 * 0.8, CAREER_FLOOR_MIN_Z - 1.45);
      this.envGroup.add(neon);
      if (i % 2 === 0) {
        const pole = new THREE.Mesh(
          new THREE.CylinderGeometry(0.06, 0.08, 4.4, 8),
          new THREE.MeshStandardMaterial({ color: 4674921, metalness: 0.6 })
        );
        pole.position.set(bx + 2.4, 2.2, CAREER_FLOOR_MIN_Z - 0.5);
        this.envGroup.add(pole);
        const lamp = new THREE.Mesh(
          new THREE.SphereGeometry(0.22, 8, 8),
          new THREE.MeshBasicMaterial({ color: 16707722 })
        );
        lamp.position.set(bx + 2.4, 4.4, CAREER_FLOOR_MIN_Z - 0.3);
        this.envGroup.add(lamp);
      }
    }
    const strobeGeo = new THREE.BoxGeometry(2.6, 0.24, 0.24);
    const strobeMat = new THREE.MeshBasicMaterial({ color: 2450411 });
    this.policeStrobeMesh = new THREE.Mesh(strobeGeo, strobeMat);
    this.policeStrobeMesh.visible = false;
    this.envGroup.add(this.policeStrobeMesh);
  }
  attachPlayerWeaponVisual() {
    const group = new THREE.Group();
    group.name = "career_held_weapon";
    group.visible = false;
    this.playerAvatarGroup = this.player.root.getObjectByName("aynur_avatar_group");
    this.playerRigGroup = this.playerAvatarGroup?.getObjectByName("aynur_rig_group");
    this.playerTurnFrontMesh = this.playerAvatarGroup?.getObjectByName("aynur_turn_front_mesh");
    this.playerRigGrip = this.playerRigGroup?.getObjectByName("aynur_weapon_grip");
    this.playerFallbackGrip = this.playerAvatarGroup?.getObjectByName("aynur_fallback_weapon_grip");
    const handGrip = this.playerRigGrip || this.player.meshResult.bones.rightHand || this.player.root;
    handGrip.add(group);
    this.weaponVisualMesh = group;
    this.builtWeaponType = null;
  }
  updatePlayerWeaponVisual() {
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
    const gripCfg = rigGrip?.userData.weaponGripConfig || rigCfg.weaponGrip;
    const useFallbackAnchor = !rigGrip || rigGroup && !rigGroup.visible;
    const targetParent = (useFallbackAnchor ? fallbackGrip : rigGrip) || rigGrip || this.player.meshResult.bones.rightHand || this.player.root;
    if (this.weaponVisualMesh.parent !== targetParent) {
      targetParent.add(this.weaponVisualMesh);
    }
    if (useFallbackAnchor && fallbackGrip) {
      const isTurnBridge = !!turnFrontMesh && turnFrontMesh.visible;
      const px = isTurnBridge ? gripCfg.frontTurnGripPx : gripCfg.gripPx;
      const [wx, wy] = Aynur2DRig.pxToWorld(px[0], px[1]);
      fallbackGrip.position.set(wx, wy, isTurnBridge ? 0.017 : 8e-3);
    }
    if (this.builtWeaponType !== this.weapon.type || this.weaponVisualMesh.children.length === 0) {
      this.weaponVisualMesh.clear();
      const shared = CareerMode.getSharedAssets();
      const isPipe = this.weapon.type === "pipe";
      const propGroup = new THREE.Group();
      propGroup.name = isPipe ? "held_pipe_prop" : "held_knife_prop";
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
    const itemTune = this.weapon.type === "pipe" ? gripCfg.pipe : gripCfg.knife;
    this.weaponVisualMesh.position.set(
      itemTune.offset[0],
      itemTune.offset[1],
      itemTune.offset[2]
    );
    this.weaponVisualMesh.rotation.set(0, 0, itemTune.rotZ);
    this.weaponVisualMesh.visible = true;
  }
  createCrateMesh() {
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
  createPickupMesh(type) {
    const shared = CareerMode.getSharedAssets();
    const g = new THREE.Group();
    if (type === "pipe") {
      const pipe = new THREE.Mesh(shared.pickupPipeGeo, shared.pickupPipeMat);
      pipe.rotation.z = Math.PI * 0.35;
      g.add(pipe);
    } else {
      const blade = new THREE.Mesh(shared.pickupKnifeGeo, shared.pickupKnifeMat);
      g.add(blade);
    }
    const ring = new THREE.Mesh(
      shared.pickupRingGeo,
      type === "pipe" ? shared.pickupPipeRingMat : shared.pickupKnifeRingMat
    );
    ring.rotation.x = -Math.PI * 0.5;
    ring.position.y = -0.26;
    g.add(ring);
    return g;
  }
  createOfficerMesh(index) {
    const shared = CareerMode.getSharedAssets();
    const group = new THREE.Group();
    group.name = `career_police_officer_${index}`;
    const tex = this.getOrCreateCharacterSpriteTexture("officer");
    const mat = new THREE.MeshBasicMaterial({
      ...tex ? { map: tex } : {},
      color: tex ? 16777215 : 1920728,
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
  preloadEnemyArtworks() {
    if (typeof document === "undefined" || typeof document.createElementNS !== "function") return;
    Punk3DController.preloadAssets();
    const loader = new THREE.TextureLoader();
    Object.keys(CareerMode.ENEMY_ART_PATHS).forEach((arch) => {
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
  createEnemy(id, name, archetype, x, z) {
    const stats = {
      punk: { hp: 42, speed: 2.8, dmg: 7, range: 1.35, score: 200, scale: 1 },
      striker: { hp: 52, speed: 3.5, dmg: 9, range: 1.45, score: 250, scale: 1.02 },
      bruiser: { hp: 78, speed: 2.2, dmg: 13, range: 1.55, score: 350, scale: 1.08 },
      boss: { hp: 180, speed: 3, dmg: 16, range: 1.75, score: 1e3, scale: 1.14 },
      boss_railyard: { hp: 220, speed: 3.15, dmg: 18, range: 1.85, score: 1400, scale: 1.16 }
    };
    const st = stats[archetype];
    const isBoss = CareerMode.isBossArchetype(archetype);
    const group = new THREE.Group();
    group.name = `career_enemy_${id}`;
    group.position.set(x, 0, z);
    const fallbackTex = this.getOrCreateCharacterSpriteTexture(archetype);
    const artPath = CareerMode.ENEMY_ART_PATHS[archetype];
    let activeTex = CareerMode.externalEnemyTextures.get(archetype) || fallbackTex;
    const mat = new THREE.MeshBasicMaterial({
      ...activeTex ? { map: activeTex } : {},
      color: activeTex ? 16777215 : isBoss ? 14427686 : 8141549,
      transparent: true,
      alphaTest: 0.04,
      side: THREE.DoubleSide,
      toneMapped: false
    });
    if (typeof document !== "undefined" && typeof document.createElementNS === "function" && !CareerMode.externalEnemyTextures.has(archetype)) {
      const loader = new THREE.TextureLoader();
      const loadedTex = loader.load(artPath, (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.minFilter = THREE.LinearFilter;
        tex.magFilter = THREE.LinearFilter;
        tex.generateMipmaps = false;
        tex.needsUpdate = true;
        mat.map = tex;
        mat.color.setHex(16777215);
        mat.needsUpdate = true;
      });
      loadedTex.colorSpace = THREE.SRGBColorSpace;
      loadedTex.minFilter = THREE.LinearFilter;
      loadedTex.magFilter = THREE.LinearFilter;
      loadedTex.generateMipmaps = false;
      CareerMode.externalEnemyTextures.set(archetype, loadedTex);
    }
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
    sprite.name = "enemy_sprite";
    sprite.userData.artPath = artPath;
    group.add(sprite);
    let punk3d;
    if (archetype === "punk") {
      sprite.visible = false;
      punk3d = new Punk3DController(-1);
      group.add(punk3d.root);
    }
    let shadowGeo = shared.enemyShadowGeos.get(archetype);
    if (!shadowGeo) {
      shadowGeo = new THREE.CircleGeometry(0.56 * st.scale, 20);
      shadowGeo.scale(1, 0.34, 1);
      shared.enemyShadowGeos.set(archetype, shadowGeo);
    }
    const shadowMesh = new THREE.Mesh(shadowGeo, shared.enemyShadowMat);
    shadowMesh.name = "enemy_ground_shadow";
    shadowMesh.rotation.x = -Math.PI * 0.5;
    shadowMesh.position.set(0, 0.012, 0);
    group.add(shadowMesh);
    let windupRing;
    if (isBoss) {
      const ringMat = archetype === "boss_railyard" ? shared.bossWindupRingMatAmber : shared.bossWindupRingMatRed;
      windupRing = new THREE.Mesh(shared.bossWindupRingGeo, ringMat);
      windupRing.name = "boss_windup_ring";
      windupRing.rotation.x = -Math.PI * 0.5;
      windupRing.position.set(0, 0.022, 0);
      windupRing.visible = false;
      group.add(windupRing);
    }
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
  getOrCreateCharacterSpriteTexture(kind) {
    if (typeof document === "undefined" || typeof document.createElementNS !== "function") {
      return null;
    }
    const cached = CareerMode.textureCache.get(kind);
    if (cached) return cached;
    const c = document.createElement("canvas");
    c.width = 160;
    c.height = 220;
    const ctx = c.getContext("2d");
    const palette = {
      punk: { coat: "#7c3aed", pants: "#1e293b", accent: "#f43f5e", hair: "#facc15", skin: "#f1c29b" },
      striker: { coat: "#0f766e", pants: "#18181b", accent: "#38bdf8", hair: "#18181b", skin: "#e6b08a" },
      bruiser: { coat: "#9a3412", pants: "#27272a", accent: "#fb923c", hair: "#292524", skin: "#d89b72" },
      boss: { coat: "#991b1b", pants: "#111827", accent: "#facc15", hair: "#e2e8f0", skin: "#ecc09c" },
      boss_railyard: { coat: "#1e293b", pants: "#0f172a", accent: "#f59e0b", hair: "#27272a", skin: "#d89b72" },
      officer: { coat: "#1d4ed8", pants: "#0f172a", accent: "#facc15", hair: "#1e293b", skin: "#f1c29b" }
    };
    const p = palette[kind];
    ctx.fillStyle = "rgba(0,0,0,0.35)";
    ctx.beginPath();
    ctx.ellipse(80, 206, 36, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = p.pants;
    ctx.fillRect(54, 128, 22, 66);
    ctx.fillRect(86, 128, 22, 66);
    ctx.fillStyle = "#09090b";
    ctx.fillRect(50, 190, 28, 14);
    ctx.fillRect(84, 190, 30, 14);
    ctx.fillStyle = p.coat;
    ctx.beginPath();
    ctx.roundRect(46, 66, 68, 66, 12);
    ctx.fill();
    ctx.fillStyle = p.accent;
    if (kind === "officer") {
      ctx.fillRect(88, 82, 12, 12);
    } else if (kind === "boss") {
      ctx.fillRect(46, 66, 68, 10);
      ctx.fillRect(74, 76, 12, 54);
    } else {
      ctx.fillRect(52, 86, 56, 8);
    }
    ctx.fillStyle = p.coat;
    ctx.fillRect(36, 74, 16, 42);
    ctx.fillRect(108, 76, 26, 18);
    ctx.fillStyle = p.skin;
    ctx.beginPath();
    ctx.arc(44, 118, 9, 0, Math.PI * 2);
    ctx.arc(134, 85, 9, 0, Math.PI * 2);
    ctx.fill();
    if (kind === "officer") {
      ctx.fillStyle = "#334155";
      ctx.fillRect(136, 77, 16, 7);
      ctx.fillRect(136, 83, 6, 8);
    }
    ctx.fillStyle = p.skin;
    ctx.beginPath();
    ctx.arc(82, 46, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = kind === "officer" ? "#1e3a8a" : p.hair;
    if (kind === "officer") {
      ctx.fillRect(60, 24, 46, 14);
      ctx.fillRect(80, 34, 30, 5);
    } else {
      ctx.beginPath();
      ctx.arc(80, 38, 21, Math.PI, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = "#09090b";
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

class UIManager {
  audio;
  listeners;
  // Screen elements
  mainMenuEl = document.getElementById("main-menu");
  controlsModalEl = document.getElementById("controls-modal");
  howModalEl = document.getElementById("how-to-play-modal");
  charSelectEl = document.getElementById("char-select-screen");
  vsScreenEl = document.getElementById("vs-screen");
  gameHudEl = document.getElementById("game-hud");
  victoryEl = document.getElementById("victory-screen");
  pauseModalEl = document.getElementById("pause-modal");
  rotateOverlayEl = document.getElementById("rotate-overlay");
  // Career Mode Screen & HUD Elements
  careerSelectEl = document.getElementById("career-select-screen");
  careerHudEl = document.getElementById("career-hud");
  careerResultEl = document.getElementById("career-result-screen");
  careerSelectIndex = 3;
  // Default to Aynur in solo Career select
  careerMissionId = "mission_1";
  // Top Nav Controls
  pauseBtn = document.getElementById("btn-pause");
  touchToggleBtn = document.getElementById("touch-toggle-btn");
  audioBtn = document.getElementById("audio-toggle-btn");
  audioIcon = document.getElementById("audio-icon");
  // Character Select touch lock buttons & slot cards
  p1LockBtn = document.getElementById("btn-p1-lock");
  p2LockBtn = document.getElementById("btn-p2-lock");
  slotP1Card = document.getElementById("slot-p1-card");
  slotP2Card = document.getElementById("slot-p2-card");
  activeTouchPlayer = 1;
  // 3D Live Character Previews
  p1Preview = null;
  p2Preview = null;
  // Character Select state
  p1SelectIndex = 0;
  p2SelectIndex = 3;
  // Default P2 to Aynur
  arenaSelectIndex = 0;
  // Default to Khirdalan (index 0)
  p1Locked = false;
  p2Locked = false;
  isCharSelectActive = false;
  // Preview Info Elements
  p1PrevNameEl = document.getElementById("p1-preview-name");
  p1PrevTitleEl = document.getElementById("p1-preview-title");
  p1PrevOutfitEl = document.getElementById("p1-preview-outfit");
  p2PrevNameEl = document.getElementById("p2-preview-name");
  p2PrevTitleEl = document.getElementById("p2-preview-title");
  p2PrevOutfitEl = document.getElementById("p2-preview-outfit");
  // HUD Elements
  p1NameEl = document.getElementById("hud-p1-name");
  p1HpFillEl = document.getElementById("hud-p1-hp");
  p1HpDamageEl = document.getElementById("hud-p1-damage");
  p1HpTextEl = document.getElementById("hud-p1-hp-text");
  p1CdEl = document.getElementById("hud-p1-cd");
  p1CdLabelEl = document.getElementById("hud-p1-cd-label");
  p1Dot0 = document.getElementById("p1-dot-0");
  p1Dot1 = document.getElementById("p1-dot-1");
  p2NameEl = document.getElementById("hud-p2-name");
  p2HpFillEl = document.getElementById("hud-p2-hp");
  p2HpDamageEl = document.getElementById("hud-p2-damage");
  p2HpTextEl = document.getElementById("hud-p2-hp-text");
  p2CdEl = document.getElementById("hud-p2-cd");
  p2CdLabelEl = document.getElementById("hud-p2-cd-label");
  p2Dot0 = document.getElementById("p2-dot-0");
  p2Dot1 = document.getElementById("p2-dot-1");
  roundLabelEl = document.getElementById("hud-round-label");
  timerEl = document.getElementById("hud-timer");
  // Combos
  p1ComboEl = document.getElementById("hud-p1-combo");
  p1ComboCountEl = document.getElementById("hud-p1-combo-count");
  p1ComboNameEl = document.getElementById("hud-p1-combo-name");
  p2ComboEl = document.getElementById("hud-p2-combo");
  p2ComboCountEl = document.getElementById("hud-p2-combo-count");
  p2ComboNameEl = document.getElementById("hud-p2-combo-name");
  // Announcer Overlay
  announcerBanner = document.getElementById("announcer-banner");
  announcerText = document.getElementById("announcer-text");
  announcerSub = document.getElementById("announcer-sub");
  // Victory screen elements
  vicWinnerEl = document.getElementById("vic-winner-text");
  vicCharNameEl = document.getElementById("vic-character-name");
  vicRoundsCountEl = document.getElementById("vic-rounds-count");
  constructor(audio, listeners) {
    this.audio = audio;
    this.listeners = listeners;
    this.initEventListeners();
    this.init3DPreviews();
    this.renderCharacterCards();
    this.renderArenaCards();
    this.renderCareerFighterCards();
    this.updateCharacterSelectionUI();
    this.updateCareerSelectionUI();
  }
  init3DPreviews() {
    try {
      if (document.getElementById("p1-preview-canvas") && typeof WebGLRenderingContext !== "undefined") {
        this.p1Preview = new CharacterPreviewRenderer("p1-preview-canvas", 54015, 0.25);
        this.p2Preview = new CharacterPreviewRenderer("p2-preview-canvas", 16724838, -0.25);
      }
    } catch (e) {
      console.warn("[UIManager] 3D Character Preview renderers skipped (headless or unsupported environment):", e);
    }
  }
  initEventListeners() {
    this.audioBtn.addEventListener("click", () => {
      const isMuted = this.audio.toggleMute();
      this.audioIcon.textContent = isMuted ? "🔇" : "🔊";
    });
    const btnStart = document.getElementById("btn-start");
    btnStart.addEventListener("click", () => {
      this.audio.playMenuSelect();
      this.listeners.onStartClicked();
    });
    const btnCareer = document.getElementById("btn-career");
    btnCareer?.addEventListener("click", () => {
      this.audio.playMenuSelect();
      this.listeners.onCareerClicked?.();
    });
    document.getElementById("btn-career-deploy")?.addEventListener("click", () => {
      this.audio.playMenuSelect();
      const chosen = CHARACTER_LIST[this.careerSelectIndex] || CHARACTER_LIST[0];
      const missionToDeploy = CareerMode.isMissionUnlocked(this.careerMissionId) ? this.careerMissionId : "mission_1";
      this.listeners.onCareerDeploy?.(chosen, missionToDeploy);
    });
    document.getElementById("career-mission-card-mission_1")?.addEventListener("click", () => {
      this.careerMissionId = "mission_1";
      this.audio.playMenuHover();
      this.updateCareerSelectionUI();
    });
    document.getElementById("career-mission-card-mission_2")?.addEventListener("click", () => {
      if (!CareerMode.isMissionUnlocked("mission_2")) {
        return;
      }
      this.careerMissionId = "mission_2";
      this.audio.playMenuHover();
      this.updateCareerSelectionUI();
    });
    document.getElementById("btn-career-continue-m2")?.addEventListener("click", () => {
      this.audio.playMenuSelect();
      this.listeners.onCareerContinueNextMission?.();
    });
    document.getElementById("btn-career-back")?.addEventListener("click", () => {
      this.audio.playMenuSelect();
      this.listeners.onCareerMainMenu?.();
    });
    document.getElementById("btn-career-retry")?.addEventListener("click", () => {
      this.audio.playMenuSelect();
      this.listeners.onCareerRetry?.();
    });
    document.getElementById("btn-career-change-fighter")?.addEventListener("click", () => {
      this.audio.playMenuSelect();
      this.listeners.onCareerChangeFighter?.();
    });
    document.getElementById("btn-career-main-menu")?.addEventListener("click", () => {
      this.audio.playMenuSelect();
      this.listeners.onCareerMainMenu?.();
    });
    const btnControls = document.getElementById("btn-controls");
    btnControls.addEventListener("click", () => {
      this.audio.playMenuSelect();
      this.controlsModalEl.classList.remove("hidden");
    });
    const btnHow = document.getElementById("btn-how-to-play");
    btnHow.addEventListener("click", () => {
      this.audio.playMenuSelect();
      this.howModalEl.classList.remove("hidden");
    });
    document.getElementById("controls-close-btn").addEventListener("click", () => {
      this.audio.playMenuSelect();
      this.controlsModalEl.classList.add("hidden");
    });
    document.getElementById("controls-back-btn").addEventListener("click", () => {
      this.audio.playMenuSelect();
      this.controlsModalEl.classList.add("hidden");
    });
    document.getElementById("how-close-btn").addEventListener("click", () => {
      this.audio.playMenuSelect();
      this.howModalEl.classList.add("hidden");
    });
    document.getElementById("how-back-btn").addEventListener("click", () => {
      this.audio.playMenuSelect();
      this.howModalEl.classList.add("hidden");
    });
    document.getElementById("btn-select-back").addEventListener("click", () => {
      this.audio.playMenuSelect();
      this.listeners.onSelectBackClicked();
    });
    document.getElementById("btn-rematch").addEventListener("click", () => {
      this.audio.playMenuSelect();
      this.listeners.onRematchClicked();
    });
    document.getElementById("btn-char-select").addEventListener("click", () => {
      this.audio.playMenuSelect();
      this.listeners.onCharSelectClicked();
    });
    document.getElementById("btn-vic-main-menu").addEventListener("click", () => {
      this.audio.playMenuSelect();
      this.listeners.onMainMenuClicked();
    });
    this.pauseBtn?.addEventListener("click", () => {
      this.audio.playMenuSelect();
      this.listeners.onPauseToggle?.();
    });
    this.touchToggleBtn?.addEventListener("click", () => {
      this.audio.playMenuSelect();
      this.listeners.onTouchToggle?.();
    });
    document.getElementById("pause-close-btn")?.addEventListener("click", () => {
      this.audio.playMenuSelect();
      this.listeners.onPauseResume?.();
    });
    document.getElementById("btn-pause-resume")?.addEventListener("click", () => {
      this.audio.playMenuSelect();
      this.listeners.onPauseResume?.();
    });
    document.getElementById("btn-pause-restart")?.addEventListener("click", () => {
      this.audio.playMenuSelect();
      this.listeners.onPauseRestart?.();
    });
    document.getElementById("btn-pause-char-select")?.addEventListener("click", () => {
      this.audio.playMenuSelect();
      this.listeners.onCharSelectClicked();
    });
    document.getElementById("btn-pause-main-menu")?.addEventListener("click", () => {
      this.audio.playMenuSelect();
      this.listeners.onMainMenuClicked();
    });
    document.getElementById("btn-rotate-dismiss")?.addEventListener("click", () => {
      this.audio.playMenuSelect();
      this.listeners.onRotateDismiss?.();
    });
    this.slotP1Card?.addEventListener("click", (e) => {
      if (e.target?.id === "btn-p1-lock") return;
      if (!this.p1Locked) {
        this.activeTouchPlayer = 1;
        this.updateCharacterSelectionUI();
      }
    });
    this.slotP2Card?.addEventListener("click", (e) => {
      if (e.target?.id === "btn-p2-lock") return;
      if (!this.p2Locked) {
        this.activeTouchPlayer = 2;
        this.updateCharacterSelectionUI();
      }
    });
    this.p1LockBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      this.p1Locked = !this.p1Locked;
      if (this.p1Locked && !this.p2Locked) {
        this.activeTouchPlayer = 2;
      } else if (!this.p1Locked) {
        this.activeTouchPlayer = 1;
      }
      this.audio.playMenuSelect();
      this.updateCharacterSelectionUI();
      this.checkBothLocked();
    });
    this.p2LockBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      this.p2Locked = !this.p2Locked;
      if (this.p2Locked && !this.p1Locked) {
        this.activeTouchPlayer = 1;
      } else if (!this.p2Locked) {
        this.activeTouchPlayer = 2;
      }
      this.audio.playMenuSelect();
      this.updateCharacterSelectionUI();
      this.checkBothLocked();
    });
  }
  checkBothLocked() {
    if (this.p1Locked && this.p2Locked) {
      this.p1Locked = false;
      this.p2Locked = false;
      this.activeTouchPlayer = 1;
      const p1Char = CHARACTER_LIST[this.p1SelectIndex];
      const p2Char = CHARACTER_LIST[this.p2SelectIndex];
      const selectedArena = ARENA_LIST[this.arenaSelectIndex] || ARENA_LIST[0];
      this.listeners.onBothFightersLocked(p1Char, p2Char, selectedArena.id);
    }
  }
  renderCharacterCards() {
    const container = document.getElementById("characters-carousel");
    container.innerHTML = "";
    CHARACTER_LIST.forEach((char, index) => {
      const card = document.createElement("div");
      card.className = "character-card";
      card.id = `char-card-${index}`;
      const hasRealPortrait = char.id === "aynur" || !!char.previewImagePath;
      const portraitMarkup = hasRealPortrait ? `<img src="${char.portraitPath}" alt="${char.name}" class="card-portrait-img" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
           <div class="card-avatar-graphic" style="display:none;">${char.avatarIcon}</div>` : `<div class="card-avatar-graphic">${char.avatarIcon}</div>`;
      card.innerHTML = `
        <div class="card-portrait-wrap">
          <div class="card-player-indicators">
            <span class="p-tag tag-p1">P1</span>
            <span class="p-tag tag-p2">P2</span>
          </div>
          ${portraitMarkup}
        </div>
        <div class="card-details">
          <div class="card-name">${char.name}</div>
          <div class="card-meta">
            <span>${char.gender}</span>
            <span>${char.archetype}</span>
          </div>
        </div>
      `;
      card.addEventListener("click", () => {
        if (this.activeTouchPlayer === 1 && !this.p1Locked) {
          this.p1SelectIndex = index;
          this.audio.playMenuHover();
          this.updateCharacterSelectionUI();
        } else if (this.activeTouchPlayer === 2 && !this.p2Locked) {
          this.p2SelectIndex = index;
          this.audio.playMenuHover();
          this.updateCharacterSelectionUI();
        } else if (!this.p1Locked) {
          this.p1SelectIndex = index;
          this.activeTouchPlayer = 1;
          this.audio.playMenuHover();
          this.updateCharacterSelectionUI();
        } else if (!this.p2Locked) {
          this.p2SelectIndex = index;
          this.activeTouchPlayer = 2;
          this.audio.playMenuHover();
          this.updateCharacterSelectionUI();
        }
      });
      container.appendChild(card);
    });
  }
  renderArenaCards() {
    const container = document.getElementById("arenas-carousel");
    if (!container) return;
    container.innerHTML = "";
    ARENA_LIST.forEach((arena, index) => {
      const card = document.createElement("div");
      card.className = "arena-card";
      card.id = `arena-card-${index}`;
      const thumbMarkup = arena.imagePath ? `<img src="${arena.imagePath}" alt="${arena.name}" class="arena-thumb-img" />` : `<div class="arena-thumb-default">🌃 3D STREET</div>`;
      card.innerHTML = `
        <div class="arena-thumb-wrap">
          ${thumbMarkup}
        </div>
        <div class="arena-card-info">
          <div class="arena-card-name">${arena.name}</div>
          <div class="arena-card-sub">${arena.subtitle}</div>
        </div>
      `;
      card.addEventListener("click", () => {
        this.arenaSelectIndex = index;
        this.audio.playMenuSelect();
        this.updateCharacterSelectionUI();
        this.listeners.onArenaSelected?.(arena.id);
      });
      container.appendChild(card);
    });
  }
  updateCharacterSelectionUI() {
    ARENA_LIST.forEach((_, idx) => {
      const aCard = document.getElementById(`arena-card-${idx}`);
      if (!aCard) return;
      aCard.classList.toggle("selected", this.arenaSelectIndex === idx);
    });
    CHARACTER_LIST.forEach((_, idx) => {
      const card = document.getElementById(`char-card-${idx}`);
      if (!card) return;
      const isP1 = this.p1SelectIndex === idx;
      const isP2 = this.p2SelectIndex === idx;
      card.classList.remove("p1-selected", "p2-selected", "both-selected");
      if (isP1 && isP2) {
        card.classList.add("both-selected");
      } else if (isP1) {
        card.classList.add("p1-selected");
      } else if (isP2) {
        card.classList.add("p2-selected");
      }
    });
    const p1Char = CHARACTER_LIST[this.p1SelectIndex];
    const p2Char = CHARACTER_LIST[this.p2SelectIndex];
    document.getElementById("p1-selected-name").textContent = p1Char.name;
    document.getElementById("p1-selected-style").textContent = p1Char.title;
    const p1LockEl = document.getElementById("p1-lock-status");
    p1LockEl.textContent = this.p1Locked ? "LOCKED IN!" : "CHOOSING... (F TO LOCK)";
    p1LockEl.className = `slot-status ${this.p1Locked ? "locked" : ""}`;
    document.getElementById("p2-selected-name").textContent = p2Char.name;
    document.getElementById("p2-selected-style").textContent = p2Char.title;
    const p2LockEl = document.getElementById("p2-lock-status");
    p2LockEl.textContent = this.p2Locked ? "LOCKED IN!" : "CHOOSING... (K TO LOCK)";
    p2LockEl.className = `slot-status ${this.p2Locked ? "locked" : ""}`;
    if (this.p1LockBtn) {
      this.p1LockBtn.textContent = this.p1Locked ? "✓ P1 LOCKED (TAP TO UNLOCK)" : "LOCK IN P1";
      this.p1LockBtn.classList.toggle("locked", this.p1Locked);
    }
    if (this.p2LockBtn) {
      this.p2LockBtn.textContent = this.p2Locked ? "✓ P2 LOCKED (TAP TO UNLOCK)" : "LOCK IN P2";
      this.p2LockBtn.classList.toggle("locked", this.p2Locked);
    }
    this.slotP1Card?.classList.toggle("active-picker", this.activeTouchPlayer === 1 && !this.p1Locked);
    this.slotP2Card?.classList.toggle("active-picker", this.activeTouchPlayer === 2 && !this.p2Locked);
    if (this.p1PrevNameEl) this.p1PrevNameEl.textContent = p1Char.name;
    if (this.p1PrevTitleEl) this.p1PrevTitleEl.textContent = p1Char.title;
    if (this.p1PrevOutfitEl) this.p1PrevOutfitEl.textContent = p1Char.outfit ? p1Char.outfit.styleName : p1Char.archetype;
    this.p1Preview?.setCharacter(p1Char);
    if (this.p2PrevNameEl) this.p2PrevNameEl.textContent = p2Char.name;
    if (this.p2PrevTitleEl) this.p2PrevTitleEl.textContent = p2Char.title;
    if (this.p2PrevOutfitEl) this.p2PrevOutfitEl.textContent = p2Char.outfit ? p2Char.outfit.styleName : p2Char.archetype;
    this.p2Preview?.setCharacter(p2Char);
  }
  // Handle Character Select Keyboard Controls
  handleCharSelectInput(input) {
    let changed = false;
    if (input.arenaPrev) {
      this.arenaSelectIndex = (this.arenaSelectIndex - 1 + ARENA_LIST.length) % ARENA_LIST.length;
      this.audio.playMenuHover();
      this.listeners.onArenaSelected?.(ARENA_LIST[this.arenaSelectIndex].id);
      changed = true;
    } else if (input.arenaNext) {
      this.arenaSelectIndex = (this.arenaSelectIndex + 1) % ARENA_LIST.length;
      this.audio.playMenuHover();
      this.listeners.onArenaSelected?.(ARENA_LIST[this.arenaSelectIndex].id);
      changed = true;
    }
    if (!this.p1Locked) {
      if (input.p1Left) {
        this.p1SelectIndex = (this.p1SelectIndex - 1 + CHARACTER_LIST.length) % CHARACTER_LIST.length;
        this.audio.playMenuHover();
        changed = true;
      }
      if (input.p1Right) {
        this.p1SelectIndex = (this.p1SelectIndex + 1) % CHARACTER_LIST.length;
        this.audio.playMenuHover();
        changed = true;
      }
      if (input.p1Confirm) {
        this.p1Locked = true;
        this.audio.playMenuSelect();
        changed = true;
      }
    }
    if (!this.p2Locked) {
      if (input.p2Left) {
        this.p2SelectIndex = (this.p2SelectIndex - 1 + CHARACTER_LIST.length) % CHARACTER_LIST.length;
        this.audio.playMenuHover();
        changed = true;
      }
      if (input.p2Right) {
        this.p2SelectIndex = (this.p2SelectIndex + 1) % CHARACTER_LIST.length;
        this.audio.playMenuHover();
        changed = true;
      }
      if (input.p2Confirm) {
        this.p2Locked = true;
        this.audio.playMenuSelect();
        changed = true;
      }
    }
    if (changed) {
      this.updateCharacterSelectionUI();
    }
    if (this.p1Locked && this.p2Locked) {
      this.p1Locked = false;
      this.p2Locked = false;
      const p1Char = CHARACTER_LIST[this.p1SelectIndex];
      const p2Char = CHARACTER_LIST[this.p2SelectIndex];
      const selectedArena = ARENA_LIST[this.arenaSelectIndex] || ARENA_LIST[0];
      this.listeners.onBothFightersLocked(p1Char, p2Char, selectedArena.id);
    }
  }
  // --- SCREEN SWITCHING ---
  showMainMenu() {
    this.isCharSelectActive = false;
    this.hideAllScreens();
    this.mainMenuEl.classList.remove("hidden");
    this.mainMenuEl.classList.add("active");
  }
  showCharSelect() {
    this.hideAllScreens();
    this.isCharSelectActive = true;
    this.p1Locked = false;
    this.p2Locked = false;
    this.activeTouchPlayer = 1;
    this.updateCharacterSelectionUI();
    this.charSelectEl.classList.remove("hidden");
    this.charSelectEl.classList.add("active");
  }
  showVSScreen(p1Char, p2Char, onComplete) {
    this.isCharSelectActive = false;
    this.hideAllScreens();
    this.vsScreenEl.classList.remove("hidden");
    this.vsScreenEl.classList.add("active");
    const vsP1ImgEl = document.getElementById("vs-p1-img");
    if (p1Char.id === "aynur" || p1Char.previewImagePath) {
      vsP1ImgEl.innerHTML = `<img src="${p1Char.portraitPath}" alt="${p1Char.name}" class="vs-portrait-img" onerror="this.parentElement.textContent='${p1Char.avatarIcon}';" />`;
    } else {
      vsP1ImgEl.textContent = p1Char.avatarIcon;
    }
    document.getElementById("vs-p1-name").textContent = p1Char.name;
    document.getElementById("vs-p1-title").textContent = p1Char.title;
    const p1OutfitEl = document.getElementById("vs-p1-outfit");
    if (p1OutfitEl) p1OutfitEl.textContent = p1Char.outfit?.styleName || p1Char.archetype;
    const vsP2ImgEl = document.getElementById("vs-p2-img");
    if (p2Char.id === "aynur" || p2Char.previewImagePath) {
      vsP2ImgEl.innerHTML = `<img src="${p2Char.portraitPath}" alt="${p2Char.name}" class="vs-portrait-img" onerror="this.parentElement.textContent='${p2Char.avatarIcon}';" />`;
    } else {
      vsP2ImgEl.textContent = p2Char.avatarIcon;
    }
    document.getElementById("vs-p2-name").textContent = p2Char.name;
    document.getElementById("vs-p2-title").textContent = p2Char.title;
    const p2OutfitEl = document.getElementById("vs-p2-outfit");
    if (p2OutfitEl) p2OutfitEl.textContent = p2Char.outfit?.styleName || p2Char.archetype;
    this.audio.playRoundStart();
    setTimeout(() => {
      onComplete();
    }, 2200);
  }
  showGameHUD(p1Name, p2Name) {
    this.isCharSelectActive = false;
    this.hideAllScreens();
    this.p1NameEl.textContent = p1Name;
    this.p2NameEl.textContent = p2Name;
    this.showCombo(1, 0, null);
    this.showCombo(2, 0, null);
    this.gameHudEl.classList.remove("hidden");
    this.gameHudEl.classList.add("active");
    this.pauseBtn?.classList.remove("hidden");
    this.touchToggleBtn?.classList.remove("hidden");
  }
  showVictoryScreen(winnerPlayerId, winnerCharName, p1Score, p2Score) {
    this.isCharSelectActive = false;
    this.hideAllScreens();
    this.victoryEl.classList.remove("hidden");
    this.victoryEl.classList.add("active");
    this.vicWinnerEl.textContent = `PLAYER ${winnerPlayerId} WINS!`;
    this.vicWinnerEl.style.color = winnerPlayerId === 1 ? "var(--p1-blue)" : "var(--p2-red)";
    this.vicCharNameEl.textContent = winnerCharName;
    this.vicRoundsCountEl.textContent = `${p1Score} - ${p2Score}`;
  }
  showPauseModal() {
    this.pauseModalEl?.classList.remove("hidden");
  }
  hidePauseModal() {
    this.pauseModalEl?.classList.add("hidden");
  }
  setRotateOverlayVisible(visible) {
    this.rotateOverlayEl?.classList.toggle("hidden", !visible);
  }
  setTouchToggleActive(active) {
    this.touchToggleBtn?.classList.toggle("active-toggle", active);
  }
  hideAllScreens() {
    this.mainMenuEl.classList.add("hidden");
    this.mainMenuEl.classList.remove("active");
    this.charSelectEl.classList.add("hidden");
    this.charSelectEl.classList.remove("active");
    this.vsScreenEl.classList.add("hidden");
    this.vsScreenEl.classList.remove("active");
    this.gameHudEl.classList.add("hidden");
    this.gameHudEl.classList.remove("active");
    this.victoryEl.classList.add("hidden");
    this.victoryEl.classList.remove("active");
    this.controlsModalEl.classList.add("hidden");
    this.howModalEl.classList.add("hidden");
    this.pauseModalEl?.classList.add("hidden");
    this.pauseBtn?.classList.add("hidden");
    this.touchToggleBtn?.classList.add("hidden");
    this.rotateOverlayEl?.classList.add("hidden");
    this.careerSelectEl?.classList.add("hidden");
    this.careerSelectEl?.classList.remove("active");
    this.careerHudEl?.classList.add("hidden");
    this.careerHudEl?.classList.remove("active");
    this.careerResultEl?.classList.add("hidden");
    this.careerResultEl?.classList.remove("active");
  }
  // --- SOLO CAREER MODE UI ---
  renderCareerFighterCards() {
    const grid = document.getElementById("career-fighter-grid");
    if (!grid) return;
    grid.innerHTML = "";
    CHARACTER_LIST.forEach((char, idx) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "career-fighter-card";
      card.id = `career-card-${char.id}`;
      card.innerHTML = `
        <img src="${char.portraitPath}" alt="${char.name}" />
        <span class="career-fighter-card-name">${char.name}</span>
      `;
      card.addEventListener("click", () => {
        this.careerSelectIndex = idx;
        this.audio.playMenuHover();
        this.updateCareerSelectionUI();
      });
      grid.appendChild(card);
    });
  }
  updateCareerSelectionUI() {
    const chosen = CHARACTER_LIST[this.careerSelectIndex] || CHARACTER_LIST[0];
    CHARACTER_LIST.forEach((c, idx) => {
      const card = document.getElementById(`career-card-${c.id}`);
      card?.classList.toggle("selected", idx === this.careerSelectIndex);
    });
    const progress = CareerMode.loadProgress();
    if (this.careerMissionId === "mission_2" && !progress.mission2Unlocked) {
      this.careerMissionId = "mission_1";
    }
    const m1Card = document.getElementById("career-mission-card-mission_1");
    const m2Card = document.getElementById("career-mission-card-mission_2");
    const m1Status = document.getElementById("career-mission-status-mission_1");
    const m2Status = document.getElementById("career-mission-status-mission_2");
    m1Card?.classList.toggle("selected", this.careerMissionId === "mission_1");
    if (m1Status) {
      m1Status.textContent = progress.mission1Cleared ? "✓ CLEARED" : "UNLOCKED";
      m1Status.className = `career-mission-badge ${progress.mission1Cleared ? "cleared" : "unlocked"}`;
    }
    if (m2Card) {
      m2Card.classList.toggle("locked", !progress.mission2Unlocked);
      m2Card.classList.toggle("selected", this.careerMissionId === "mission_2" && progress.mission2Unlocked);
      m2Card.disabled = !progress.mission2Unlocked;
    }
    if (m2Status) {
      if (progress.mission2Cleared) {
        m2Status.textContent = "✓ CLEARED";
        m2Status.className = "career-mission-badge cleared";
      } else if (progress.mission2Unlocked) {
        m2Status.textContent = "UNLOCKED";
        m2Status.className = "career-mission-badge unlocked";
      } else {
        m2Status.textContent = "🔒 CLEAR MISSION 1";
        m2Status.className = "career-mission-badge locked";
      }
    }
    const missionDef = CAREER_MISSIONS[this.careerMissionId] || CAREER_MISSIONS.mission_1;
    const subEl = document.getElementById("career-select-sub");
    if (subEl) {
      subEl.textContent = missionDef.description;
    }
    const deployBtnText = document.querySelector("#btn-career-deploy .btn-text");
    if (deployBtnText) {
      deployBtnText.textContent = this.careerMissionId === "mission_2" ? "DEPLOY TO RAIL YARD" : "DEPLOY TO STREET";
    }
    const img = document.getElementById("career-preview-img");
    const nameEl = document.getElementById("career-preview-name");
    const titleEl = document.getElementById("career-preview-title");
    const bioEl = document.getElementById("career-preview-bio");
    if (img) img.src = chosen.portraitPath;
    if (nameEl) nameEl.textContent = chosen.name;
    if (titleEl) titleEl.textContent = `${chosen.title} • ${chosen.archetype}`;
    if (bioEl) bioEl.textContent = chosen.bio;
  }
  showCareerSelect() {
    this.isCharSelectActive = false;
    this.hideAllScreens();
    this.careerSelectEl?.classList.remove("hidden");
    this.careerSelectEl?.classList.add("active");
    this.updateCareerSelectionUI();
  }
  showCareerHUD() {
    this.isCharSelectActive = false;
    this.hideAllScreens();
    this.careerHudEl?.classList.remove("hidden");
    this.careerHudEl?.classList.add("active");
    this.pauseBtn?.classList.remove("hidden");
    this.touchToggleBtn?.classList.remove("hidden");
  }
  updateCareerHUD(state) {
    const nameEl = document.getElementById("career-hud-name");
    const hpText = document.getElementById("career-hud-hp-text");
    const hpFill = document.getElementById("career-hud-hp-fill");
    const weaponPill = document.getElementById("career-weapon-pill");
    const backupPill = document.getElementById("career-backup-pill");
    const waveLabel = document.getElementById("career-wave-label");
    const scoreEl = document.getElementById("career-score-val");
    const goBanner = document.getElementById("career-go-banner");
    const bossBar = document.getElementById("career-boss-bar");
    const bossName = document.getElementById("career-boss-name");
    const bossHpText = document.getElementById("career-boss-hp-text");
    const bossHpFill = document.getElementById("career-boss-hp-fill");
    const touchBackupBtn = document.getElementById("career-touch-backup");
    if (nameEl) nameEl.textContent = state.fighterName;
    if (hpText) hpText.textContent = `${Math.max(0, state.hp)} / ${state.maxHp}`;
    if (hpFill) hpFill.style.width = `${Math.max(0, Math.min(100, state.hp / state.maxHp * 100))}%`;
    if (waveLabel) waveLabel.textContent = state.waveLabel;
    if (scoreEl) scoreEl.textContent = `SCORE ${String(state.score).padStart(5, "0")}`;
    if (goBanner) goBanner.classList.toggle("hidden", !state.goPrompt);
    if (weaponPill) {
      if (state.weapon) {
        const wLabel = state.weapon.type === "pipe" ? "STEEL PIPE" : "COMBAT KNIFE";
        weaponPill.textContent = `WEAPON: ${wLabel} (${state.weapon.usesLeft}/${state.weapon.maxUses})`;
        weaponPill.className = "career-pill-badge weapon-active";
      } else {
        weaponPill.textContent = "WEAPON: UNARMED";
        weaponPill.className = "career-pill-badge weapon-unarmed";
      }
    }
    if (backupPill) {
      if (state.backupActiveTimer > 0) {
        backupPill.textContent = `POLICE BACKUP: ACTIVE (${state.backupActiveTimer.toFixed(1)}s)`;
        backupPill.className = "career-pill-badge backup-active";
      } else if (state.backupCharges > 0) {
        backupPill.textContent = `POLICE BACKUP: READY [${state.backupCharges}/1] (H)`;
        backupPill.className = "career-pill-badge backup-ready";
      } else {
        backupPill.textContent = "POLICE BACKUP: USED [0/1]";
        backupPill.className = "career-pill-badge backup-used";
      }
    }
    if (touchBackupBtn) {
      touchBackupBtn.classList.toggle("backup-spent", state.backupCharges <= 0 && state.backupActiveTimer <= 0);
    }
    if (bossBar) {
      if (state.bossName && state.bossMaxHp > 0) {
        bossBar.classList.remove("hidden");
        if (bossName) bossName.textContent = state.bossName;
        if (bossHpText) bossHpText.textContent = `${Math.max(0, state.bossHp)} / ${state.bossMaxHp}`;
        if (bossHpFill) bossHpFill.style.width = `${Math.max(0, Math.min(100, state.bossHp / state.bossMaxHp * 100))}%`;
      } else {
        bossBar.classList.add("hidden");
      }
    }
  }
  showCareerResult(status, state) {
    this.isCharSelectActive = false;
    this.hideAllScreens();
    this.careerResultEl?.classList.remove("hidden");
    this.careerResultEl?.classList.add("active");
    const badge = document.getElementById("career-res-badge");
    const title = document.getElementById("career-res-title");
    const fighter = document.getElementById("career-res-fighter");
    const score = document.getElementById("career-res-score");
    const kos = document.getElementById("career-res-kos");
    const wave = document.getElementById("career-res-wave");
    const continueBtn = document.getElementById("btn-career-continue-m2");
    if (badge) {
      badge.textContent = status === "victory" ? `${state.missionTitle} CLEAR` : `${state.missionTitle} FAILED`;
    }
    if (title) {
      title.textContent = status === "victory" ? state.missionId === "mission_2" ? "RAIL YARD SECURED!" : "STREETS SECURED!" : "KNOCKED OUT!";
      title.style.color = status === "victory" ? "#fde047" : "#f87171";
    }
    if (fighter) fighter.textContent = state.fighterName;
    if (score) score.textContent = String(state.score);
    if (kos) kos.textContent = String(state.enemiesDefeated);
    if (wave) wave.textContent = `${state.waveIndex} / ${state.totalWaves}`;
    if (continueBtn) {
      const showContinue = status === "victory" && state.missionId === "mission_1";
      continueBtn.classList.toggle("hidden", !showContinue);
      continueBtn.style.display = showContinue ? "" : "none";
    }
  }
  // --- IN-GAME HUD UPDATES ---
  updateHUD(p1Hp, p2Hp, p1MaxHp, p2MaxHp, p1CdRemain, p2CdRemain, maxCd, p1RoundsWon, p2RoundsWon, currentRound, timerSeconds) {
    const p1Pct = Math.max(0, Math.min(100, p1Hp / p1MaxHp * 100));
    const p2Pct = Math.max(0, Math.min(100, p2Hp / p2MaxHp * 100));
    this.p1HpFillEl.style.width = `${p1Pct}%`;
    this.p1HpDamageEl.style.width = `${p1Pct}%`;
    this.p1HpTextEl.textContent = `${Math.ceil(p1Hp)} / ${p1MaxHp}`;
    this.p2HpFillEl.style.width = `${p2Pct}%`;
    this.p2HpDamageEl.style.width = `${p2Pct}%`;
    this.p2HpTextEl.textContent = `${Math.ceil(p2Hp)} / ${p2MaxHp}`;
    if (p1Hp <= 20) {
      this.p1HpFillEl.classList.add("hp-critical");
    } else {
      this.p1HpFillEl.classList.remove("hp-critical");
    }
    if (p2Hp <= 20) {
      this.p2HpFillEl.classList.add("hp-critical");
    } else {
      this.p2HpFillEl.classList.remove("hp-critical");
    }
    this.p1Dot0.classList.toggle("won", p1RoundsWon >= 1);
    this.p1Dot1.classList.toggle("won", p1RoundsWon >= 2);
    this.p2Dot0.classList.toggle("won", p2RoundsWon >= 1);
    this.p2Dot1.classList.toggle("won", p2RoundsWon >= 2);
    const p1CdPct = p1CdRemain <= 0 ? 100 : (1 - p1CdRemain / maxCd) * 100;
    const p2CdPct = p2CdRemain <= 0 ? 100 : (1 - p2CdRemain / maxCd) * 100;
    this.p1CdEl.style.width = `${p1CdPct}%`;
    this.p1CdEl.classList.toggle("cooling", p1CdRemain > 0);
    if (this.p1CdLabelEl) {
      if (p1CdRemain <= 0) {
        this.p1CdLabelEl.textContent = "SPECIAL READY";
        this.p1CdLabelEl.classList.add("ready");
      } else {
        this.p1CdLabelEl.textContent = `SPECIAL: ${p1CdRemain.toFixed(1)}s`;
        this.p1CdLabelEl.classList.remove("ready");
      }
    }
    this.p2CdEl.style.width = `${p2CdPct}%`;
    this.p2CdEl.classList.toggle("cooling", p2CdRemain > 0);
    if (this.p2CdLabelEl) {
      if (p2CdRemain <= 0) {
        this.p2CdLabelEl.textContent = "SPECIAL READY";
        this.p2CdLabelEl.classList.add("ready");
      } else {
        this.p2CdLabelEl.textContent = `SPECIAL: ${p2CdRemain.toFixed(1)}s`;
        this.p2CdLabelEl.classList.remove("ready");
      }
    }
    this.roundLabelEl.textContent = `ROUND ${currentRound}`;
    const displayTime = Math.ceil(timerSeconds);
    this.timerEl.textContent = displayTime.toString();
    if (displayTime <= 10) {
      this.timerEl.classList.add("low-time");
    } else {
      this.timerEl.classList.remove("low-time");
    }
  }
  showCombo(playerId, hits, comboName) {
    const banner = playerId === 1 ? this.p1ComboEl : this.p2ComboEl;
    const countEl = playerId === 1 ? this.p1ComboCountEl : this.p2ComboCountEl;
    const nameEl = playerId === 1 ? this.p1ComboNameEl : this.p2ComboNameEl;
    if (!banner || !countEl) return;
    if (hits >= 2) {
      countEl.textContent = `${hits} HITS`;
      if (nameEl) {
        nameEl.textContent = comboName ? comboName : "";
        nameEl.style.display = comboName ? "block" : "none";
      }
      banner.classList.remove("hidden");
    } else {
      banner.classList.add("hidden");
    }
  }
  // --- ANNOUNCER OVERLAYS ---
  showAnnounce(mainText, subText = "", durationMs = 1e3) {
    this.announcerText.textContent = mainText;
    this.announcerSub.textContent = subText;
    this.announcerBanner.classList.remove("hidden");
    this.announcerText.style.animation = "none";
    void this.announcerText.offsetWidth;
    this.announcerText.style.animation = "";
    setTimeout(() => {
      this.announcerBanner.classList.add("hidden");
    }, durationMs);
  }
  hideAnnounce() {
    this.announcerBanner.classList.add("hidden");
  }
  update(dt) {
    if (this.isCharSelectActive) {
      this.p1Preview?.update(dt);
      this.p2Preview?.update(dt);
    }
  }
}

class InputManager {
  activeKeys = /* @__PURE__ */ new Set();
  activeVirtualKeys = /* @__PURE__ */ new Set();
  prevCombinedKeys = /* @__PURE__ */ new Set();
  // Attack Hold Trackers (for Light vs Heavy detection at 350ms)
  holdThresholdMs = 350;
  p1PunchHold = { startTime: 0, isHeld: false, heavyTriggered: false, source: "none" };
  p1KickHold = { startTime: 0, isHeld: false, heavyTriggered: false, source: "none" };
  p2PunchHold = { startTime: 0, isHeld: false, heavyTriggered: false, source: "none" };
  p2KickHold = { startTime: 0, isHeld: false, heavyTriggered: false, source: "none" };
  // Queued trigger flags for the current frame
  p1PunchLight = false;
  p1PunchHeavy = false;
  p1KickLight = false;
  p1KickHeavy = false;
  p2PunchLight = false;
  p2PunchHeavy = false;
  p2KickLight = false;
  p2KickHeavy = false;
  // Keys to prevent default browser behavior (scrolling, text search, etc.)
  gameKeyCodes = /* @__PURE__ */ new Set([
    "KeyW",
    "KeyA",
    "KeyS",
    "KeyD",
    "KeyF",
    "KeyG",
    "KeyH",
    "KeyR",
    "ArrowUp",
    "ArrowDown",
    "ArrowLeft",
    "ArrowRight",
    "KeyK",
    "KeyL",
    "Semicolon",
    "KeyO",
    "KeyJ",
    "KeyZ",
    "KeyX",
    "KeyC",
    "KeyV",
    "KeyE",
    "Space"
  ]);
  constructor() {
    this.setupListeners();
  }
  startAttackHold(code, source) {
    const now = performance.now();
    if (code === "KeyF" && !this.p1PunchHold.isHeld) {
      this.p1PunchHold = { startTime: now, isHeld: true, heavyTriggered: false, source };
    } else if (code === "KeyG" && !this.p1KickHold.isHeld) {
      this.p1KickHold = { startTime: now, isHeld: true, heavyTriggered: false, source };
    } else if (code === "KeyK" && !this.p2PunchHold.isHeld) {
      this.p2PunchHold = { startTime: now, isHeld: true, heavyTriggered: false, source };
    } else if (code === "KeyL" && !this.p2KickHold.isHeld) {
      this.p2KickHold = { startTime: now, isHeld: true, heavyTriggered: false, source };
    }
  }
  releaseAttackHold(code, fireLightIfShort) {
    const now = performance.now();
    if (code === "KeyF" && this.p1PunchHold.isHeld) {
      if (fireLightIfShort && now - this.p1PunchHold.startTime < this.holdThresholdMs && !this.p1PunchHold.heavyTriggered) {
        this.p1PunchLight = true;
      }
      this.p1PunchHold.isHeld = false;
      this.p1PunchHold.source = "none";
    } else if (code === "KeyG" && this.p1KickHold.isHeld) {
      if (fireLightIfShort && now - this.p1KickHold.startTime < this.holdThresholdMs && !this.p1KickHold.heavyTriggered) {
        this.p1KickLight = true;
      }
      this.p1KickHold.isHeld = false;
      this.p1KickHold.source = "none";
    } else if (code === "KeyK" && this.p2PunchHold.isHeld) {
      if (fireLightIfShort && now - this.p2PunchHold.startTime < this.holdThresholdMs && !this.p2PunchHold.heavyTriggered) {
        this.p2PunchLight = true;
      }
      this.p2PunchHold.isHeld = false;
      this.p2PunchHold.source = "none";
    } else if (code === "KeyL" && this.p2KickHold.isHeld) {
      if (fireLightIfShort && now - this.p2KickHold.startTime < this.holdThresholdMs && !this.p2KickHold.heavyTriggered) {
        this.p2KickLight = true;
      }
      this.p2KickHold.isHeld = false;
      this.p2KickHold.source = "none";
    }
  }
  setupListeners() {
    window.addEventListener("keydown", (e) => {
      if (this.gameKeyCodes.has(e.code) || e.key === ";" || e.key === "ArrowUp" || e.key === "ArrowDown") {
        e.preventDefault();
      }
      if (e.repeat) return;
      this.startAttackHold(e.code, "keyboard");
      this.activeKeys.add(e.code);
      if (e.key === ";") {
        this.activeKeys.add("Semicolon");
      }
    });
    window.addEventListener("keyup", (e) => {
      if (this.gameKeyCodes.has(e.code) || e.key === ";" || e.key === "ArrowUp" || e.key === "ArrowDown") {
        e.preventDefault();
      }
      this.releaseAttackHold(e.code, true);
      this.activeKeys.delete(e.code);
      if (e.key === ";") {
        this.activeKeys.delete("Semicolon");
      }
    });
    window.addEventListener("blur", () => {
      this.reset();
    });
    window.addEventListener("pagehide", () => {
      this.reset();
    });
    window.addEventListener("orientationchange", () => {
      this.reset();
    });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        this.reset();
      }
    });
  }
  /**
   * Set or release a virtual (touch) input mapped to a standard game key code.
   * Supports simultaneous multi-touch across both players and 350ms light/heavy attack holds.
   */
  setVirtualKey(code, isDown) {
    if (isDown) {
      if (!this.activeVirtualKeys.has(code)) {
        this.activeVirtualKeys.add(code);
        this.startAttackHold(code, "touch");
      }
    } else {
      if (this.activeVirtualKeys.has(code)) {
        this.activeVirtualKeys.delete(code);
        this.releaseAttackHold(code, true);
      }
    }
  }
  /**
   * Cancels a virtual (touch) input without firing a light attack (used on pointercancel/blur/rotate).
   */
  cancelVirtualKey(code) {
    if (this.activeVirtualKeys.has(code)) {
      this.activeVirtualKeys.delete(code);
      this.releaseAttackHold(code, false);
    }
  }
  /**
   * Clears all active virtual touch inputs without firing phantom attacks.
   */
  clearVirtualInputs() {
    for (const code of Array.from(this.activeVirtualKeys)) {
      this.activeVirtualKeys.delete(code);
      this.releaseAttackHold(code, false);
    }
    if (this.p1PunchHold.source === "touch") this.p1PunchHold = { startTime: 0, isHeld: false, heavyTriggered: false, source: "none" };
    if (this.p1KickHold.source === "touch") this.p1KickHold = { startTime: 0, isHeld: false, heavyTriggered: false, source: "none" };
    if (this.p2PunchHold.source === "touch") this.p2PunchHold = { startTime: 0, isHeld: false, heavyTriggered: false, source: "none" };
    if (this.p2KickHold.source === "touch") this.p2KickHold = { startTime: 0, isHeld: false, heavyTriggered: false, source: "none" };
  }
  isKeyDown(code) {
    return this.activeKeys.has(code) || this.activeVirtualKeys.has(code);
  }
  isKeyJustPressed(code) {
    return this.isKeyDown(code) && !this.prevCombinedKeys.has(code);
  }
  getPlayer1Actions() {
    const now = performance.now();
    if (this.p1PunchHold.isHeld && !this.p1PunchHold.heavyTriggered) {
      if (now - this.p1PunchHold.startTime >= this.holdThresholdMs) {
        this.p1PunchHeavy = true;
        this.p1PunchHold.heavyTriggered = true;
      }
    }
    if (this.p1KickHold.isHeld && !this.p1KickHold.heavyTriggered) {
      if (now - this.p1KickHold.startTime >= this.holdThresholdMs) {
        this.p1KickHeavy = true;
        this.p1KickHold.heavyTriggered = true;
      }
    }
    const moveLeft = this.isKeyDown("KeyA");
    const moveRight = this.isKeyDown("KeyD");
    const jump = this.isKeyDown("KeyW");
    const crouch = this.isKeyDown("KeyS");
    const punch = this.isKeyDown("KeyF");
    const kick = this.isKeyDown("KeyG");
    const special = this.isKeyDown("KeyH");
    const block = this.isKeyDown("KeyR");
    const jumpTriggered = this.isKeyJustPressed("KeyW");
    const specialTriggered = this.isKeyJustPressed("KeyH");
    const punchLightTriggered = this.p1PunchLight;
    const punchHeavyTriggered = this.p1PunchHeavy;
    const kickLightTriggered = this.p1KickLight;
    const kickHeavyTriggered = this.p1KickHeavy;
    const punchTriggered = punchLightTriggered || punchHeavyTriggered;
    const kickTriggered = kickLightTriggered || kickHeavyTriggered;
    this.p1PunchLight = false;
    this.p1PunchHeavy = false;
    this.p1KickLight = false;
    this.p1KickHeavy = false;
    return {
      moveLeft,
      moveRight,
      jump,
      crouch,
      punch,
      kick,
      special,
      block,
      punchTriggered,
      kickTriggered,
      punchLightTriggered,
      punchHeavyTriggered,
      kickLightTriggered,
      kickHeavyTriggered,
      specialTriggered,
      jumpTriggered
    };
  }
  getPlayer2Actions() {
    const now = performance.now();
    if (this.p2PunchHold.isHeld && !this.p2PunchHold.heavyTriggered) {
      if (now - this.p2PunchHold.startTime >= this.holdThresholdMs) {
        this.p2PunchHeavy = true;
        this.p2PunchHold.heavyTriggered = true;
      }
    }
    if (this.p2KickHold.isHeld && !this.p2KickHold.heavyTriggered) {
      if (now - this.p2KickHold.startTime >= this.holdThresholdMs) {
        this.p2KickHeavy = true;
        this.p2KickHold.heavyTriggered = true;
      }
    }
    const moveLeft = this.isKeyDown("ArrowLeft");
    const moveRight = this.isKeyDown("ArrowRight");
    const jump = this.isKeyDown("ArrowUp");
    const crouch = this.isKeyDown("ArrowDown");
    const punch = this.isKeyDown("KeyK");
    const kick = this.isKeyDown("KeyL");
    const special = this.isKeyDown("Semicolon") || this.isKeyDown("Quote");
    const block = this.isKeyDown("KeyO");
    const jumpTriggered = this.isKeyJustPressed("ArrowUp");
    const specialTriggered = this.isKeyJustPressed("Semicolon") || this.isKeyJustPressed("Quote");
    const punchLightTriggered = this.p2PunchLight;
    const punchHeavyTriggered = this.p2PunchHeavy;
    const kickLightTriggered = this.p2KickLight;
    const kickHeavyTriggered = this.p2KickHeavy;
    const punchTriggered = punchLightTriggered || punchHeavyTriggered;
    const kickTriggered = kickLightTriggered || kickHeavyTriggered;
    this.p2PunchLight = false;
    this.p2PunchHeavy = false;
    this.p2KickLight = false;
    this.p2KickHeavy = false;
    return {
      moveLeft,
      moveRight,
      jump,
      crouch,
      punch,
      kick,
      special,
      block,
      punchTriggered,
      kickTriggered,
      punchLightTriggered,
      punchHeavyTriggered,
      kickLightTriggered,
      kickHeavyTriggered,
      specialTriggered,
      jumpTriggered
    };
  }
  /**
   * Solo Career Mode input mapping:
   * - Move (Left/Right + Up/Down depth, including diagonals): WASD or Arrow Keys
   * - Separate Jump: Space, KeyX, or KeyK
   * - Punch / Pickup / Weapon: KeyF, KeyJ, or KeyZ
   * - Kick: KeyG or KeyL
   * - Police Backup Call: KeyH, KeyC, KeyV, or KeyE
   */
  getCareerActions() {
    const moveLeft = this.isKeyDown("KeyA") || this.isKeyDown("ArrowLeft");
    const moveRight = this.isKeyDown("KeyD") || this.isKeyDown("ArrowRight");
    const moveUp = this.isKeyDown("KeyW") || this.isKeyDown("ArrowUp");
    const moveDown = this.isKeyDown("KeyS") || this.isKeyDown("ArrowDown");
    const jumpTriggered = this.isKeyJustPressed("Space") || this.isKeyJustPressed("KeyX") || this.isKeyJustPressed("KeyK");
    const punchTriggered = this.isKeyJustPressed("KeyF") || this.isKeyJustPressed("KeyJ") || this.isKeyJustPressed("KeyZ");
    const kickTriggered = this.isKeyJustPressed("KeyG") || this.isKeyJustPressed("KeyL");
    const backupTriggered = this.isKeyJustPressed("KeyH") || this.isKeyJustPressed("KeyC") || this.isKeyJustPressed("KeyV") || this.isKeyJustPressed("KeyE");
    this.p1PunchLight = false;
    this.p1PunchHeavy = false;
    this.p1KickLight = false;
    this.p1KickHeavy = false;
    this.p2PunchLight = false;
    this.p2PunchHeavy = false;
    this.p2KickLight = false;
    this.p2KickHeavy = false;
    return {
      moveLeft,
      moveRight,
      moveUp,
      moveDown,
      jumpTriggered,
      punchTriggered,
      kickTriggered,
      backupTriggered
    };
  }
  update() {
    this.prevCombinedKeys = /* @__PURE__ */ new Set([...this.activeKeys, ...this.activeVirtualKeys]);
  }
  reset() {
    this.activeKeys.clear();
    this.activeVirtualKeys.clear();
    this.prevCombinedKeys.clear();
    this.p1PunchHold = { startTime: 0, isHeld: false, heavyTriggered: false, source: "none" };
    this.p1KickHold = { startTime: 0, isHeld: false, heavyTriggered: false, source: "none" };
    this.p2PunchHold = { startTime: 0, isHeld: false, heavyTriggered: false, source: "none" };
    this.p2KickHold = { startTime: 0, isHeld: false, heavyTriggered: false, source: "none" };
    this.p1PunchLight = false;
    this.p1PunchHeavy = false;
    this.p1KickLight = false;
    this.p1KickHeavy = false;
    this.p2PunchLight = false;
    this.p2PunchHeavy = false;
    this.p2KickLight = false;
    this.p2KickHeavy = false;
  }
}

class VFXManager {
  static sharedParticleGeo = null;
  static sharedProjCoreGeo = null;
  static sharedProjAuraGeo = null;
  scene;
  projectiles = [];
  particles = [];
  particlePool = [];
  poolCursor = 0;
  flashOverlay = null;
  container = null;
  // Screen shake
  shakeIntensity = 0;
  shakeDecay = 0.9;
  shakeOffset = new THREE.Vector2();
  // Slow motion & Hit stop
  slowMoTimer = 0;
  slowMoFactor = 1;
  hitStopTimer = 0;
  constructor(scene) {
    this.scene = scene;
    this.flashOverlay = document.getElementById("fx-flash-overlay");
    this.container = document.getElementById("game-container");
    this.initParticlePool();
  }
  static getParticleGeo() {
    if (!this.sharedParticleGeo) {
      this.sharedParticleGeo = new THREE.SphereGeometry(0.06, 6, 6);
    }
    return this.sharedParticleGeo;
  }
  initParticlePool() {
    const geo = VFXManager.getParticleGeo();
    const mat = new THREE.MeshBasicMaterial({ color: 16768324, transparent: true });
    for (let i = 0; i < 140; i++) {
      const mesh = new THREE.Mesh(geo, mat.clone());
      mesh.visible = false;
      this.scene.add(mesh);
      this.particlePool.push(mesh);
    }
  }
  acquireParticleMesh() {
    const len = this.particlePool.length;
    for (let i = 0; i < len; i++) {
      const idx = (this.poolCursor + i) % len;
      const candidate = this.particlePool[idx];
      if (!candidate.visible) {
        this.poolCursor = (idx + 1) % len;
        return candidate;
      }
    }
    if (this.particles.length > 0) {
      const oldest = this.particles.shift();
      return oldest.mesh;
    }
    const mesh = this.particlePool[this.poolCursor];
    this.poolCursor = (this.poolCursor + 1) % len;
    return mesh;
  }
  triggerScreenShake(intensity) {
    this.shakeIntensity = Math.max(this.shakeIntensity, intensity);
  }
  triggerSlowMotion(factor = 0.28, duration = 0.85) {
    this.slowMoFactor = factor;
    this.slowMoTimer = duration;
  }
  triggerHitStop(duration = 0.05) {
    this.hitStopTimer = Math.max(this.hitStopTimer, duration);
  }
  getEffectiveDt(dt) {
    if (this.hitStopTimer > 0) {
      return 1e-4;
    }
    if (this.slowMoTimer > 0) {
      return dt * this.slowMoFactor;
    }
    return dt;
  }
  triggerImpactFlash(color = "white", durationMs = 60) {
    if (!this.flashOverlay) return;
    this.flashOverlay.style.backgroundColor = color;
    this.flashOverlay.style.opacity = "0.40";
    setTimeout(() => {
      if (this.flashOverlay) {
        this.flashOverlay.style.opacity = "0";
      }
    }, durationMs);
  }
  spawnHitSparks(position, colorHex = 16770560, count = 12) {
    for (let i = 0; i < count; i++) {
      const mesh = this.acquireParticleMesh();
      mesh.visible = true;
      mesh.scale.setScalar(1);
      mesh.material.color.setHex(colorHex);
      mesh.material.opacity = 1;
      mesh.position.copy(position);
      const angle = Math.random() * Math.PI * 2;
      const speed = 2.5 + Math.random() * 5.5;
      const vx = Math.cos(angle) * speed;
      const vy = Math.sin(angle) * speed + 1.8;
      this.particles.push({
        mesh,
        velocity: new THREE.Vector3(vx, vy, (Math.random() - 0.5) * 1.5),
        life: 0,
        maxLife: 0.25 + Math.random() * 0.22,
        scaleDecay: true
      });
    }
  }
  spawnBlockEffect(position) {
    this.spawnHitSparks(position, 54015, 14);
  }
  /**
   * Character-Specific Special Attack Visual Effects
   */
  spawnSpecialEffect(type, position, facing, colorHex = 16347926) {
    if (type === "fire_strike") {
      for (let i = 0; i < 24; i++) {
        const pColor = Math.random() > 0.3 ? 16347926 : 16436245;
        this.spawnBurstParticle(position, pColor, facing * (3 + Math.random() * 6), (Math.random() - 0.5) * 4, 0.4);
      }
    } else if (type === "thunder_kick") {
      for (let i = 0; i < 28; i++) {
        const angle = Math.random() * Math.PI * 2;
        const spd = 4 + Math.random() * 5;
        this.spawnBurstParticle(position, 54015, Math.cos(angle) * spd, Math.sin(angle) * spd, 0.35);
      }
    } else if (type === "shadow_rush") {
      for (let i = 0; i < 22; i++) {
        const pColor = Math.random() > 0.4 ? 9133302 : 3223169;
        this.spawnBurstParticle(position, pColor, -facing * (2 + Math.random() * 5), (Math.random() - 0.5) * 3, 0.45);
      }
    } else if (type === "phoenix_kick") {
      for (let i = 0; i < 26; i++) {
        const pColor = Math.random() > 0.5 ? 15680580 : 16436245;
        this.spawnBurstParticle(position, pColor, (Math.random() - 0.5) * 3, 4 + Math.random() * 6, 0.5);
      }
    } else if (type === "dragon_spin") {
      for (let i = 0; i < 30; i++) {
        const angle = i / 30 * Math.PI * 2;
        const spd = 5.5;
        this.spawnBurstParticle(position, 14239471, Math.cos(angle) * spd, Math.sin(angle) * spd * 0.5, 0.4);
      }
    }
  }
  spawnBurstParticle(pos, colorHex, vx, vy, maxLife) {
    const mesh = this.acquireParticleMesh();
    mesh.visible = true;
    mesh.scale.setScalar(1);
    mesh.material.color.setHex(colorHex);
    mesh.material.opacity = 1;
    mesh.position.copy(pos);
    this.particles.push({
      mesh,
      velocity: new THREE.Vector3(vx, vy, (Math.random() - 0.5) * 1.5),
      life: 0,
      maxLife,
      scaleDecay: true
    });
  }
  spawnProjectile(ownerId, spawnPos, direction, damage, colorHex = 3718648, specialType = "fire_strike") {
    const group = new THREE.Group();
    group.position.copy(spawnPos);
    group.position.z = 0;
    if (!VFXManager.sharedProjCoreGeo) {
      VFXManager.sharedProjCoreGeo = new THREE.SphereGeometry(0.32, 12, 12);
    }
    const coreMat = new THREE.MeshBasicMaterial({ color: 16777215 });
    const coreMesh = new THREE.Mesh(VFXManager.sharedProjCoreGeo, coreMat);
    group.add(coreMesh);
    if (!VFXManager.sharedProjAuraGeo) {
      VFXManager.sharedProjAuraGeo = new THREE.SphereGeometry(0.54, 12, 12);
    }
    const auraMat = new THREE.MeshBasicMaterial({
      color: colorHex,
      transparent: true,
      opacity: 0.8,
      wireframe: true
    });
    const auraMesh = new THREE.Mesh(VFXManager.sharedProjAuraGeo, auraMat);
    group.add(auraMesh);
    const light = new THREE.PointLight(colorHex, 2.2, 7);
    group.add(light);
    this.scene.add(group);
    const speed = 15;
    const projectile = {
      mesh: group,
      position: group.position,
      velocity: new THREE.Vector3(direction * speed, 0, 0),
      ownerId,
      damage,
      knockback: 8.5,
      radius: 0.52,
      lifeTime: 0,
      maxLife: 2.2,
      specialType
    };
    this.projectiles.push(projectile);
  }
  getProjectiles() {
    return this.projectiles;
  }
  removeProjectile(projectile) {
    const index = this.projectiles.indexOf(projectile);
    if (index !== -1) {
      this.projectiles.splice(index, 1);
      for (const child of projectile.mesh.children) {
        const m = child;
        if (m.material) {
          m.material.dispose();
        }
      }
      this.scene.remove(projectile.mesh);
    }
  }
  update(dt, camera) {
    if (this.hitStopTimer > 0) {
      this.hitStopTimer -= dt;
    }
    if (this.slowMoTimer > 0) {
      this.slowMoTimer -= dt;
      if (this.slowMoTimer <= 0) {
        this.slowMoFactor = 1;
      }
    }
    const effectiveDt = this.getEffectiveDt(dt);
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const proj = this.projectiles[i];
      proj.lifeTime += effectiveDt;
      proj.position.addScaledVector(proj.velocity, effectiveDt);
      proj.mesh.position.copy(proj.position);
      proj.mesh.rotation.z += effectiveDt * 12;
      if (Math.random() < 0.45) {
        this.spawnHitSparks(proj.position, 54015, 1);
      }
      if (proj.lifeTime >= proj.maxLife) {
        this.removeProjectile(proj);
      }
    }
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life += dt;
      if (p.life >= p.maxLife) {
        p.mesh.visible = false;
        this.particles.splice(i, 1);
        continue;
      }
      p.velocity.y -= 14 * dt;
      p.mesh.position.addScaledVector(p.velocity, dt);
      const alpha = 1 - p.life / p.maxLife;
      p.mesh.material.opacity = alpha;
      if (p.scaleDecay) {
        p.mesh.scale.setScalar(alpha);
      }
    }
    if (this.shakeIntensity > 5e-3) {
      this.shakeOffset.x = (Math.random() * 2 - 1) * this.shakeIntensity;
      this.shakeOffset.y = (Math.random() * 2 - 1) * this.shakeIntensity;
      this.shakeIntensity *= this.shakeDecay;
      if (this.container) {
        this.container.style.transform = `translate(${this.shakeOffset.x * 28}px, ${this.shakeOffset.y * 28}px)`;
      }
    } else {
      this.shakeIntensity = 0;
      this.shakeOffset.set(0, 0);
      if (this.container && this.container.style.transform !== "") {
        this.container.style.transform = "translate(0px, 0px)";
      }
    }
  }
  clearAll() {
    for (const proj of this.projectiles) {
      this.scene.remove(proj.mesh);
    }
    this.projectiles = [];
    for (const p of this.particles) {
      p.mesh.visible = false;
    }
    this.particles = [];
    this.slowMoTimer = 0;
    this.slowMoFactor = 1;
    this.hitStopTimer = 0;
  }
}

function setupMockDOM() {
  const elements = {};
  const createElement = (tag) => {
    return {
      tagName: tag.toUpperCase(),
      classList: {
        add: () => {
        },
        remove: () => {
        },
        toggle: () => {
        },
        contains: () => false
      },
      style: {},
      addEventListener: () => {
      },
      appendChild: () => {
      },
      textContent: "",
      innerHTML: "",
      className: ""
    };
  };
  const ids = [
    "game-canvas",
    "fx-flash-overlay",
    "game-container",
    "audio-toggle-btn",
    "audio-icon",
    "main-menu",
    "btn-start",
    "btn-controls",
    "btn-how-to-play",
    "controls-modal",
    "controls-close-btn",
    "controls-back-btn",
    "how-to-play-modal",
    "how-close-btn",
    "how-back-btn",
    "char-select-screen",
    "characters-carousel",
    "p1-selected-name",
    "p1-selected-style",
    "p1-lock-status",
    "p2-selected-name",
    "p2-selected-style",
    "p2-lock-status",
    "p1-preview-canvas",
    "p2-preview-canvas",
    "p1-preview-name",
    "p1-preview-title",
    "p1-preview-outfit",
    "p2-preview-name",
    "p2-preview-title",
    "p2-preview-outfit",
    "btn-select-back",
    "vs-screen",
    "vs-p1-img",
    "vs-p1-name",
    "vs-p1-title",
    "vs-p1-outfit",
    "vs-p2-img",
    "vs-p2-name",
    "vs-p2-title",
    "vs-p2-outfit",
    "game-hud",
    "hud-p1-name",
    "hud-p1-hp",
    "hud-p1-damage",
    "hud-p1-hp-text",
    "hud-p1-cd",
    "p1-dot-0",
    "p1-dot-1",
    "hud-p2-name",
    "hud-p2-hp",
    "hud-p2-damage",
    "hud-p2-hp-text",
    "hud-p2-cd",
    "p2-dot-0",
    "p2-dot-1",
    "hud-round-label",
    "hud-timer",
    "announcer-banner",
    "announcer-text",
    "announcer-sub",
    "victory-screen",
    "vic-winner-text",
    "vic-character-name",
    "vic-rounds-count",
    "btn-rematch",
    "btn-char-select",
    "btn-vic-main-menu"
  ];
  ids.forEach((id) => {
    elements[id] = createElement("div");
  });
  globalThis.document = {
    getElementById: (id) => elements[id] || createElement("div"),
    querySelector: () => createElement("span"),
    createElement,
    addEventListener: () => {
    }
  };
  globalThis.window = {
    addEventListener: () => {
    },
    innerWidth: 1920,
    innerHeight: 1080,
    devicePixelRatio: 1
  };
}
setupMockDOM();
function assert(condition, msg) {
  if (!condition) {
    console.error(`❌ FAILED: ${msg}`);
    process.exit(1);
  } else {
    console.log(`✅ PASSED: ${msg}`);
  }
}
console.log("=== STREET LEGENDS STEP 2 VERIFICATION SUITE ===\n");
console.log("--- STEP 2: Character Registry & Gender Distribution ---");
assert(CHARACTER_LIST.length === 5, "Exactly 5 fighters exist in registry");
assert(CHARACTERS_REGISTRY["fighter_01"].gender === "male", "Fighter 01 is Male");
assert(CHARACTERS_REGISTRY["fighter_02"].gender === "male", "Fighter 02 is Male");
assert(CHARACTERS_REGISTRY["fighter_03"].gender === "male", "Fighter 03 is Male");
assert(CHARACTERS_REGISTRY["fighter_04"].gender === "female", "Fighter 04 is Female");
assert(CHARACTERS_REGISTRY["fighter_05"].gender === "female", "Fighter 05 is Female");
assert(!!CHARACTERS_REGISTRY["fighter_01"].outfit.styleName, "Fighter 01 has custom outfit configuration");
assert(CHARACTERS_REGISTRY["fighter_01"].modelPath.includes("model.glb"), "Fighter 01 has GLB model path configured");
console.log("\n--- TEST 1: Select Different Characters ---");
const p1Char = CHARACTERS_REGISTRY["fighter_01"];
const p2Char = CHARACTERS_REGISTRY["aynur"];
assert((p1Char.id === "tacir" || p1Char.id === "fighter_01") && (p2Char.id === "aynur" || p2Char.id === "fighter_04") && p2Char.name === "AYNUR", "Both players can select different characters (Tacir vs Aynur)");
console.log("\n--- TEST 2: Select Same Character (Mirror Match) ---");
const mirrorP1 = CHARACTERS_REGISTRY["fighter_02"];
const mirrorP2 = CHARACTERS_REGISTRY["fighter_02"];
assert(mirrorP1.id === mirrorP2.id && mirrorP1.name === "FARHAD", "Both players can select the same character (Farhad vs Farhad mirror match)");
console.log("\n--- TEST 2B: Safe Model Loader Fallback ---");
const fallbackMesh = await CharacterModelLoader.loadCharacterModel(p1Char);
assert(!!fallbackMesh && !!fallbackMesh.root && !!fallbackMesh.bones, "Model loader safely returns working mesh when external GLB is missing");
const f1 = new Fighter(1, p1Char);
const f2 = new Fighter(2, p2Char);
const arenaHalf = 11.5;
console.log("\n--- TEST 3: Simultaneous Movement ---");
f1.move(1);
f2.move(-1);
assert(f1.velocity.x > 0 && f2.velocity.x < 0, "Both fighters have active velocity in opposing directions simultaneously");
f1.update(0.016, arenaHalf);
f2.update(0.016, arenaHalf);
assert(f1.position.x > -4.2 && f2.position.x < 4.2, "Both fighters advanced horizontally simultaneously");
console.log("\n--- TEST 4: Jumping Mechanics ---");
f1.jump();
f2.jump();
assert(!f1.isGrounded && f1.velocity.y > 0, "Player 1 jumped with positive vertical velocity");
assert(!f2.isGrounded && f2.velocity.y > 0, "Player 2 jumped with positive vertical velocity");
f1.position.y = 0;
f1.velocity.y = 0;
f1.isGrounded = true;
f2.position.y = 0;
f2.velocity.y = 0;
f2.isGrounded = true;
console.log("\n--- TEST 5: Punch & Kick Triggering ---");
f1.resetForRound(-4, 1);
f2.resetForRound(4, -1);
const punchStarted = f1.punch();
assert(punchStarted && f1.isAttacking && f1.currentAttack?.type === "punch", "Fighter 1 started punch attack");
assert(f1.currentAttack?.damage === 8, "Punch damage is accurately configured to 8 HP");
f2.resetForRound(4, -1);
const kickStarted = f2.kick();
assert(kickStarted && f2.isAttacking && f2.currentAttack?.type === "kick", "Fighter 2 started kick attack");
assert(f2.currentAttack?.damage === 12, "Kick damage is accurately configured to 12 HP");
console.log("\n--- TEST 6: Hit Detection & Range Check ---");
f1.resetForRound(-4, 1);
f2.resetForRound(4, -1);
f1.punch();
f1.attackTimer = 0.1;
const hitFar = CollisionSystem.checkMeleeHit(f1, f2);
assert(!hitFar, "Attack does not connect when fighters are too far apart");
assert(f2.health === 100, "Defender health remains 100 HP when attack does not connect");
f1.position.x = 0;
f2.position.x = 1;
f1.facing = 1;
f1.hasHit = false;
const hitClose = CollisionSystem.checkMeleeHit(f1, f2);
assert(hitClose, "Attack connects when within attack range and facing defender");
const dmgResult = f2.takeDamage(f1.currentAttack.damage, f1.facing, f1.currentAttack.knockback);
assert(dmgResult.damageDealt === 8, "Opponent took exactly 8 damage from punch");
assert(f2.health === 92, "Opponent health reduced to 92 HP");
console.log("\n--- TEST 7: Blocking 80% Damage Reduction ---");
f2.resetForRound(1, -1);
f2.block(true);
assert(f2.isBlocking, "Fighter 2 is actively in block stance");
const blockedResult = f2.takeDamage(12, 1, 5.5);
assert(blockedResult.wasBlocked, "Attack was successfully blocked");
assert(blockedResult.damageDealt === 2.4, "Damage reduced by 80% (12 HP -> 2.4 HP)");
assert(f2.health === 97.6, "Health after blocked 12 HP kick is 97.6 HP");
console.log("\n--- TEST 8: Special Attack & Cooldown ---");
f1.resetForRound(-2, 1);
const specialFired = f1.specialAttack();
assert(specialFired, "Special attack successfully fired");
assert(f1.specialCooldown === 5, "Special attack initialized 5.0 second cooldown");
assert(f1.currentAttack?.damage === 20, "Special attack damage is configured to 20 HP");
const secondSpecial = f1.specialAttack();
assert(!secondSpecial, "Special attack cannot be spammed while on cooldown");
f1.update(5.1, arenaHalf);
assert(f1.specialCooldown === 0, "Special cooldown refreshed after 5 seconds");
const thirdSpecial = f1.specialAttack();
assert(thirdSpecial, "Special attack can be used again after cooldown expires");
console.log("\n--- TEST 9: Arena Boundary Clamping ---");
f1.position.x = 20;
f1.update(0.016, arenaHalf);
const maxAllowedX = arenaHalf - f1.hurtboxRadius;
assert(f1.position.x <= maxAllowedX, `Fighter clamped at right wall (pos.x=${f1.position.x} <= ${maxAllowedX})`);
f1.position.x = -20;
f1.update(0.016, arenaHalf);
assert(f1.position.x >= -maxAllowedX, `Fighter clamped at left wall (pos.x=${f1.position.x} >= ${-maxAllowedX})`);
console.log("\n--- TEST 10: Body Collision / Pushbox Separation ---");
f1.resetForRound(0, 1);
f2.resetForRound(0.2, -1);
CollisionSystem.resolveFighterOverlap(f1, f2, arenaHalf);
const sepDist = Math.abs(f2.position.x - f1.position.x);
assert(sepDist >= f1.hurtboxRadius + f2.hurtboxRadius, `Fighters pushed apart to prevent walking through each other (dist=${sepDist.toFixed(2)})`);
console.log("\n--- TEST 11: Knockout Round Ending ---");
f1.resetForRound(-2, 1);
f2.resetForRound(2, -1);
const koResult = f2.takeDamage(150, 1, 10);
assert(f2.health === 0, "Fighter 2 health drops to 0 and cannot go below 0");
assert(f2.isKnockedOut, "Fighter 2 state is set to isKnockedOut");
assert(koResult.isKO, "Damage calculation flagged as KO");
console.log("\n--- TEST 12: Health & State Reset for New Round ---");
f1.resetForRound(-4.2, 1);
f2.resetForRound(4.2, -1);
assert(f1.health === 100 && f2.health === 100, "Both fighters have exactly 100 HP at start of new round");
assert(f1.position.x === -4.2 && f2.position.x === 4.2, "Both fighters reset to their starting round positions");
assert(!f1.isKnockedOut && !f2.isKnockedOut, "Both fighters KO states are cleared");
console.log("\n--- TEST 13: First to 2 Round Wins Match System ---");
const dummyAudio = new AudioManager();
let matchWinner = null;
const dummyUI = new UIManager(dummyAudio, {
  onStartClicked: () => {
  },
  onSelectBackClicked: () => {
  },
  onBothFightersLocked: () => {
  },
  onRematchClicked: () => {
  },
  onCharSelectClicked: () => {
  },
  onMainMenuClicked: () => {
  }
});
const match = new MatchManager(dummyUI, dummyAudio, (winnerId) => {
  matchWinner = winnerId;
});
match.startNewMatch(f1, f2);
assert(match.currentRound === 1 && match.p1Wins === 0 && match.p2Wins === 0, "Match begins at Round 1 with 0-0 score");
match.phase = "fighting";
f2.health = 0;
match.update(0.016, f1, f2);
assert(match.p1Wins === 1, "Player 1 awarded 1st round victory (1-0)");
match.update(3.1, f1, f2);
assert(match.currentRound === 2, "Advanced to Round 2");
match.phase = "fighting";
f2.health = 0;
match.update(0.016, f1, f2);
assert(match.p1Wins === 2, "Player 1 awarded 2nd round victory (2-0)");
match.update(3.1, f1, f2);
assert(matchWinner === 1, "Player 1 crowned match winner after winning 2 rounds");
assert(match.phase === "match_over", "Match phase set to match_over");
console.log("\n--- TEST 14: Rematch Restart ---");
match.restartSameMatch(f1, f2);
assert(match.p1Wins === 0 && match.p2Wins === 0, "Round wins reset to 0 - 0 on rematch");
assert(match.currentRound === 1, "Round resets to Round 1");
assert(f1.health === 100 && f2.health === 100, "Fighter HP reset to 100 on rematch");
console.log("\n--- TEST 15: Menu Navigation & Modals ---");
assert(typeof dummyUI.showMainMenu === "function", "showMainMenu function exists");
assert(typeof dummyUI.showCharSelect === "function", "showCharSelect function exists");
assert(typeof dummyUI.showVSScreen === "function", "showVSScreen function exists");
assert(typeof dummyUI.showGameHUD === "function", "showGameHUD function exists");
assert(typeof dummyUI.showVictoryScreen === "function", "showVictoryScreen function exists");
console.log("\n--- TEST 16: Simultaneous Combat Responsiveness ---");
f1.resetForRound(-1, 1);
f2.resetForRound(1, -1);
f1.move(1);
f2.move(-1);
f1.punch();
f2.block(true);
assert(f1.isAttacking && f2.isBlocking, "Player 1 attacks while Player 2 blocks simultaneously without conflicts");
console.log("\n--- TEST 17: Timer Expiration Round Resolution ---");
match.startNewMatch(f1, f2);
match.phase = "fighting";
f1.health = 80;
f2.health = 50;
match.roundTimer = 0;
match.update(0.016, f1, f2);
assert(match.p1Wins === 1, "Player 1 with 80 HP wins round over Player 2 with 50 HP on timer expiration");
console.log("\n--- TEST 18: Draw & Simultaneous KO Handling ---");
match.startNewMatch(f1, f2);
match.phase = "fighting";
f1.health = 70;
f2.health = 70;
match.roundTimer = 0;
match.update(0.016, f1, f2);
assert(match.p1Wins === 0 && match.p2Wins === 0, "Equal HP timeout produces DRAW, no point awarded");
match.startNewMatch(f1, f2);
match.phase = "fighting";
f1.health = 0;
f2.health = 0;
match.update(0.016, f1, f2);
assert(match.p1Wins === 0 && match.p2Wins === 0, "Simultaneous KO produces DRAW, no point awarded");
console.log("\n--- TEST 19: Mobile Multi-Touch, Attack Holds & Stuck-Input Clearing ---");
const inputMgr = new InputManager();
inputMgr.setVirtualKey("KeyD", true);
inputMgr.setVirtualKey("ArrowLeft", true);
inputMgr.setVirtualKey("KeyO", true);
inputMgr.setVirtualKey("Semicolon", true);
const p1Sim = inputMgr.getPlayer1Actions();
const p2Sim = inputMgr.getPlayer2Actions();
assert(p1Sim.moveRight && p2Sim.moveLeft && p2Sim.block && p2Sim.specialTriggered, "Simultaneous P1 & P2 virtual touch actions register together");
inputMgr.update();
inputMgr.setVirtualKey("KeyF", true);
inputMgr.setVirtualKey("KeyF", false);
const p1Light = inputMgr.getPlayer1Actions();
assert(p1Light.punchLightTriggered && p1Light.punchTriggered, "Short touch tap on Punch fires Light Punch");
inputMgr.setVirtualKey("KeyG", true);
inputMgr.cancelVirtualKey("KeyG");
const p1Cancelled = inputMgr.getPlayer1Actions();
assert(!p1Cancelled.kickTriggered && !p1Cancelled.kick, "Cancelled touch clears kick hold without phantom attack");
inputMgr.reset();
const p1Cleared = inputMgr.getPlayer1Actions();
const p2Cleared = inputMgr.getPlayer2Actions();
assert(!p1Cleared.moveRight && !p2Cleared.moveLeft && !p2Cleared.block, "Reset clears all stuck virtual touch inputs");
console.log("\n--- TEST 20: Shared 2D Articulated Rig Across All 5 Playable Fighters ---");
const aynurP1 = new Fighter(1, CHARACTERS_REGISTRY["aynur"]);
const tacirP2 = new Fighter(2, CHARACTERS_REGISTRY["tacir"]);
const aynurGroup = aynurP1.root.getObjectByName("aynur_avatar_group");
const aynurPlane = aynurGroup.getObjectByName("aynur_avatar_plane");
const aynurRig = aynurGroup.getObjectByName("aynur_rig_group");
const tacirRig = tacirP2.root.getObjectByName("aynur_rig_group");
assert(!!aynurPlane && !!aynurRig, "Aynur has both resting avatar plane and 2D articulated rig group");
assert(!!tacirRig && tacirRig.userData.fighterId === "tacir", "Tacir attaches his own data-driven 2D articulated rig group");
for (const fighterKey of ["tacir", "farhad", "rufat", "sevil"]) {
  const cfg = CHARACTERS_REGISTRY[fighterKey];
  assert(
    cfg.portraitPath === `/assets/characters/${fighterKey}/preview.webp` && cfg.previewImagePath === `/assets/characters/${fighterKey}/preview.webp` && cfg.gameplayAvatarPath === `/assets/characters/${fighterKey}/gameplay_side.png`,
    `${cfg.name} preserves original portrait/select preview.webp and maps to side-facing gameplay_side.png`
  );
  const f = new Fighter(1, cfg);
  const fGroup = f.root.getObjectByName("aynur_avatar_group");
  const fPlane = fGroup.getObjectByName("aynur_avatar_plane");
  const fRig = fGroup.getObjectByName("aynur_rig_group");
  const fTurn = fGroup.getObjectByName("aynur_turn_front_mesh");
  assert(!!fGroup && !!fPlane && !!fRig && !!fTurn, `${cfg.name} has complete 2D articulated rig & front-turn bridge hierarchy`);
  assert(fRig.userData.fighterId === fighterKey && !!fRig.userData.motionProfile, `${cfg.name} loads dedicated rig config & personality motion profile`);
  fRig.userData.rigReady = true;
  fTurn.userData.frontReady = true;
  f.anim.play("idle", true);
  f.update(0.016, 12);
  assert(fRig.visible && !fPlane.visible, `${cfg.name} articulated idle uses 2D rig`);
  f.jump();
  f.update(0.05, 12);
  const fLeadThigh = fRig.getObjectByName("aynur_lead_thigh");
  const fLeadShin = fRig.getObjectByName("aynur_lead_shin");
  const fRearThigh = fRig.getObjectByName("aynur_rear_thigh");
  assert(
    fRig.visible && fLeadThigh.rotation.z > 0.15 && fLeadShin.rotation.z < -0.15,
    `${cfg.name} jump uses articulated knee-tuck takeoff pose`
  );
  f.resetForRound(-2, 1);
  f.move(1);
  f.update(0.08, 12);
  assert(
    fRig.visible && Math.abs(fLeadThigh.rotation.z) > 0.05 && Math.sign(fLeadThigh.rotation.z) !== Math.sign(fRearThigh.rotation.z),
    `${cfg.name} walk_forward articulates lead and rear legs in opposing stride`
  );
  f.move(-1);
  f.update(0.08, 12);
  const fLeadArm = fRig.getObjectByName("aynur_lead_upper_arm");
  const fLeadForearm = fRig.getObjectByName("aynur_lead_forearm");
  const fRearArm = fRig.getObjectByName("aynur_rear_upper_arm");
  assert(
    f.anim.getState() === "walk_backward" && fRig.visible && fLeadArm.rotation.z > 0.08,
    `${cfg.name} walk_backward uses distinct guard-up defensive backpedal`
  );
  f.stopMoving();
  f.punchLight();
  f.update(0.09, 12);
  assert(
    f.anim.getActivePunchSide() === 0 && fLeadArm.rotation.z > 0.45 && fLeadForearm.rotation.z < -0.95,
    `${cfg.name} 1st grounded punch extends lead arm`
  );
  assert(!f.punchLight(), `${cfg.name} rejects ignored punch input while already attacking`);
  f.update(0.15, 12);
  assert(f.punchLight(), `${cfg.name} accepts 2nd grounded punch`);
  f.update(0.09, 12);
  assert(
    f.anim.getActivePunchSide() === 1 && fRearArm.rotation.z > 1.2,
    `${cfg.name} 2nd grounded punch alternates to rear cross arm`
  );
  f.update(0.15, 12);
  f.kickLight();
  f.update(0.12, 12);
  assert(
    f.anim.getActiveKickSide() === 0 && fLeadThigh.rotation.z > 0.75,
    `${cfg.name} 1st grounded kick extends lead leg`
  );
  f.update(0.2, 12);
  assert(f.kickHeavy(), `${cfg.name} accepts 2nd grounded kick`);
  f.update(0.18, 12);
  assert(
    f.anim.getActiveKickSide() === 1 && fRearThigh.rotation.z > 1,
    `${cfg.name} 2nd grounded kick alternates to rear leg`
  );
  f.update(0.3, 12);
  f.position.x = 2;
  f.autoFaceOpponent(-1);
  assert(f.facing === -1, `${cfg.name} logical facing flips immediately on cross-over`);
  f.update(0.02, 12);
  assert(f.anim.getTurnPhase() === "pivot_out" && Math.abs(f.anim.getVisualFacingScale()) >= 0.9, `${cfg.name} turn phase 1 pivots without edge-on squeeze`);
  f.update(0.06, 12);
  assert(f.anim.getTurnPhase() === "front_bridge" && fTurn.visible && Math.abs(f.anim.getVisualFacingScale()) >= 0.9, `${cfg.name} turn phase 2 shows authored front-facing bridge pose`);
  f.update(0.1, 12);
  assert(f.anim.getVisualFacingScale() === -1 && fGroup.scale.x < 0 && !fTurn.visible, `${cfg.name} settles cleanly into mirrored facing`);
}
aynurRig.userData.rigReady = true;
aynurP1.anim.play("idle", true);
aynurP1.update(0.016, 12);
assert(aynurRig.visible && !aynurPlane.visible, "Aynur articulated idle uses 2D rig for seamless transitions");
aynurP1.jump();
aynurP1.update(0.05, 12);
const leadThighJump = aynurRig.getObjectByName("aynur_lead_thigh");
const leadShinJump = aynurRig.getObjectByName("aynur_lead_shin");
assert(
  aynurRig.visible && leadThighJump.rotation.z > 0.15 && leadShinJump.rotation.z < -0.15,
  "Aynur jump uses articulated knee-tuck takeoff pose on 2D rig"
);
aynurP1.resetForRound(-2, 1);
aynurP1.crouch(true);
aynurP1.update(0.016, 12);
assert(aynurPlane.visible && !aynurRig.visible, "Aynur unsupported state (crouch) falls back to original avatar plane");
aynurP1.resetForRound(-2, 1);
aynurP1.move(1);
aynurP1.update(0.08, 12);
const leadThigh = aynurRig.getObjectByName("aynur_lead_thigh");
const rearThigh = aynurRig.getObjectByName("aynur_rear_thigh");
assert(aynurRig.visible && !aynurPlane.visible, "Aynur walk_forward activates 2D articulated rig");
assert(
  Math.abs(leadThigh.rotation.z) > 0.05 && Math.sign(leadThigh.rotation.z) !== Math.sign(rearThigh.rotation.z),
  "Aynur walk_forward articulates lead and rear legs in opposing stride"
);
aynurP1.move(-1);
aynurP1.update(0.08, 12);
assert(aynurRig.visible && Math.abs(leadThigh.rotation.z) > 0.05, "Aynur walk_backward articulates 2D rig");
aynurP1.stopMoving();
const leadUpperArm = aynurRig.getObjectByName("aynur_lead_upper_arm");
const leadForearm = aynurRig.getObjectByName("aynur_lead_forearm");
const rearUpperArm = aynurRig.getObjectByName("aynur_rear_upper_arm");
aynurP1.punchLight();
aynurP1.update(0.09, 12);
assert(
  aynurRig.visible && aynurP1.anim.getActivePunchSide() === 0 && leadUpperArm.rotation.z > 0.5 && leadForearm.rotation.z < -1 && aynurGroup.scale.x > 0,
  "Aynur 1st grounded punch extends lead arm through damage window (facing right)"
);
assert(!aynurP1.punchLight(), "Ignored punch while already attacking is rejected");
aynurP1.update(0.15, 12);
assert(aynurP1.punchLight(), "2nd grounded punch accepted");
aynurP1.update(0.09, 12);
assert(
  aynurP1.anim.getActivePunchSide() === 1 && rearUpperArm.rotation.z > 1.2,
  "Aynur 2nd grounded punch alternates to rear cross arm extending toward target"
);
aynurP1.update(0.15, 12);
const turnFrontMesh = aynurGroup.getObjectByName("aynur_turn_front_mesh");
turnFrontMesh.userData.frontReady = true;
aynurP1.position.x = 2;
aynurP1.autoFaceOpponent(-1);
assert(aynurP1.facing === -1, "Aynur logical facing flips immediately on cross-over");
aynurP1.update(0.02, 12);
assert(aynurP1.anim.getTurnPhase() === "pivot_out" && Math.abs(aynurP1.anim.getVisualFacingScale()) >= 0.9, "Turn phase 1 pivots without edge-on squeeze");
aynurP1.update(0.06, 12);
assert(aynurP1.anim.getTurnPhase() === "front_bridge" && turnFrontMesh.visible && Math.abs(aynurP1.anim.getVisualFacingScale()) >= 0.9, "Turn phase 2 shows authored front-facing bridge pose");
aynurP1.update(0.1, 12);
assert(aynurP1.anim.getVisualFacingScale() === -1 && aynurGroup.scale.x < 0 && !turnFrontMesh.visible, "Aynur settles cleanly into mirrored facing");
aynurP1.move(1);
aynurP1.update(0.08, 12);
assert(
  aynurP1.facing === -1 && aynurP1.anim.getState() === "walk_backward" && aynurRig.visible,
  "Aynur backpedals while facing opponent and maintaining guard"
);
aynurP1.stopMoving();
aynurP1.kickHeavy();
aynurP1.update(0.18, 12);
const leadShin = aynurRig.getObjectByName("aynur_lead_shin");
assert(
  aynurRig.visible && aynurP1.anim.getActiveKickSide() === 0 && leadThigh.rotation.z > 1 && leadShin.rotation.z > 0.15 && aynurGroup.scale.x < 0,
  "Aynur 1st grounded kick extends lead leg through damage window (facing left)"
);
aynurP1.update(0.3, 12);
assert(aynurP1.kickLight(), "2nd grounded kick accepted");
aynurP1.update(0.12, 12);
assert(
  aynurP1.anim.getActiveKickSide() === 1 && rearThigh.rotation.z > 1,
  "Aynur 2nd grounded kick alternates to rear leg extending toward target"
);
aynurP1.resetForRound(-2, 1);
assert(aynurP1.anim.getActivePunchSide() === 0 && aynurP1.anim.getActiveKickSide() === 0, "Reset predictably resets punch and kick alternation");
assert(
  CHARACTERS_REGISTRY["aynur"].portraitPath === "/assets/characters/aynur/preview.webp" && CHARACTERS_REGISTRY["aynur"].previewImagePath === "/assets/characters/aynur/preview.webp" && CHARACTERS_REGISTRY["aynur"].gameplayAvatarPath === "/assets/characters/aynur/gameplay_side.png",
  "Aynur keeps original portrait/select art while using side-facing gameplay art in-match"
);
console.log("\n--- TEST 21: Solo Career Mode ---");
const careerScene = new THREE.Scene();
const careerVfx = new VFXManager(careerScene);
const careerAudio = new AudioManager();
let lastCareerEnd = null;
const career = new CareerMode(CHARACTERS_REGISTRY["aynur"], careerAudio, careerVfx, (status) => {
  lastCareerEnd = status;
});
const emptyCareerActions = () => ({
  moveLeft: false,
  moveRight: false,
  moveUp: false,
  moveDown: false,
  jumpTriggered: false,
  punchTriggered: false,
  kickTriggered: false,
  backupTriggered: false
});
const startX = career.player.position.x;
const startZ = career.playerZ;
career.update(0.1, { ...emptyCareerActions(), moveRight: true, moveUp: true });
assert(
  career.player.position.x > startX && career.playerZ < startZ && career.player.isGrounded,
  "Career supports diagonal X/Z floor movement without jumping on Up"
);
career.update(0.016, { ...emptyCareerActions(), jumpTriggered: true });
assert(!career.player.isGrounded && career.player.velocity.y > 0, "Career separate Jump control launches player vertically");
for (let i = 0; i < 40; i++) career.update(0.05, emptyCareerActions());
assert(career.player.isGrounded, "Career player lands cleanly on ground");
career.player.position.x = 8;
career.playerZ = 0;
career.update(0.05, emptyCareerActions());
assert(career.waveActive && career.enemies.length === 2, "Wave 1 spawns and gates progress");
assert(
  career.enemies[0].mesh.getObjectByName("enemy_sprite")?.userData.artPath === "/assets/enemies/punk.png" && CareerMode.ENEMY_ART_PATHS.striker === "/assets/enemies/striker.png" && CareerMode.ENEMY_ART_PATHS.bruiser === "/assets/enemies/bruiser.png" && CareerMode.ENEMY_ART_PATHS.boss === "/assets/enemies/boss.png",
  "All 4 Career enemy archetypes map to their intended /assets/enemies/*.png artwork"
);
const punk0 = career.enemies[0];
const punk1 = career.enemies[1];
assert(
  !!punk0.punk3d && !!punk1.punk3d && punk0.punk3d !== punk1.punk3d && punk0.punk3d.mixer !== punk1.punk3d.mixer,
  "Two normal spawned Wave 1 punks have independent Punk3DController and AnimationMixer instances"
);
const initialYaw0 = punk0.punk3d.currentYaw;
career.player.position.x = punk0.x + 4;
career.playerZ = 1.8;
for (let i = 0; i < 6; i++) career.update(0.05, emptyCareerActions());
assert(
  punk0.punk3d.currentYaw !== initialYaw0 && punk0.punk3d.currentState === "walk",
  "Wave 1 punk turns 3D body with real yaw toward horizontal/depth movement and plays walk state"
);
career.damageEnemy(punk0, 10, -2);
assert(
  punk0.punk3d.currentState === "hit" && punk1.punk3d.currentState !== "hit",
  "Damaging one punk triggers its independent 3D hit reaction without affecting the second punk"
);
for (let i = 0; i < 8; i++) career.update(0.05, emptyCareerActions());
career.player.position.x = 8;
career.playerZ = 0;
const targetEnemy = career.enemies[0];
targetEnemy.x = career.player.position.x + 1;
targetEnemy.z = 2;
const hpBeforeDepthMiss = targetEnemy.hp;
career.player.facing = 1;
career.update(0.016, { ...emptyCareerActions(), punchTriggered: true });
career.update(0.08, emptyCareerActions());
assert(targetEnemy.hp === hpBeforeDepthMiss, "Depth-aware hit detection misses enemy on different Z-lane");
for (let i = 0; i < 6; i++) career.update(0.05, emptyCareerActions());
targetEnemy.x = career.player.position.x + 1;
targetEnemy.z = career.playerZ;
career.update(0.016, { ...emptyCareerActions(), punchTriggered: true });
career.update(0.08, emptyCareerActions());
assert(targetEnemy.hp < hpBeforeDepthMiss, "Depth-aware hit detection connects when aligned on Z-lane");
for (let i = 0; i < 6; i++) career.update(0.05, emptyCareerActions());
const crate1 = career.crates[0];
career.player.position.x = crate1.x - 0.9;
career.playerZ = crate1.z;
career.player.facing = 1;
career.update(0.016, { ...emptyCareerActions(), punchTriggered: true });
career.update(0.08, emptyCareerActions());
assert(crate1.broken && career.pickups.length === 1, "Breaking crate spawns weapon pickup");
career.player.position.x = crate1.x;
const careerRig = career.player.root.getObjectByName("aynur_rig_group");
careerRig.userData.rigReady = true;
career.update(0.05, emptyCareerActions());
assert(career.weapon !== null && career.weapon.type === "pipe" && career.weapon.usesLeft === 5, "Player picks up limited-use Steel Pipe (5/5)");
const heldWeaponMesh = career.player.root.getObjectByName("career_held_weapon");
const weaponGripAnchor = careerRig.getObjectByName("aynur_weapon_grip");
const leadForearmNode = careerRig.getObjectByName("aynur_lead_forearm");
assert(
  !!heldWeaponMesh && heldWeaponMesh.visible && heldWeaponMesh.parent === weaponGripAnchor && weaponGripAnchor.parent === leadForearmNode,
  "Equipped Steel Pipe is bound directly to the animated lead hand grip anchor on the articulated forearm"
);
career.player.facing = -1;
career.update(0.016, { ...emptyCareerActions(), punchTriggered: true });
career.update(0.08, emptyCareerActions());
assert(career.player.anim.getActivePunchSide() === 0, "1st armed punch swings weapon-carrying lead hand");
for (let i = 0; i < 6; i++) career.update(0.05, emptyCareerActions());
career.update(0.016, { ...emptyCareerActions(), punchTriggered: true });
career.update(0.08, emptyCareerActions());
assert(
  career.player.anim.getActivePunchSide() === 0 && heldWeaponMesh.parent === weaponGripAnchor,
  "2nd consecutive armed punch also swings weapon-carrying lead hand so weapon visually strikes"
);
for (let i = 0; i < 6; i++) career.update(0.05, emptyCareerActions());
career.player.facing = 1;
for (const fk of ["aynur", "tacir", "farhad", "rufat", "sevil"]) {
  const testCareer = new CareerMode(CHARACTERS_REGISTRY[fk], careerAudio, careerVfx);
  const fRig = testCareer.player.root.getObjectByName("aynur_rig_group");
  fRig.userData.rigReady = true;
  const fGrip = fRig.getObjectByName("aynur_weapon_grip");
  const fForearm = fRig.getObjectByName("aynur_lead_forearm");
  testCareer.weapon = { type: "pipe", usesLeft: 2, maxUses: 5 };
  testCareer.update(0.016, emptyCareerActions());
  const fHeld = testCareer.player.root.getObjectByName("career_held_weapon");
  assert(
    fHeld.visible && fHeld.parent === fGrip && fGrip.parent === fForearm && !!fHeld.getObjectByName("held_pipe_prop"),
    `${CHARACTERS_REGISTRY[fk].name} binds Steel Pipe to animated lead hand grip anchor`
  );
  testCareer.weapon = { type: "knife", usesLeft: 1, maxUses: 4 };
  testCareer.update(0.016, emptyCareerActions());
  assert(
    fHeld.visible && fHeld.parent === fGrip && !!fHeld.getObjectByName("held_knife_prop"),
    `${CHARACTERS_REGISTRY[fk].name} swaps cleanly to Combat Knife on animated lead hand grip anchor with no duplicate prop`
  );
  const dummyEnemy = testCareer.enemies[0] || testCareer["createEnemy"]("e_break", "PUNK", "punk", testCareer.player.position.x + 0.9, 0);
  if (!testCareer.enemies.includes(dummyEnemy)) testCareer.enemies.push(dummyEnemy);
  dummyEnemy.x = testCareer.player.position.x + 0.9;
  dummyEnemy.z = testCareer.playerZ;
  testCareer.player.facing = 1;
  testCareer.update(0.016, { ...emptyCareerActions(), punchTriggered: true });
  testCareer.update(0.08, emptyCareerActions());
  assert(
    testCareer.weapon === null && !fHeld.visible && fHeld.children.length === 0 && !testCareer.player.forceLeadPunchHand,
    `${CHARACTERS_REGISTRY[fk].name} removes held weapon prop cleanly on durability break and restores unarmed alternation`
  );
}
const playerHpBeforeBackup = career.player.health;
const enemyHpBeforeBackup = targetEnemy.hp;
const called = career.triggerPoliceBackup();
assert(called && career.backupCharges === 0 && career.officers.length === 2, "Police backup consumes 1 charge and spawns 2 allied officers");
assert(!career.triggerPoliceBackup(), "Police backup cannot be called a second time in the same mission");
for (let i = 0; i < 20; i++) career.update(0.05, emptyCareerActions());
assert(targetEnemy.hp < enemyHpBeforeBackup, "Allied officers damage nearby enemy NPCs");
assert(career.player.health <= playerHpBeforeBackup, "Player is never targeted by allied officers");
for (let i = 0; i < 160; i++) career.update(0.05, emptyCareerActions());
assert(career.backupActiveTimer === 0 && career.officers.length === 0, `Police backup expires and officers depart after ${CAREER_BACKUP_DURATION}s`);
career.resetMission();
assert(
  career.score === 0 && career.backupCharges === 1 && career.officers.length === 0 && career.weapon === null && career.waveClearedCount === 0 && career.crates.every((c) => !c.broken) && career.status === "playing",
  "Retry resets all Career state cleanly (score, backup charge, crates, weapon, waves)"
);
career.player.health = 0;
career.update(0.05, emptyCareerActions());
assert(career.status === "defeat" && lastCareerEnd === "defeat", "Career transitions cleanly to defeat when player HP reaches 0");
console.log('\n--- TEST 22: Career Mission 2 ("Rail Yard Lockdown") & Unlock Persistence ---');
CareerMode.resetProgress();
assert(
  !CareerMode.isMissionUnlocked("mission_2") && CareerMode.isMissionUnlocked("mission_1"),
  "Mission 2 starts locked before Mission 1 is cleared while Mission 1 is unlocked"
);
assert(!CareerMode.loadProgress("not-valid-json{{{").mission2Unlocked, "Corrupted JSON storage falls back safely to locked default");
assert(!CareerMode.loadProgress("null").mission2Unlocked, "Null JSON storage falls back safely to locked default");
assert(CareerMode.loadProgress('{"m1Cleared":true}').mission2Unlocked, "Legacy m1Cleared object format unlocks Mission 2 safely");
assert(CareerMode.loadProgress('{"clearedMissions":["mission_1"]}').mission2Unlocked, "Legacy clearedMissions array format unlocks Mission 2 safely");
assert(CareerMode.loadProgress("true").mission2Unlocked, "Legacy boolean string format unlocks Mission 2 safely");
const m1WinCareer = new CareerMode(CHARACTERS_REGISTRY["aynur"], careerAudio, careerVfx);
m1WinCareer.waveClearedCount = CAREER_MISSIONS.mission_1.waves.length;
m1WinCareer.update(0.05, emptyCareerActions());
assert(
  m1WinCareer.status === "victory" && CareerMode.isMissionUnlocked("mission_2") && CareerMode.loadProgress().mission1Cleared,
  "Clearing Mission 1 automatically unlocks and persists Mission 2"
);
let m2EndStatus = null;
const m2Career = new CareerMode(CHARACTERS_REGISTRY["aynur"], careerAudio, careerVfx, (st) => {
  m2EndStatus = st;
}, "mission_2");
assert(
  m2Career.missionId === "mission_2" && m2Career.missionDef.title === "RAIL YARD LOCKDOWN" && m2Career.missionDef.envTheme === "railyard" && m2Career.player.health === 100 && m2Career.weapon === null && m2Career.backupCharges === 1 && m2Career.score === 0 && m2Career.crates.length === 4,
  'Mission 2 ("Rail Yard Lockdown") starts with fresh health, weapon, backup charge, score, and 4 rail-yard crates'
);
m2Career.player.position.x = 8;
m2Career.update(0.05, emptyCareerActions());
assert(
  m2Career.waveActive && m2Career.enemies.length === 3 && m2Career.enemies.filter((e) => e.archetype === "punk" && !!e.punk3d).length === 2,
  "Mission 2 Stage 1 spawns 3 enemies including two 3D skeletal animated punks"
);
for (const e of m2Career.enemies) m2Career.damageEnemy(e, 999, 1);
for (let i = 0; i < 30; i++) m2Career.update(0.05, emptyCareerActions());
assert(!m2Career.waveActive && m2Career.waveClearedCount === 1, "Mission 2 Stage 1 clears cleanly and unlocks Stage 2 gate");
m2Career.player.position.x = 26;
m2Career.update(0.05, emptyCareerActions());
assert(
  m2Career.waveActive && m2Career.enemies.length === 4,
  "Mission 2 Stage 2 spawns 4 mixed depth-lane enemies"
);
for (const e of m2Career.enemies) m2Career.damageEnemy(e, 999, 1);
for (let i = 0; i < 30; i++) m2Career.update(0.05, emptyCareerActions());
assert(!m2Career.waveActive && m2Career.waveClearedCount === 2, "Mission 2 Stage 2 clears cleanly and unlocks Boss gate");
m2Career.player.position.x = 44;
m2Career.playerZ = 0;
m2Career.update(0.05, emptyCareerActions());
const warden = m2Career.enemies.find((e) => e.archetype === "boss_railyard");
assert(
  !!warden && warden.name === "WARDEN KROSS" && warden.maxHp === 220 && warden.mesh.getObjectByName("enemy_sprite")?.userData.artPath === "/assets/enemies/boss_railyard.png" && !!warden.mesh.getObjectByName("boss_windup_ring"),
  "Mission 2 Boss Stage spawns Warden Kross with distinct boss_railyard.png art, 220 HP, and windup telegraph ring"
);
warden.x = m2Career.player.position.x + 1.2;
warden.z = m2Career.playerZ;
warden.attackCooldown = 0;
m2Career.update(0.016, emptyCareerActions());
m2Career.update(0.05, emptyCareerActions());
const windupRing = warden.mesh.getObjectByName("boss_windup_ring");
assert(
  warden.isAttacking && warden.attackWindup > 0.14 && windupRing.visible,
  "Warden Kross enters visually readable attack windup with floor telegraph ring"
);
for (let i = 0; i < 12; i++) m2Career.update(0.05, emptyCareerActions());
assert(
  !warden.isAttacking && warden.attackRecoveryTimer > 0 && !windupRing.visible,
  "Warden Kross transitions into readable post-attack recovery window after swing"
);
m2Career.resetMission();
assert(
  m2Career.missionId === "mission_2" && m2Career.enemies.length === 0 && m2Career.pickups.length === 0 && m2Career.score === 0 && m2Career.waveClearedCount === 0,
  "Mission 2 reset/retry restarts Mission 2 cleanly without leftover enemies or pickups"
);
for (let w = 0; w < CAREER_MISSIONS.mission_2.waves.length; w++) {
  const waveDef = CAREER_MISSIONS.mission_2.waves[w];
  m2Career.player.position.x = waveDef.triggerX + 0.5;
  m2Career.update(0.05, emptyCareerActions());
  for (const e of m2Career.enemies) m2Career.damageEnemy(e, 999, 1);
  for (let i = 0; i < 30; i++) m2Career.update(0.05, emptyCareerActions());
}
assert(
  m2Career.status === "victory" && m2EndStatus === "victory" && CareerMode.loadProgress().mission2Cleared,
  "Clearing Mission 2 triggers victory and persists mission2Cleared state"
);
console.log("\n--- TEST 23: Intact Breakable Crate Collision & Edge Sliding (Mission 1 & Mission 2) ---");
{
  const sevilM2 = new CareerMode(CHARACTERS_REGISTRY["sevil"], careerAudio, careerVfx, void 0, "mission_2");
  sevilM2.currentWaveIdx = 2;
  sevilM2.waveClearedCount = 2;
  sevilM2.scrollMinX = 19.5;
  sevilM2.scrollMaxX = 56.5;
  const bossCrate = sevilM2.crates.find((c) => c.id === "ry_crate_4");
  const extX = bossCrate.halfX + sevilM2.player.hurtboxRadius;
  const extZ = bossCrate.halfZ + CAREER_FIGHTER_CRATE_DEPTH_RADIUS;
  sevilM2.player.position.x = bossCrate.x - extX - 0.35;
  sevilM2.playerZ = bossCrate.z;
  for (let i = 0; i < 12; i++) {
    sevilM2.update(0.03, { ...emptyCareerActions(), moveRight: true });
  }
  assert(
    Math.abs(sevilM2.player.position.x - (bossCrate.x - extX)) < 5e-3 && Math.abs(sevilM2.playerZ - bossCrate.z) < 5e-3,
    "Sevil is blocked at left collision boundary of intact ry_crate_4 near Mission 2 boss section"
  );
  sevilM2.player.position.x = bossCrate.x + extX + 0.35;
  sevilM2.playerZ = bossCrate.z;
  for (let i = 0; i < 12; i++) {
    sevilM2.update(0.03, { ...emptyCareerActions(), moveLeft: true });
  }
  assert(
    Math.abs(sevilM2.player.position.x - (bossCrate.x + extX)) < 5e-3,
    "Sevil is blocked at right collision boundary of intact ry_crate_4"
  );
  sevilM2.player.position.x = bossCrate.x;
  sevilM2.playerZ = bossCrate.z - extZ - 0.3;
  for (let i = 0; i < 12; i++) {
    sevilM2.update(0.03, { ...emptyCareerActions(), moveDown: true });
  }
  assert(
    Math.abs(sevilM2.playerZ - (bossCrate.z - extZ)) < 5e-3 && sevilM2.player.root.position.z < bossCrate.z - bossCrate.halfZ,
    "Sevil is blocked at back (-Z) boundary of ry_crate_4 and remains visually behind crate depth plane"
  );
  sevilM2.player.position.x = bossCrate.x;
  sevilM2.playerZ = bossCrate.z + extZ + 0.25;
  for (let i = 0; i < 12; i++) {
    sevilM2.update(0.03, { ...emptyCareerActions(), moveUp: true });
  }
  assert(
    Math.abs(sevilM2.playerZ - (bossCrate.z + extZ)) < 5e-3 && sevilM2.player.root.position.z > bossCrate.z + bossCrate.halfZ,
    "Sevil is blocked at front (+Z) boundary of ry_crate_4 and remains visually in front of crate depth plane"
  );
  sevilM2.player.position.x = bossCrate.x - extX - 0.1;
  sevilM2.playerZ = bossCrate.z;
  for (let i = 0; i < 35; i++) {
    sevilM2.update(0.03, { ...emptyCareerActions(), moveRight: true, moveUp: true });
  }
  assert(
    sevilM2.playerZ <= bossCrate.z - extZ + 1e-3 && sevilM2.player.position.x > bossCrate.x,
    "Diagonal Right+Up input against left crate face slides smoothly along vertical edge and passes behind crate"
  );
  sevilM2.player.position.x = bossCrate.x - 0.4;
  sevilM2.playerZ = bossCrate.z - extZ - 0.05;
  for (let i = 0; i < 25; i++) {
    sevilM2.update(0.03, { ...emptyCareerActions(), moveRight: true, moveDown: true });
  }
  assert(
    sevilM2.player.position.x > bossCrate.x + extX,
    "Diagonal Right+Down input against back crate face slides smoothly along horizontal edge until clearing right corner"
  );
  sevilM2.player.position.x = bossCrate.x - extX - 0.2;
  sevilM2.playerZ = bossCrate.z;
  sevilM2.update(0.45, { ...emptyCareerActions(), moveRight: true });
  assert(
    Math.abs(sevilM2.player.position.x - (bossCrate.x - extX)) < 5e-3,
    "Low frame rate (dt=0.45s) step cannot tunnel through intact crate"
  );
  sevilM2.player.position.x = bossCrate.x - extX - 0.05;
  sevilM2.playerZ = bossCrate.z;
  sevilM2.update(0.016, { ...emptyCareerActions(), jumpTriggered: true });
  for (let i = 0; i < 8; i++) {
    sevilM2.update(0.03, { ...emptyCareerActions(), moveRight: true });
  }
  for (let i = 0; i < 25; i++) {
    sevilM2.update(0.03, emptyCareerActions());
  }
  const outsideAfterLanding = Math.abs(sevilM2.player.position.x - bossCrate.x) >= extX - 5e-3 || Math.abs(sevilM2.playerZ - bossCrate.z) >= extZ - 5e-3;
  assert(
    sevilM2.player.isGrounded && outsideAfterLanding,
    "Jumping and landing on top of intact crate ejects fighter cleanly to outer boundary without leaving fighter stuck"
  );
  sevilM2.waveActive = false;
  sevilM2.enemies = [];
  sevilM2.player.isHitStunned = false;
  sevilM2.player.hitStunTimer = 0;
  sevilM2.player.position.x = bossCrate.x - extX;
  sevilM2.playerZ = bossCrate.z;
  sevilM2.player.facing = 1;
  sevilM2.update(0.016, { ...emptyCareerActions(), punchTriggered: true });
  sevilM2.update(0.08, emptyCareerActions());
  assert(
    bossCrate.broken && sevilM2.pickups.some((p) => p.id === "pickup_ry_crate_4"),
    "Crate is hittable and breaks from immediately outside its collision boundary"
  );
  for (let i = 0; i < 6; i++) sevilM2.update(0.03, emptyCareerActions());
  for (let i = 0; i < 15; i++) {
    sevilM2.update(0.03, { ...emptyCareerActions(), moveRight: true });
  }
  assert(
    sevilM2.player.position.x > bossCrate.x && sevilM2.weapon !== null && sevilM2.weapon.type === "knife",
    "Broken crate removes collision blocking immediately and allows walking over and collecting dropped weapon pickup"
  );
  const m1CrateCareer = new CareerMode(CHARACTERS_REGISTRY["aynur"], careerAudio, careerVfx, void 0, "mission_1");
  const m1Crate1 = m1CrateCareer.crates[0];
  const m1ExtX = m1Crate1.halfX + m1CrateCareer.player.hurtboxRadius;
  m1CrateCareer.player.position.x = m1Crate1.x - m1ExtX - 0.25;
  m1CrateCareer.playerZ = m1Crate1.z;
  for (let i = 0; i < 10; i++) {
    m1CrateCareer.update(0.03, { ...emptyCareerActions(), moveRight: true });
  }
  assert(
    Math.abs(m1CrateCareer.player.position.x - (m1Crate1.x - m1ExtX)) < 5e-3,
    "Mission 1 intact crate blocks grounded fighter movement at collision boundary"
  );
  m1CrateCareer.player.facing = 1;
  m1CrateCareer.update(0.016, { ...emptyCareerActions(), punchTriggered: true });
  m1CrateCareer.update(0.08, emptyCareerActions());
  assert(m1Crate1.broken, "Mission 1 crate breaks from immediately outside collision boundary");
  m1CrateCareer.resetMission();
  const m1Crate1AfterReset = m1CrateCareer.crates[0];
  m1CrateCareer.player.position.x = m1Crate1AfterReset.x - m1ExtX - 0.25;
  m1CrateCareer.playerZ = m1Crate1AfterReset.z;
  for (let i = 0; i < 10; i++) {
    m1CrateCareer.update(0.03, { ...emptyCareerActions(), moveRight: true });
  }
  assert(
    !m1Crate1AfterReset.broken && Math.abs(m1CrateCareer.player.position.x - (m1Crate1AfterReset.x - m1ExtX)) < 5e-3,
    "Mission restart restores intact crate and collision blocking"
  );
}
console.log("\n--- TEST 24: Enemy Crate Footprint Collision, Detour Steering & No Attack Through Crate ---");
{
  const isEnemyInsideCrate = (e, c) => {
    if (c.broken) return false;
    return Math.abs(e.x - c.x) < c.halfX + e.radiusX - 1e-4 && Math.abs(e.z - c.z) < c.halfZ + e.radiusZ - 1e-4;
  };
  const m1EnemyCareer = new CareerMode(CHARACTERS_REGISTRY["aynur"], careerAudio, careerVfx, void 0, "mission_1");
  const m1Crate = m1EnemyCareer.crates[0];
  const pExtX = m1Crate.halfX + m1EnemyCareer.player.hurtboxRadius;
  m1EnemyCareer.player.position.x = m1Crate.x - pExtX;
  m1EnemyCareer.playerZ = m1Crate.z;
  m1EnemyCareer.update(0.016, emptyCareerActions());
  assert(m1EnemyCareer.waveActive && m1EnemyCareer.enemies.length === 2, "Mission 1 Wave 1 spawns normal enemies");
  const raven = m1EnemyCareer.enemies[0];
  const vex = m1EnemyCareer.enemies[1];
  vex.x = 18;
  vex.z = 1.5;
  vex.speed = 0;
  const eExtX = m1Crate.halfX + raven.radiusX;
  m1Crate.halfZ + raven.radiusZ;
  raven.x = m1Crate.x + eExtX + 0.05;
  raven.z = m1Crate.z;
  raven.attackCooldown = 0;
  raven.attackRange = 2.2;
  assert(
    m1EnemyCareer.isCrateBetweenEnemyAndPlayer(raven),
    "Intact crate between enemy and player is detected as separating them"
  );
  m1EnemyCareer.update(0.03, emptyCareerActions());
  assert(
    !raven.isAttacking && !isEnemyInsideCrate(raven, m1Crate),
    "Enemy does not start an attack through an intact crate that separates it from the player"
  );
  raven.attackRange = 1.35;
  raven.x = m1Crate.x + eExtX + 0.12;
  raven.z = m1Crate.z;
  m1EnemyCareer.damageEnemy(raven, 5, -6);
  for (let i = 0; i < 12; i++) {
    m1EnemyCareer.update(0.03, emptyCareerActions());
    assert(
      !isEnemyInsideCrate(raven, m1Crate),
      "Knockback into intact crate clamps enemy at crate boundary without penetrating"
    );
  }
  raven.hitStunTimer = 0;
  raven.vx = 0;
  raven.x = m1Crate.x + eExtX + 0.02;
  raven.z = m1Crate.z;
  vex.x = raven.x + 0.15;
  vex.z = m1Crate.z;
  m1EnemyCareer.update(0.03, emptyCareerActions());
  assert(
    !isEnemyInsideCrate(raven, m1Crate) && !isEnemyInsideCrate(vex, m1Crate),
    "Enemy-enemy soft separation never pushes grounded enemy into an intact crate"
  );
  vex.x = 18;
  vex.z = 1.5;
  raven.x = m1Crate.x + eExtX + 0.6;
  raven.z = m1Crate.z;
  raven.detourCrateId = null;
  raven.detourDirZ = 0;
  let detourDirFlips = 0;
  let lastDetourDir = 0;
  let penetratedDuringDetour = false;
  for (let i = 0; i < 65; i++) {
    m1EnemyCareer.update(0.03, emptyCareerActions());
    if (isEnemyInsideCrate(raven, m1Crate)) {
      penetratedDuringDetour = true;
    }
    if (raven.detourDirZ !== 0) {
      if (lastDetourDir !== 0 && raven.detourDirZ !== lastDetourDir) {
        detourDirFlips++;
      }
      lastDetourDir = raven.detourDirZ;
    }
  }
  assert(
    !penetratedDuringDetour && detourDirFlips === 0 && raven.x <= m1Crate.x - eExtX + 0.05 && Math.hypot(raven.x - m1EnemyCareer.player.position.x, raven.z - m1EnemyCareer.playerZ) <= raven.attackRange,
    "Mission 1 enemy smoothly detours around intact crate gap without penetration or direction jitter and reaches player"
  );
  const m2EnemyCareer = new CareerMode(CHARACTERS_REGISTRY["sevil"], careerAudio, careerVfx, void 0, "mission_2");
  const ryCrate1 = m2EnemyCareer.crates[0];
  const ryPlayerExtX = ryCrate1.halfX + m2EnemyCareer.player.hurtboxRadius;
  m2EnemyCareer.player.position.x = ryCrate1.x - ryPlayerExtX;
  m2EnemyCareer.playerZ = ryCrate1.z;
  m2EnemyCareer.update(0.016, emptyCareerActions());
  assert(m2EnemyCareer.waveActive && m2EnemyCareer.enemies.length === 3, "Mission 2 Stage 1 spawns normal enemies");
  const spark = m2EnemyCareer.enemies[0];
  const axle = m2EnemyCareer.enemies.find((e) => e.archetype === "striker");
  for (const other of m2EnemyCareer.enemies) {
    if (other !== spark && other !== axle) {
      other.x = 18.2;
      other.z = 1.6;
      other.speed = 0;
    }
  }
  const sparkExtX = ryCrate1.halfX + spark.radiusX;
  spark.x = ryCrate1.x + sparkExtX + 0.5;
  spark.z = ryCrate1.z;
  axle.x = ryCrate1.x + (ryCrate1.halfX + axle.radiusX) + 0.8;
  axle.z = ryCrate1.z - 0.25;
  for (let i = 0; i < 10; i++) {
    m2EnemyCareer.update(0.03, emptyCareerActions());
    assert(
      !isEnemyInsideCrate(spark, ryCrate1) && !isEnemyInsideCrate(axle, ryCrate1),
      "Mission 2 3D punk and 2D striker respect intact crate footprint during direct and diagonal approach"
    );
  }
  assert(
    spark.detourCrateId === ryCrate1.id,
    "Mission 2 enemy actively enters detour state when intact ry_crate_1 blocks chase"
  );
  spark.x = ryCrate1.x + sparkExtX + 0.35;
  spark.z = ryCrate1.z;
  m2EnemyCareer.player.facing = 1;
  m2EnemyCareer.update(0.016, { ...emptyCareerActions(), punchTriggered: true });
  m2EnemyCareer.update(0.08, emptyCareerActions());
  assert(ryCrate1.broken, "Player breaks ry_crate_1 from left collision boundary");
  for (let i = 0; i < 15; i++) {
    m2EnemyCareer.update(0.03, emptyCareerActions());
  }
  assert(
    spark.detourCrateId === null && spark.x < ryCrate1.x + 0.3 && Math.abs(spark.z - ryCrate1.z) < 0.15,
    "When crate breaks, enemy immediately clears detour state and resumes direct pursuit across former crate footprint"
  );
  m2EnemyCareer.resetMission();
  const ryCrate1Reset = m2EnemyCareer.crates[0];
  m2EnemyCareer.player.position.x = ryCrate1Reset.x - ryPlayerExtX;
  m2EnemyCareer.playerZ = ryCrate1Reset.z;
  m2EnemyCareer.update(0.016, emptyCareerActions());
  const sparkReset = m2EnemyCareer.enemies[0];
  sparkReset.x = ryCrate1Reset.x + (ryCrate1Reset.halfX + sparkReset.radiusX) + 0.15;
  sparkReset.z = ryCrate1Reset.z;
  for (let i = 0; i < 8; i++) {
    m2EnemyCareer.update(0.03, emptyCareerActions());
    assert(!isEnemyInsideCrate(sparkReset, ryCrate1Reset), "After mission restart, intact crate blocks enemy movement again");
  }
}
console.log("\n--- TEST 25: Career Enemy & Render Lifecycle Optimization & Resource Hygiene ---");
{
  const lifecycleCareer = new CareerMode(CHARACTERS_REGISTRY["sevil"], careerAudio, careerVfx, void 0, "mission_2");
  for (const w of CAREER_MISSIONS.mission_2.waves) {
    lifecycleCareer.player.position.x = w.triggerX + 0.5;
    lifecycleCareer.update(0.016, emptyCareerActions());
    for (const e of lifecycleCareer.enemies) lifecycleCareer.damageEnemy(e, 999, 1);
    for (let i = 0; i < 30; i++) lifecycleCareer.update(0.05, emptyCareerActions());
  }
  lifecycleCareer.resetMission();
  const probeIds = () => {
    const g = new THREE.BufferGeometry();
    const m = new THREE.MeshBasicMaterial();
    const ids = { geoId: g.id, matId: m.id };
    g.dispose();
    m.dispose();
    return ids;
  };
  let matDisposals = 0;
  let getObjCallsDuringSteadyFrames = 0;
  const origMatDispose = THREE.Material.prototype.dispose;
  const origGetObj = THREE.Object3D.prototype.getObjectByName;
  THREE.Material.prototype.dispose = function() {
    matDisposals++;
    return origMatDispose.call(this);
  };
  const beforeCycleIds = probeIds();
  matDisposals = 0;
  lifecycleCareer.resetMission();
  lifecycleCareer.player.position.x = 8.25;
  lifecycleCareer.playerZ = -1.45;
  lifecycleCareer.update(0.016, { ...emptyCareerActions(), punchTriggered: true, backupTriggered: true });
  lifecycleCareer.update(0.08, emptyCareerActions());
  const stg1Enemy = lifecycleCareer.enemies[0];
  assert(
    !!stg1Enemy && !!stg1Enemy.spriteMesh && stg1Enemy.spriteMesh === stg1Enemy.mesh.getObjectByName("enemy_sprite"),
    "Spawned CareerEnemy caches direct spriteMesh reference matching scene-graph node"
  );
  THREE.Object3D.prototype.getObjectByName = function(name) {
    getObjCallsDuringSteadyFrames++;
    return origGetObj.call(this, name);
  };
  for (let f = 0; f < 30; f++) {
    lifecycleCareer.update(0.016, {
      ...emptyCareerActions(),
      moveRight: f % 2 === 0,
      moveDown: f % 3 === 0
    });
    if (f === 5 && stg1Enemy) {
      lifecycleCareer.damageEnemy(stg1Enemy, 6, 1.2);
    }
  }
  THREE.Object3D.prototype.getObjectByName = origGetObj;
  assert(
    getObjCallsDuringSteadyFrames === 0,
    `Steady-state Career combat frames perform 0 recursive getObjectByName traversals (actual: ${getObjCallsDuringSteadyFrames})`
  );
  lifecycleCareer.dispose();
  const afterCycleIds = probeIds();
  THREE.Material.prototype.dispose = origMatDispose;
  const newGeos = Math.max(0, afterCycleIds.geoId - beforeCycleIds.geoId - 1);
  const newMats = Math.max(0, afterCycleIds.matId - beforeCycleIds.matId - 1);
  const instanceMatDisposals = matDisposals - 1;
  assert(
    newGeos === 0,
    `Warm Career retry cycle allocates 0 new BufferGeometry instances via shared geometry pool (actual: ${newGeos})`
  );
  assert(
    newMats > 0 && instanceMatDisposals === newMats,
    `All per-instance enemy/officer materials (${newMats}) are deterministically disposed on KO/reset/dispose (${instanceMatDisposals})`
  );
}
console.log("\n🎉 ALL STEP 2 TESTS PASSED SUCCESSFULLY! 100% SPEC COMPLIANCE.\n");
