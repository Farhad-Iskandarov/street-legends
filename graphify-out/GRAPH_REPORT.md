# Graph Report - street-legends  (2026-11-24)

## Corpus Check
- 35 files · ~97,235 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: .bin 4, .gltf 4, .glb 2)

## Summary
- 864 nodes · 1904 edges · 36 communities (17 shown, 19 thin omitted)
- Extraction: 87% EXTRACTED · 13% INFERRED · 0% AMBIGUOUS · INFERRED: 240 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- AudioManager
- Game
- suite.js
- Fighter
- AnimationController
- MatchManager
- AnimationController
- UIManager
- suite.ts
- CareerMode
- AudioManager
- package.json
- CharacterPreviewRenderer
- CareerMode.ts
- VFXManager
- compilerOptions
- AnimationController.ts
- Game.ts
- FightingArena
- InputManager
- three
- 🚀 STEP 2: PERSONALIZED 3D CHARACTER INTEGRATION
- compilerOptions
- Punk3DController
- InputManager
- .create
- Punk3DController
- Aynur2DRig
- STREET LEGENDS — CHARACTER PHOTOGRAPH SUBMISSION GUIDE
- STREET LEGENDS — CHARACTER PHOTOGRAPH SUBMISSION GUIDE
- CollisionSystem
- Quaternius CC0 3D Asset Provenance (Wave 1 Street Punk Pilot)
- Quaternius CC0 3D Asset Provenance (Wave 1 Street Punk Pilot)
- VFXManager.ts
- Aynur2DRig
- CareerMode

## God Nodes (most connected - your core abstractions)
1. `Fighter` - 59 edges
2. `AnimationController` - 58 edges
3. `CareerMode` - 54 edges
4. `AnimationController` - 53 edges
5. `CareerMode` - 45 edges
6. `Game` - 42 edges
7. `UIManager` - 40 edges
8. `AudioManager` - 40 edges
9. `UIManager` - 30 edges
10. `VFXManager` - 29 edges

## Surprising Connections (you probably didn't know these)
- `CareerMode` --references--> `VFXManager`  [EXTRACTED]
  src/game/CareerMode.ts → src/game/VFXManager.ts
- `Game` --references--> `VFXManager`  [EXTRACTED]
  src/game/Game.ts → src/game/VFXManager.ts
- `Fighter` --references--> `AnimationController`  [EXTRACTED]
  src/characters/Fighter.ts → src/characters/AnimationController.ts
- `Fighter` --references--> `CharacterConfig`  [EXTRACTED]
  src/characters/Fighter.ts → src/characters/CharacterConfig.ts
- `Fighter` --references--> `CharacterMeshResult`  [EXTRACTED]
  src/characters/Fighter.ts → src/characters/ProceduralHumanoid.ts

## Import Cycles
- None detected.

## Communities (36 total, 19 thin omitted)

### Community 0 - "AudioManager"
Cohesion: 0.07
Nodes (9): AudioManager, CollisionSystem, CombatEvent, CombatSystem, ActiveComboState, ComboDefinition, ComboManager, COMBOS (+1 more)

### Community 1 - "Game"
Cohesion: 0.09
Nodes (4): CameraController, Game, TouchControls, UIManager

### Community 2 - "suite.js"
Cohesion: 0.03
Nodes (57): ARENA_LIST, aynurGroup, aynurP1, aynurPlane, aynurRig, blockedResult, called, career (+49 more)

### Community 8 - "suite.ts"
Cohesion: 0.06
Nodes (32): aynurP1, blockedResult, called, career, careerAudio, careerScene, careerVfx, dmgResult (+24 more)

### Community 11 - "package.json"
Cohesion: 0.10
Nodes (18): dependencies, three@^0.170.0, devDependencies, @types/three@^0.170.0, typescript@^5.6.3, vite@^6.0.1, name, private (+10 more)

### Community 13 - "CareerMode.ts"
Cohesion: 0.08
Nodes (24): Punk3DAnimState, BulletTracer, CAREER_BACKUP_DURATION, CAREER_CRATE_HALF_X, CAREER_CRATE_HALF_Z, CAREER_CRATE_HEIGHT, CAREER_DEPTH_TOLERANCE, CAREER_FIGHTER_CRATE_DEPTH_RADIUS (+16 more)

### Community 15 - "compilerOptions"
Cohesion: 0.12
Nodes (16): compilerOptions, allowImportingTsExtensions, isolatedModules, lib, module, moduleResolution, noEmit, noFallthroughCasesInSwitch (+8 more)

