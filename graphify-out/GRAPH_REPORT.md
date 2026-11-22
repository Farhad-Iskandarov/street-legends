# Graph Report - street-legends  (2026-11-22)

## Corpus Check
- 35 files · ~95,174 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: .bin 4, .gltf 4, .glb 2)

## Summary
- 848 nodes · 1854 edges · 34 communities (18 shown, 16 thin omitted)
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
- CombatSystem.ts

## God Nodes (most connected - your core abstractions)
1. `Fighter` - 59 edges
2. `AnimationController` - 57 edges
3. `CareerMode` - 52 edges
4. `AnimationController` - 52 edges
5. `CareerMode` - 43 edges
6. `Game` - 42 edges
7. `UIManager` - 40 edges
8. `AudioManager` - 40 edges
9. `UIManager` - 30 edges
10. `Fighter` - 28 edges

## Surprising Connections (you probably didn't know these)
- `Game` --references--> `CareerMissionId`  [EXTRACTED]
  src/game/Game.ts → src/game/CareerMode.ts
- `UIManager` --references--> `CareerMissionId`  [EXTRACTED]
  src/ui/UIManager.ts → src/game/CareerMode.ts
- `CareerEnemy` --references--> `Punk3DController`  [EXTRACTED]
  src/game/CareerMode.ts → src/characters/Punk3DController.ts
- `CareerMode` --references--> `CharacterConfig`  [EXTRACTED]
  src/game/CareerMode.ts → src/characters/CharacterConfig.ts
- `CareerMode` --references--> `Fighter`  [EXTRACTED]
  src/game/CareerMode.ts → src/characters/Fighter.ts

## Import Cycles
- None detected.

## Communities (34 total, 16 thin omitted)

### Community 0 - "AudioManager"
Cohesion: 0.05
Nodes (8): AudioManager, CareerMode, CombatSystem, ActiveComboState, ComboDefinition, ComboManager, COMBOS, VFXManager

### Community 1 - "Game"
Cohesion: 0.10
Nodes (3): CameraController, Game, UIManager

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
Cohesion: 0.11
Nodes (16): AnimationState, AynurRigPose, BoneTransform, LocomotionContext, Pose, ZERO_RIG_POSE, Aynur2DRig, CachedPartTexture (+8 more)

### Community 17 - "Game.ts"
Cohesion: 0.21
Nodes (10): CAREER_MISSIONS, CareerHUDState, CareerMissionId, GameState, RoundPhase, AnimatedWindow, ARENA_LIST, ArenaId (+2 more)

### Community 20 - "three"
Cohesion: 0.15
Nodes (14): three, CHARACTER_LIST, CharacterAppearance, CharacterConfig, CHARACTERS_REGISTRY, OutfitConfig, SpecialAttackConfig, CharacterModelLoader (+6 more)

### Community 21 - "🚀 STEP 2: PERSONALIZED 3D CHARACTER INTEGRATION"
Cohesion: 0.18
Nodes (10): 1. Photo Reference Architecture, 2. Custom 3D Model Asset Paths, 3. Fighter Roster & Outfits, 4. Interactive 3D Character Selection Screen, 🎮 Keyboard Controls (Single Shared Keyboard), Player 1 (Blue Corner — Left Side of Keyboard), Player 2 (Red Corner — Right Side of Keyboard), Quick Start (Run Locally) (+2 more)

### Community 22 - "compilerOptions"
Cohesion: 0.18
Nodes (10): compilerOptions, module, moduleResolution, noEmit, outDir, rootDir, skipLibCheck, strict (+2 more)

### Community 24 - "InputManager"
Cohesion: 0.13
Nodes (5): InputManager, KeyHoldTracker, PlayerActions, ActivePointerBinding, TouchControls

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

### Community 33 - "CombatSystem.ts"
Cohesion: 0.29
Nodes (4): CollisionSystem, CombatEvent, Particle, Projectile

## Knowledge Gaps
- **16 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `three` connect `three` to `CombatSystem.ts`, `suite.js`, `suite.ts`, `package.json`, `CareerMode.ts`, `AnimationController.ts`, `Game.ts`?**
  _High betweenness centrality (0.452) - this node is a cross-community bridge._
- **Should `AudioManager` be split into smaller, more focused modules?**
  _Cohesion score 0.05119214586255259 - nodes in this community are weakly interconnected._
- **Why does `Fighter` connect `Fighter` to `AudioManager`, `Game`, `CombatSystem.ts`, `AnimationController`, `suite.ts`, `CareerMode.ts`, `Game.ts`, `three`?**
  _High betweenness centrality (0.110) - this node is a cross-community bridge._
- **Should `Game` be split into smaller, more focused modules?**
  _Cohesion score 0.10445468509984639 - nodes in this community are weakly interconnected._
- **Why does `AnimationController` connect `AnimationController` to `suite.js`, `UIManager`?**
  _High betweenness centrality (0.105) - this node is a cross-community bridge._
- **Should `suite.js` be split into smaller, more focused modules?**
  _Cohesion score 0.03278688524590164 - nodes in this community are weakly interconnected._
- **Should `Fighter` be split into smaller, more focused modules?**
  _Cohesion score 0.09294199860237597 - nodes in this community are weakly interconnected._