### Community 16 - "AnimationController.ts"
Cohesion: 0.13
Nodes (15): AnimationState, AynurRigPose, BoneTransform, LocomotionContext, Pose, ZERO_RIG_POSE, CachedPartTexture, FIGHTER_RIG_CONFIGS (+7 more)

### Community 17 - "Game.ts"
Cohesion: 0.13
Nodes (17): CHARACTER_LIST, CharacterAppearance, CHARACTERS_REGISTRY, OutfitConfig, SpecialAttackConfig, AttackHeight, AttackInfo, CAREER_MISSIONS (+9 more)

### Community 20 - "three"
Cohesion: 0.23
Nodes (7): three, CharacterConfig, CharacterModelLoader, FighterFactory, ArticulatedBones, CharacterMeshResult, ProceduralHumanoid

### Community 21 - "🚀 STEP 2: PERSONALIZED 3D CHARACTER INTEGRATION"
Cohesion: 0.18
Nodes (10): 1. Photo Reference Architecture, 2. Custom 3D Model Asset Paths, 3. Fighter Roster & Outfits, 4. Interactive 3D Character Selection Screen, 🎮 Keyboard Controls (Single Shared Keyboard), Player 1 (Blue Corner — Left Side of Keyboard), Player 2 (Red Corner — Right Side of Keyboard), Quick Start (Run Locally) (+2 more)

### Community 22 - "compilerOptions"
Cohesion: 0.18
Nodes (10): compilerOptions, module, moduleResolution, noEmit, outDir, rootDir, skipLibCheck, strict (+2 more)

### Community 24 - "InputManager"
Cohesion: 0.18
Nodes (4): InputManager, KeyHoldTracker, PlayerActions, ActivePointerBinding

### Community 28 - "STREET LEGENDS — CHARACTER PHOTOGRAPH SUBMISSION GUIDE"
Cohesion: 0.50
Nodes (3): Production & Privacy Guidelines, Recommended Photo References per Fighter, STREET LEGENDS — CHARACTER PHOTOGRAPH SUBMISSION GUIDE

### Community 29 - "STREET LEGENDS — CHARACTER PHOTOGRAPH SUBMISSION GUIDE"
Cohesion: 0.50
Nodes (3): Production & Privacy Guidelines, Recommended Photo References per Fighter, STREET LEGENDS — CHARACTER PHOTOGRAPH SUBMISSION GUIDE

### Community 31 - "Quaternius CC0 3D Asset Provenance (Wave 1 Street Punk Pilot)"
Cohesion: 0.50
Nodes (3): Official Sources & License Verification, Quaternius CC0 3D Asset Provenance (Wave 1 Street Punk Pilot), Verbatim License Text (`License.txt` / `License_Standard.txt`)

### Community 32 - "Quaternius CC0 3D Asset Provenance (Wave 1 Street Punk Pilot)"
Cohesion: 0.50
Nodes (3): Official Sources & License Verification, Quaternius CC0 3D Asset Provenance (Wave 1 Street Punk Pilot), Verbatim License Text (`License.txt` / `License_Standard.txt`)

## Knowledge Gaps
- **19 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `three` connect `three` to `AudioManager`, `VFXManager.ts`, `suite.js`, `suite.ts`, `package.json`, `CareerMode.ts`, `AnimationController.ts`, `Game.ts`?**
  _High betweenness centrality (0.453) - this node is a cross-community bridge._
- **Should `AudioManager` be split into smaller, more focused modules?**
  _Cohesion score 0.07457627118644068 - nodes in this community are weakly interconnected._
- **Why does `Fighter` connect `Fighter` to `AudioManager`, `Game`, `CareerMode`, `AnimationController`, `suite.ts`, `CareerMode.ts`, `Game.ts`, `three`?**
  _High betweenness centrality (0.109) - this node is a cross-community bridge._
- **Should `Game` be split into smaller, more focused modules?**
  _Cohesion score 0.08504504504504505 - nodes in this community are weakly interconnected._
- **Why does `AnimationController` connect `AnimationController` to `suite.js`, `UIManager`?**
  _High betweenness centrality (0.105) - this node is a cross-community bridge._
- **Should `suite.js` be split into smaller, more focused modules?**
  _Cohesion score 0.03278688524590164 - nodes in this community are weakly interconnected._
- **Should `Fighter` be split into smaller, more focused modules?**
  _Cohesion score 0.10285714285714286 - nodes in this community are weakly interconnected._