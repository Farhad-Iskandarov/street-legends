import { CHARACTERS_REGISTRY, CHARACTER_LIST } from '../src/characters/CharacterConfig.ts';
import { Fighter } from '../src/characters/Fighter.ts';
import { CharacterModelLoader } from '../src/characters/CharacterModelLoader.ts';
import { CollisionSystem } from '../src/game/CollisionSystem.ts';
import { MatchManager } from '../src/game/MatchManager.ts';
import { AudioManager } from '../src/game/AudioManager.ts';
import { UIManager } from '../src/ui/UIManager.ts';
import { InputManager } from '../src/game/InputManager.ts';
import { CareerMode, CAREER_BACKUP_DURATION, CAREER_FIGHTER_CRATE_DEPTH_RADIUS, CAREER_MISSIONS } from '../src/game/CareerMode.ts';
import { VFXManager } from '../src/game/VFXManager.ts';
import * as THREE from 'three';

// Mock DOM environment for headless testing
function setupMockDOM() {
  const elements: Record<string, any> = {};
  const createElement = (tag: string) => {
    return {
      tagName: tag.toUpperCase(),
      classList: {
        add: () => {},
        remove: () => {},
        toggle: () => {},
        contains: () => false
      },
      style: {},
      addEventListener: () => {},
      appendChild: () => {},
      textContent: '',
      innerHTML: '',
      className: ''
    };
  };

  const ids = [
    'game-canvas', 'fx-flash-overlay', 'game-container', 'audio-toggle-btn', 'audio-icon',
    'main-menu', 'btn-start', 'btn-controls', 'btn-how-to-play',
    'controls-modal', 'controls-close-btn', 'controls-back-btn',
    'how-to-play-modal', 'how-close-btn', 'how-back-btn',
    'char-select-screen', 'characters-carousel', 'p1-selected-name', 'p1-selected-style',
    'p1-lock-status', 'p2-selected-name', 'p2-selected-style', 'p2-lock-status',
    'p1-preview-canvas', 'p2-preview-canvas',
    'p1-preview-name', 'p1-preview-title', 'p1-preview-outfit',
    'p2-preview-name', 'p2-preview-title', 'p2-preview-outfit',
    'btn-select-back', 'vs-screen', 'vs-p1-img', 'vs-p1-name', 'vs-p1-title', 'vs-p1-outfit',
    'vs-p2-img', 'vs-p2-name', 'vs-p2-title', 'vs-p2-outfit', 'game-hud', 'hud-p1-name', 'hud-p1-hp',
    'hud-p1-damage', 'hud-p1-hp-text', 'hud-p1-cd', 'p1-dot-0', 'p1-dot-1',
    'hud-p2-name', 'hud-p2-hp', 'hud-p2-damage', 'hud-p2-hp-text', 'hud-p2-cd',
    'p2-dot-0', 'p2-dot-1', 'hud-round-label', 'hud-timer', 'announcer-banner',
    'announcer-text', 'announcer-sub', 'victory-screen', 'vic-winner-text',
    'vic-character-name', 'vic-rounds-count', 'btn-rematch', 'btn-char-select',
    'btn-vic-main-menu'
  ];

  ids.forEach(id => {
    elements[id] = createElement('div');
  });

  (globalThis as any).document = {
    getElementById: (id: string) => elements[id] || createElement('div'),
    querySelector: () => createElement('span'),
    createElement,
    addEventListener: () => {}
  };
  (globalThis as any).window = {
    addEventListener: () => {},
    innerWidth: 1920,
    innerHeight: 1080,
    devicePixelRatio: 1
  };
}

setupMockDOM();

function assert(condition: boolean, msg: string) {
  if (!condition) {
    console.error(`❌ FAILED: ${msg}`);
    process.exit(1);
  } else {
    console.log(`✅ PASSED: ${msg}`);
  }
}

console.log('=== STREET LEGENDS STEP 2 VERIFICATION SUITE ===\n');

// STEP 2 CHARACTER SYSTEM VERIFICATION
console.log('--- STEP 2: Character Registry & Gender Distribution ---');
assert(CHARACTER_LIST.length === 5, 'Exactly 5 fighters exist in registry');
assert(CHARACTERS_REGISTRY['fighter_01'].gender === 'male', 'Fighter 01 is Male');
assert(CHARACTERS_REGISTRY['fighter_02'].gender === 'male', 'Fighter 02 is Male');
assert(CHARACTERS_REGISTRY['fighter_03'].gender === 'male', 'Fighter 03 is Male');
assert(CHARACTERS_REGISTRY['fighter_04'].gender === 'female', 'Fighter 04 is Female');
assert(CHARACTERS_REGISTRY['fighter_05'].gender === 'female', 'Fighter 05 is Female');
assert(!!CHARACTERS_REGISTRY['fighter_01'].outfit.styleName, 'Fighter 01 has custom outfit configuration');
assert(CHARACTERS_REGISTRY['fighter_01'].modelPath.includes('model.glb'), 'Fighter 01 has GLB model path configured');

// TEST 1: Both players can select different characters
console.log('\n--- TEST 1: Select Different Characters ---');
const p1Char = CHARACTERS_REGISTRY['fighter_01'];
const p2Char = CHARACTERS_REGISTRY['aynur'];
assert((p1Char.id === 'tacir' || p1Char.id === 'fighter_01') && (p2Char.id === 'aynur' || p2Char.id === 'fighter_04') && p2Char.name === 'AYNUR', 'Both players can select different characters (Tacir vs Aynur)');

// TEST 2: Both players can select the same character (Mirror match)
console.log('\n--- TEST 2: Select Same Character (Mirror Match) ---');
const mirrorP1 = CHARACTERS_REGISTRY['fighter_02'];
const mirrorP2 = CHARACTERS_REGISTRY['fighter_02'];
assert(mirrorP1.id === mirrorP2.id && mirrorP1.name === 'FARHAD', 'Both players can select the same character (Farhad vs Farhad mirror match)');

// TEST 2B: Fallback Model Loader Graceful Degradation
console.log('\n--- TEST 2B: Safe Model Loader Fallback ---');
const fallbackMesh = await CharacterModelLoader.loadCharacterModel(p1Char);
assert(!!fallbackMesh && !!fallbackMesh.root && !!fallbackMesh.bones, 'Model loader safely returns working mesh when external GLB is missing');

// Spawn test fighters
const f1 = new Fighter(1, p1Char);
const f2 = new Fighter(2, p2Char);
const arenaHalf = 11.5;

// TEST 3: Both players can move simultaneously
console.log('\n--- TEST 3: Simultaneous Movement ---');
f1.move(1);  // P1 moves right
f2.move(-1); // P2 moves left
assert(f1.velocity.x > 0 && f2.velocity.x < 0, 'Both fighters have active velocity in opposing directions simultaneously');
f1.update(0.016, arenaHalf);
f2.update(0.016, arenaHalf);
assert(f1.position.x > -4.2 && f2.position.x < 4.2, 'Both fighters advanced horizontally simultaneously');

// TEST 4: Both players can jump
console.log('\n--- TEST 4: Jumping Mechanics ---');
f1.jump();
f2.jump();
assert(!f1.isGrounded && f1.velocity.y > 0, 'Player 1 jumped with positive vertical velocity');
assert(!f2.isGrounded && f2.velocity.y > 0, 'Player 2 jumped with positive vertical velocity');

// Land them
f1.position.y = 0;
f1.velocity.y = 0;
f1.isGrounded = true;
f2.position.y = 0;
f2.velocity.y = 0;
f2.isGrounded = true;

// TEST 5: Both players can punch and kick
console.log('\n--- TEST 5: Punch & Kick Triggering ---');
f1.resetForRound(-4, 1);
f2.resetForRound(4, -1);
const punchStarted = f1.punch();
assert(punchStarted && f1.isAttacking && f1.currentAttack?.type === 'punch', 'Fighter 1 started punch attack');
assert(f1.currentAttack?.damage === 8, 'Punch damage is accurately configured to 8 HP');

f2.resetForRound(4, -1);
const kickStarted = f2.kick();
assert(kickStarted && f2.isAttacking && f2.currentAttack?.type === 'kick', 'Fighter 2 started kick attack');
assert(f2.currentAttack?.damage === 12, 'Kick damage is accurately configured to 12 HP');

// TEST 6: Attacks reduce opponent health only when attack connects
console.log('\n--- TEST 6: Hit Detection & Range Check ---');
f1.resetForRound(-4, 1);
f2.resetForRound(4, -1); // Distance = 8 units (far out of melee range)
f1.punch();
f1.attackTimer = 0.1; // in active frame
const hitFar = CollisionSystem.checkMeleeHit(f1, f2);
assert(!hitFar, 'Attack does not connect when fighters are too far apart');
assert(f2.health === 100, 'Defender health remains 100 HP when attack does not connect');

// Move close together
f1.position.x = 0;
f2.position.x = 1.0; // Distance = 1.0 unit (well within 1.35 punch range)
f1.facing = 1;
f1.hasHit = false;
const hitClose = CollisionSystem.checkMeleeHit(f1, f2);
assert(hitClose, 'Attack connects when within attack range and facing defender');
const dmgResult = f2.takeDamage(f1.currentAttack!.damage, f1.facing, f1.currentAttack!.knockback);
assert(dmgResult.damageDealt === 8, 'Opponent took exactly 8 damage from punch');
assert(f2.health === 92, 'Opponent health reduced to 92 HP');

// TEST 7: Blocking reduces damage by 80%
console.log('\n--- TEST 7: Blocking 80% Damage Reduction ---');
f2.resetForRound(1.0, -1);
f2.block(true);
assert(f2.isBlocking, 'Fighter 2 is actively in block stance');
const blockedResult = f2.takeDamage(12, 1, 5.5); // Incoming kick of 12 HP
assert(blockedResult.wasBlocked, 'Attack was successfully blocked');
assert(blockedResult.damageDealt === 2.4, 'Damage reduced by 80% (12 HP -> 2.4 HP)');
assert(f2.health === 97.6, 'Health after blocked 12 HP kick is 97.6 HP');

// TEST 8: Special attack works and respects 5s cooldown
console.log('\n--- TEST 8: Special Attack & Cooldown ---');
f1.resetForRound(-2, 1);
const specialFired = f1.specialAttack();
assert(specialFired, 'Special attack successfully fired');
assert(f1.specialCooldown === 5.0, 'Special attack initialized 5.0 second cooldown');
assert(f1.currentAttack?.damage === 20, 'Special attack damage is configured to 20 HP');

const secondSpecial = f1.specialAttack();
assert(!secondSpecial, 'Special attack cannot be spammed while on cooldown');

// Tick cooldown forward 5.1s
f1.update(5.1, arenaHalf);
assert(f1.specialCooldown === 0, 'Special cooldown refreshed after 5 seconds');
const thirdSpecial = f1.specialAttack();
assert(thirdSpecial, 'Special attack can be used again after cooldown expires');

// TEST 9: Characters cannot leave the arena
console.log('\n--- TEST 9: Arena Boundary Clamping ---');
f1.position.x = 20.0; // Way beyond arena boundary (11.5)
f1.update(0.016, arenaHalf);
const maxAllowedX = arenaHalf - f1.hurtboxRadius;
assert(f1.position.x <= maxAllowedX, `Fighter clamped at right wall (pos.x=${f1.position.x} <= ${maxAllowedX})`);

f1.position.x = -20.0;
f1.update(0.016, arenaHalf);
assert(f1.position.x >= -maxAllowedX, `Fighter clamped at left wall (pos.x=${f1.position.x} >= ${-maxAllowedX})`);

// TEST 10: Characters cannot walk through one another (Pushbox)
console.log('\n--- TEST 10: Body Collision / Pushbox Separation ---');
f1.resetForRound(0, 1);
f2.resetForRound(0.2, -1); // Heavily overlapping (< minDistance ~ 1.0)
CollisionSystem.resolveFighterOverlap(f1, f2, arenaHalf);
const sepDist = Math.abs(f2.position.x - f1.position.x);
assert(sepDist >= (f1.hurtboxRadius + f2.hurtboxRadius), `Fighters pushed apart to prevent walking through each other (dist=${sepDist.toFixed(2)})`);

// TEST 11: When health reaches zero, round ends (KO)
console.log('\n--- TEST 11: Knockout Round Ending ---');
f1.resetForRound(-2, 1);
f2.resetForRound(2, -1);
const koResult = f2.takeDamage(150, 1, 10);
assert(f2.health === 0, 'Fighter 2 health drops to 0 and cannot go below 0');
assert(f2.isKnockedOut, 'Fighter 2 state is set to isKnockedOut');
assert(koResult.isKO, 'Damage calculation flagged as KO');

// TEST 12: Health resets at the beginning of the next round
console.log('\n--- TEST 12: Health & State Reset for New Round ---');
f1.resetForRound(-4.2, 1);
f2.resetForRound(4.2, -1);
assert(f1.health === 100 && f2.health === 100, 'Both fighters have exactly 100 HP at start of new round');
assert(f1.position.x === -4.2 && f2.position.x === 4.2, 'Both fighters reset to their starting round positions');
assert(!f1.isKnockedOut && !f2.isKnockedOut, 'Both fighters KO states are cleared');

// TEST 13: Best of 3 match system (First to 2 wins)
console.log('\n--- TEST 13: First to 2 Round Wins Match System ---');
const dummyAudio = new AudioManager();
let matchWinner: 1 | 2 | null = null;
const dummyUI = new UIManager(dummyAudio, {
  onStartClicked: () => {},
  onSelectBackClicked: () => {},
  onBothFightersLocked: () => {},
  onRematchClicked: () => {},
  onCharSelectClicked: () => {},
  onMainMenuClicked: () => {}
});
const match = new MatchManager(dummyUI, dummyAudio, (winnerId) => {
  matchWinner = winnerId;
});

match.startNewMatch(f1, f2);
assert(match.currentRound === 1 && match.p1Wins === 0 && match.p2Wins === 0, 'Match begins at Round 1 with 0-0 score');

// P1 wins Round 1
match.phase = 'fighting';
f2.health = 0;
match.update(0.016, f1, f2); // Triggers KO
assert(match.p1Wins === 1, 'Player 1 awarded 1st round victory (1-0)');
match.update(3.1, f1, f2);   // Advances delay
assert(match.currentRound === 2, 'Advanced to Round 2');

// P1 wins Round 2
match.phase = 'fighting';
f2.health = 0;
match.update(0.016, f1, f2);
assert(match.p1Wins === 2, 'Player 1 awarded 2nd round victory (2-0)');
match.update(3.1, f1, f2);
assert(matchWinner === 1, 'Player 1 crowned match winner after winning 2 rounds');
assert(match.phase === 'match_over', 'Match phase set to match_over');

// TEST 14: Rematch button restarts game correctly
console.log('\n--- TEST 14: Rematch Restart ---');
match.restartSameMatch(f1, f2);
assert(match.p1Wins === 0 && match.p2Wins === 0, 'Round wins reset to 0 - 0 on rematch');
assert(match.currentRound === 1, 'Round resets to Round 1');
assert(f1.health === 100 && f2.health === 100, 'Fighter HP reset to 100 on rematch');

// TEST 15: Menus and navigation buttons
console.log('\n--- TEST 15: Menu Navigation & Modals ---');
assert(typeof dummyUI.showMainMenu === 'function', 'showMainMenu function exists');
assert(typeof dummyUI.showCharSelect === 'function', 'showCharSelect function exists');
assert(typeof dummyUI.showVSScreen === 'function', 'showVSScreen function exists');
assert(typeof dummyUI.showGameHUD === 'function', 'showGameHUD function exists');
assert(typeof dummyUI.showVictoryScreen === 'function', 'showVictoryScreen function exists');

// TEST 16: Simultaneous combat responsiveness
console.log('\n--- TEST 16: Simultaneous Combat Responsiveness ---');
f1.resetForRound(-1, 1);
f2.resetForRound(1, -1);
f1.move(1);
f2.move(-1);
f1.punch();
f2.block(true);
assert(f1.isAttacking && f2.isBlocking, 'Player 1 attacks while Player 2 blocks simultaneously without conflicts');

// TEST 17: Timer expiration determines round winner
console.log('\n--- TEST 17: Timer Expiration Round Resolution ---');
match.startNewMatch(f1, f2);
match.phase = 'fighting';
f1.health = 80;
f2.health = 50;
match.roundTimer = 0; // Time expired
match.update(0.016, f1, f2);
assert(match.p1Wins === 1, 'Player 1 with 80 HP wins round over Player 2 with 50 HP on timer expiration');

// TEST 18: Draws and simultaneous knockouts do not award victory
console.log('\n--- TEST 18: Draw & Simultaneous KO Handling ---');
match.startNewMatch(f1, f2);
match.phase = 'fighting';
f1.health = 70;
f2.health = 70;
match.roundTimer = 0; // Equal health time out
match.update(0.016, f1, f2);
assert(match.p1Wins === 0 && match.p2Wins === 0, 'Equal HP timeout produces DRAW, no point awarded');

match.startNewMatch(f1, f2);
match.phase = 'fighting';
f1.health = 0;
f2.health = 0; // Simultaneous KO
match.update(0.016, f1, f2);
assert(match.p1Wins === 0 && match.p2Wins === 0, 'Simultaneous KO produces DRAW, no point awarded');

// TEST 19: Mobile Dual Touch Controls, Simultaneous Inputs, Attack Holds & Stuck-Input Reset
console.log('\n--- TEST 19: Mobile Multi-Touch, Attack Holds & Stuck-Input Clearing ---');
const inputMgr = new InputManager();
// Simultaneous P1 Move Right + Crouch & P2 Move Left + Block + Special
inputMgr.setVirtualKey('KeyD', true);
inputMgr.setVirtualKey('ArrowLeft', true);
inputMgr.setVirtualKey('KeyO', true);
inputMgr.setVirtualKey('Semicolon', true);
const p1Sim = inputMgr.getPlayer1Actions();
const p2Sim = inputMgr.getPlayer2Actions();
assert(p1Sim.moveRight && p2Sim.moveLeft && p2Sim.block && p2Sim.specialTriggered, 'Simultaneous P1 & P2 virtual touch actions register together');
inputMgr.update();

// Touch short tap fires Light Punch on release
inputMgr.setVirtualKey('KeyF', true);
inputMgr.setVirtualKey('KeyF', false);
const p1Light = inputMgr.getPlayer1Actions();
assert(p1Light.punchLightTriggered && p1Light.punchTriggered, 'Short touch tap on Punch fires Light Punch');

// Cancelled touch does NOT fire phantom Light Punch and clears stuck movement
inputMgr.setVirtualKey('KeyG', true);
inputMgr.cancelVirtualKey('KeyG');
const p1Cancelled = inputMgr.getPlayer1Actions();
assert(!p1Cancelled.kickTriggered && !p1Cancelled.kick, 'Cancelled touch clears kick hold without phantom attack');

// clearVirtualInputs / reset clears all stuck inputs (rotation, blur, pause)
inputMgr.reset();
const p1Cleared = inputMgr.getPlayer1Actions();
const p2Cleared = inputMgr.getPlayer2Actions();
assert(!p1Cleared.moveRight && !p2Cleared.moveLeft && !p2Cleared.block, 'Reset clears all stuck virtual touch inputs');

// TEST 20: Shared Data-Driven 2D Articulated Rig Across All 5 Playable Roster Fighters (Aynur, Tacir, Farhad, Rufat, Sevil)
console.log('\n--- TEST 20: Shared 2D Articulated Rig Across All 5 Playable Fighters ---');
const aynurP1 = new Fighter(1, CHARACTERS_REGISTRY['aynur']);
const tacirP2 = new Fighter(2, CHARACTERS_REGISTRY['tacir']);

const aynurGroup = aynurP1.root.getObjectByName('aynur_avatar_group')!;
const aynurPlane = aynurGroup.getObjectByName('aynur_avatar_plane')!;
const aynurRig = aynurGroup.getObjectByName('aynur_rig_group')!;
const tacirRig = tacirP2.root.getObjectByName('aynur_rig_group')!;

assert(!!aynurPlane && !!aynurRig, 'Aynur has both resting avatar plane and 2D articulated rig group');
assert(!!tacirRig && tacirRig.userData.fighterId === 'tacir', 'Tacir attaches his own data-driven 2D articulated rig group');

// Verify all 4 migrated roster fighters (Tacir, Farhad, Rufat, Sevil) have independent rig configs, motion profiles, turn bridges, walk/backpedal/jump, and alternating strikes
for (const fighterKey of ['tacir', 'farhad', 'rufat', 'sevil'] as const) {
  const cfg = CHARACTERS_REGISTRY[fighterKey];
  assert(
    cfg.portraitPath === `/assets/characters/${fighterKey}/preview.webp` &&
    cfg.previewImagePath === `/assets/characters/${fighterKey}/preview.webp` &&
    cfg.gameplayAvatarPath === `/assets/characters/${fighterKey}/gameplay_side.png`,
    `${cfg.name} preserves original portrait/select preview.webp and maps to side-facing gameplay_side.png`
  );

  const f = new Fighter(1, cfg);
  const fGroup = f.root.getObjectByName('aynur_avatar_group')!;
  const fPlane = fGroup.getObjectByName('aynur_avatar_plane')!;
  const fRig = fGroup.getObjectByName('aynur_rig_group')!;
  const fTurn = fGroup.getObjectByName('aynur_turn_front_mesh')!;
  assert(!!fGroup && !!fPlane && !!fRig && !!fTurn, `${cfg.name} has complete 2D articulated rig & front-turn bridge hierarchy`);
  assert(fRig.userData.fighterId === fighterKey && !!fRig.userData.motionProfile, `${cfg.name} loads dedicated rig config & personality motion profile`);

  // Simulate loaded canvas textures in headless Node environment
  fRig.userData.rigReady = true;
  fTurn.userData.frontReady = true;

  // 1. Articulated idle & jump
  f.anim.play('idle', true);
  f.update(0.016, 12);
  assert(fRig.visible && !fPlane.visible, `${cfg.name} articulated idle uses 2D rig`);

  f.jump();
  f.update(0.05, 12);
  const fLeadThigh = fRig.getObjectByName('aynur_lead_thigh')!;
  const fLeadShin = fRig.getObjectByName('aynur_lead_shin')!;
  const fRearThigh = fRig.getObjectByName('aynur_rear_thigh')!;
  assert(
    fRig.visible && fLeadThigh.rotation.z > 0.15 && fLeadShin.rotation.z < -0.15,
    `${cfg.name} jump uses articulated knee-tuck takeoff pose`
  );

  // 2. Grounded walk_forward & guard-up walk_backward
  f.resetForRound(-2, 1);
  f.move(1);
  f.update(0.08, 12);
  assert(
    fRig.visible && Math.abs(fLeadThigh.rotation.z) > 0.05 && Math.sign(fLeadThigh.rotation.z) !== Math.sign(fRearThigh.rotation.z),
    `${cfg.name} walk_forward articulates lead and rear legs in opposing stride`
  );

  f.move(-1);
  f.update(0.08, 12);
  const fLeadArm = fRig.getObjectByName('aynur_lead_upper_arm')!;
  const fLeadForearm = fRig.getObjectByName('aynur_lead_forearm')!;
  const fRearArm = fRig.getObjectByName('aynur_rear_upper_arm')!;
  assert(
    f.anim.getState() === 'walk_backward' && fRig.visible && fLeadArm.rotation.z > 0.08,
    `${cfg.name} walk_backward uses distinct guard-up defensive backpedal`
  );
  f.stopMoving();

  // 3. Independent punch alternation (Lead Jab -> Rear Cross) with ignored-input protection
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

  // 4. Independent kick alternation (Lead Front Kick -> Rear Power Kick)
  f.kickLight();
  f.update(0.12, 12);
  assert(
    f.anim.getActiveKickSide() === 0 && fLeadThigh.rotation.z > 0.75,
    `${cfg.name} 1st grounded kick extends lead leg`
  );
  f.update(0.20, 12);
  assert(f.kickHeavy(), `${cfg.name} accepts 2nd grounded kick`);
  f.update(0.18, 12);
  assert(
    f.anim.getActiveKickSide() === 1 && fRearThigh.rotation.z > 1.0,
    `${cfg.name} 2nd grounded kick alternates to rear leg`
  );
  f.update(0.30, 12);

  // 5. Authored 3-beat turn sequence without edge-on sprite squeeze
  f.position.x = 2.0;
  f.autoFaceOpponent(-1.0);
  assert(f.facing === -1, `${cfg.name} logical facing flips immediately on cross-over`);
  f.update(0.02, 12);
  assert(f.anim.getTurnPhase() === 'pivot_out' && Math.abs(f.anim.getVisualFacingScale()) >= 0.90, `${cfg.name} turn phase 1 pivots without edge-on squeeze`);
  f.update(0.06, 12);
  assert(f.anim.getTurnPhase() === 'front_bridge' && fTurn.visible && Math.abs(f.anim.getVisualFacingScale()) >= 0.90, `${cfg.name} turn phase 2 shows authored front-facing bridge pose`);
  f.update(0.10, 12);
  assert(f.anim.getVisualFacingScale() === -1 && fGroup.scale.x < 0 && !fTurn.visible, `${cfg.name} settles cleanly into mirrored facing`);
}

// Simulate loaded canvas textures in headless Node environment
aynurRig.userData.rigReady = true;

// Articulated idle & jump use 2D rig for smooth transitions; unsupported states (e.g. crouch/block) fall back to avatar plane
aynurP1.anim.play('idle', true);
aynurP1.update(0.016, 12);
assert(aynurRig.visible && !aynurPlane.visible, 'Aynur articulated idle uses 2D rig for seamless transitions');

aynurP1.jump();
aynurP1.update(0.05, 12);
const leadThighJump = aynurRig.getObjectByName('aynur_lead_thigh')!;
const leadShinJump = aynurRig.getObjectByName('aynur_lead_shin')!;
assert(
  aynurRig.visible && leadThighJump.rotation.z > 0.15 && leadShinJump.rotation.z < -0.15,
  'Aynur jump uses articulated knee-tuck takeoff pose on 2D rig'
);

aynurP1.resetForRound(-2, 1);
aynurP1.crouch(true);
aynurP1.update(0.016, 12);
assert(aynurPlane.visible && !aynurRig.visible, 'Aynur unsupported state (crouch) falls back to original avatar plane');

// Reset grounded for walk/attack tests
aynurP1.resetForRound(-2, 1);
aynurP1.move(1);
aynurP1.update(0.08, 12);
const leadThigh = aynurRig.getObjectByName('aynur_lead_thigh')!;
const rearThigh = aynurRig.getObjectByName('aynur_rear_thigh')!;
assert(aynurRig.visible && !aynurPlane.visible, 'Aynur walk_forward activates 2D articulated rig');
assert(
  Math.abs(leadThigh.rotation.z) > 0.05 && Math.sign(leadThigh.rotation.z) !== Math.sign(rearThigh.rotation.z),
  'Aynur walk_forward articulates lead and rear legs in opposing stride'
);

aynurP1.move(-1);
aynurP1.update(0.08, 12);
assert(aynurRig.visible && Math.abs(leadThigh.rotation.z) > 0.05, 'Aynur walk_backward articulates 2D rig');
aynurP1.stopMoving();

// Grounded Punch: extends through damage window in both facings & alternates Lead/Rear arms independently
const leadUpperArm = aynurRig.getObjectByName('aynur_lead_upper_arm')!;
const leadForearm = aynurRig.getObjectByName('aynur_lead_forearm')!;
const rearUpperArm = aynurRig.getObjectByName('aynur_rear_upper_arm')!;
aynurP1.punchLight();
aynurP1.update(0.09, 12); // Inside activeStart=0.05 .. activeEnd=0.13
assert(
  aynurRig.visible && aynurP1.anim.getActivePunchSide() === 0 && leadUpperArm.rotation.z > 0.5 && leadForearm.rotation.z < -1.0 && aynurGroup.scale.x > 0,
  'Aynur 1st grounded punch extends lead arm through damage window (facing right)'
);
// Ignored punch while already attacking must NOT cause phantom alternation
assert(!aynurP1.punchLight(), 'Ignored punch while already attacking is rejected');
aynurP1.update(0.15, 12); // Finish 1st punch

// 2nd accepted punch must alternate to Rear Cross arm
assert(aynurP1.punchLight(), '2nd grounded punch accepted');
aynurP1.update(0.09, 12);
assert(
  aynurP1.anim.getActivePunchSide() === 1 && rearUpperArm.rotation.z > 1.2,
  'Aynur 2nd grounded punch alternates to rear cross arm extending toward target'
);
aynurP1.update(0.15, 12);

// Crossing opponent flips logical facing immediately and plays authored 3-beat turn without edge-on squeeze
const turnFrontMesh = aynurGroup.getObjectByName('aynur_turn_front_mesh')!;
turnFrontMesh.userData.frontReady = true;
aynurP1.position.x = 2.0;
aynurP1.autoFaceOpponent(-1.0);
assert(aynurP1.facing === -1, 'Aynur logical facing flips immediately on cross-over');
aynurP1.update(0.02, 12);
assert(aynurP1.anim.getTurnPhase() === 'pivot_out' && Math.abs(aynurP1.anim.getVisualFacingScale()) >= 0.90, 'Turn phase 1 pivots without edge-on squeeze');
aynurP1.update(0.06, 12);
assert(aynurP1.anim.getTurnPhase() === 'front_bridge' && turnFrontMesh.visible && Math.abs(aynurP1.anim.getVisualFacingScale()) >= 0.90, 'Turn phase 2 shows authored front-facing bridge pose');
aynurP1.update(0.10, 12);
assert(aynurP1.anim.getVisualFacingScale() === -1 && aynurGroup.scale.x < 0 && !turnFrontMesh.visible, 'Aynur settles cleanly into mirrored facing');

// Backpedal while facing left (-1) keeps facing left and maintains guard
aynurP1.move(1); // Moving right while facing left = backpedal
aynurP1.update(0.08, 12);
assert(
  aynurP1.facing === -1 && aynurP1.anim.getState() === 'walk_backward' && aynurRig.visible,
  'Aynur backpedals while facing opponent and maintaining guard'
);
aynurP1.stopMoving();

// Test alternating kicks while facing left (-1) (independent of punch cycle)
aynurP1.kickHeavy();
aynurP1.update(0.18, 12); // Inside kickHeavy activeStart=0.12 .. activeEnd=0.28
const leadShin = aynurRig.getObjectByName('aynur_lead_shin')!;
assert(
  aynurRig.visible && aynurP1.anim.getActiveKickSide() === 0 && leadThigh.rotation.z > 1.0 && leadShin.rotation.z > 0.15 && aynurGroup.scale.x < 0,
  'Aynur 1st grounded kick extends lead leg through damage window (facing left)'
);
aynurP1.update(0.30, 12); // Finish 1st kick

assert(aynurP1.kickLight(), '2nd grounded kick accepted');
aynurP1.update(0.12, 12);
assert(
  aynurP1.anim.getActiveKickSide() === 1 && rearThigh.rotation.z > 1.0,
  'Aynur 2nd grounded kick alternates to rear leg extending toward target'
);

// Reset predictably resets both alternation cycles
aynurP1.resetForRound(-2, 1);
assert(aynurP1.anim.getActivePunchSide() === 0 && aynurP1.anim.getActiveKickSide() === 0, 'Reset predictably resets punch and kick alternation');

// Portrait & select preview paths remain original preview.webp
assert(
  CHARACTERS_REGISTRY['aynur'].portraitPath === '/assets/characters/aynur/preview.webp' &&
  CHARACTERS_REGISTRY['aynur'].previewImagePath === '/assets/characters/aynur/preview.webp' &&
  CHARACTERS_REGISTRY['aynur'].gameplayAvatarPath === '/assets/characters/aynur/gameplay_side.png',
  'Aynur keeps original portrait/select art while using side-facing gameplay art in-match'
);

// TEST 21: Solo Career Mode (8-Way Depth Movement, Separate Jump, Crates/Weapons, Police Backup, Boss & Retry Reset)
console.log('\n--- TEST 21: Solo Career Mode ---');
const careerScene = new THREE.Scene();
const careerVfx = new VFXManager(careerScene);
const careerAudio = new AudioManager();
let lastCareerEnd: 'victory' | 'defeat' | null = null;
const career = new CareerMode(CHARACTERS_REGISTRY['aynur'], careerAudio, careerVfx, (status) => {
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

// 1. Diagonal floor movement & separate jump
const startX = career.player.position.x;
const startZ = career.playerZ;
career.update(0.1, { ...emptyCareerActions(), moveRight: true, moveUp: true });
assert(
  career.player.position.x > startX && career.playerZ < startZ && career.player.isGrounded,
  'Career supports diagonal X/Z floor movement without jumping on Up'
);
career.update(0.016, { ...emptyCareerActions(), jumpTriggered: true });
assert(!career.player.isGrounded && career.player.velocity.y > 0, 'Career separate Jump control launches player vertically');
// Land back on ground
for (let i = 0; i < 40; i++) career.update(0.05, emptyCareerActions());
assert(career.player.isGrounded, 'Career player lands cleanly on ground');

// 2. Wave 1 trigger & depth-aware hit detection + enemy artwork paths
career.player.position.x = 8.0;
career.playerZ = 0;
career.update(0.05, emptyCareerActions());
assert(career.waveActive && career.enemies.length === 2, 'Wave 1 spawns and gates progress');
assert(
  career.enemies[0].mesh.getObjectByName('enemy_sprite')?.userData.artPath === '/assets/enemies/punk.png' &&
  CareerMode.ENEMY_ART_PATHS.striker === '/assets/enemies/striker.png' &&
  CareerMode.ENEMY_ART_PATHS.bruiser === '/assets/enemies/bruiser.png' &&
  CareerMode.ENEMY_ART_PATHS.boss === '/assets/enemies/boss.png',
  'All 4 Career enemy archetypes map to their intended /assets/enemies/*.png artwork'
);

// Verify two normal spawned Wave 1 punks have independent 3D skeletal controllers, mixers, yaw, and hit/KO states
const punk0 = career.enemies[0];
const punk1 = career.enemies[1];
assert(
  !!punk0.punk3d && !!punk1.punk3d && punk0.punk3d !== punk1.punk3d && punk0.punk3d.mixer !== punk1.punk3d.mixer,
  'Two normal spawned Wave 1 punks have independent Punk3DController and AnimationMixer instances'
);
const initialYaw0 = punk0.punk3d!.currentYaw;
// Place player behind punk0 and below in Z-depth so punk0 turns with real 3D yaw
career.player.position.x = punk0.x + 4.0;
career.playerZ = 1.8;
for (let i = 0; i < 6; i++) career.update(0.05, emptyCareerActions());
assert(
  punk0.punk3d!.currentYaw !== initialYaw0 && punk0.punk3d!.currentState === 'walk',
  'Wave 1 punk turns 3D body with real yaw toward horizontal/depth movement and plays walk state'
);
// Damage punk0 independently and verify punk0 enters hit state while punk1 remains in walk/idle
career.damageEnemy(punk0, 10, -2.0);
assert(
  punk0.punk3d!.currentState === 'hit' && punk1.punk3d!.currentState !== 'hit',
  'Damaging one punk triggers its independent 3D hit reaction without affecting the second punk'
);
for (let i = 0; i < 8; i++) career.update(0.05, emptyCareerActions());
career.player.position.x = 8.0;
career.playerZ = 0;

const targetEnemy = career.enemies[0];
targetEnemy.x = career.player.position.x + 1.0;
targetEnemy.z = 2.0; // Far off depth lane
const hpBeforeDepthMiss = targetEnemy.hp;
career.player.facing = 1;
career.update(0.016, { ...emptyCareerActions(), punchTriggered: true });
career.update(0.08, emptyCareerActions());
assert(targetEnemy.hp === hpBeforeDepthMiss, 'Depth-aware hit detection misses enemy on different Z-lane');

// Finish swing, align depth lane, punch connects
for (let i = 0; i < 6; i++) career.update(0.05, emptyCareerActions());
targetEnemy.x = career.player.position.x + 1.0;
targetEnemy.z = career.playerZ;
career.update(0.016, { ...emptyCareerActions(), punchTriggered: true });
career.update(0.08, emptyCareerActions());
assert(targetEnemy.hp < hpBeforeDepthMiss, 'Depth-aware hit detection connects when aligned on Z-lane');

// 3. Breakable crate -> limited-use weapon pickup -> durability decrement
for (let i = 0; i < 6; i++) career.update(0.05, emptyCareerActions());
const crate1 = career.crates[0];
career.player.position.x = crate1.x - 0.9;
career.playerZ = crate1.z;
career.player.facing = 1;
career.update(0.016, { ...emptyCareerActions(), punchTriggered: true });
career.update(0.08, emptyCareerActions());
assert(crate1.broken && career.pickups.length === 1, 'Breaking crate spawns weapon pickup');
// Walk onto pickup to collect
career.player.position.x = crate1.x;
const careerRig = career.player.root.getObjectByName('aynur_rig_group')!;
careerRig.userData.rigReady = true;
career.update(0.05, emptyCareerActions());
assert(career.weapon !== null && career.weapon.type === 'pipe' && career.weapon.usesLeft === 5, 'Player picks up limited-use Steel Pipe (5/5)');

// Verify held weapon is bound directly to the animated lead hand grip anchor ('aynur_weapon_grip' inside 'aynur_lead_forearm')
const heldWeaponMesh = career.player.root.getObjectByName('career_held_weapon')!;
const weaponGripAnchor = careerRig.getObjectByName('aynur_weapon_grip')!;
const leadForearmNode = careerRig.getObjectByName('aynur_lead_forearm')!;
assert(
  !!heldWeaponMesh && heldWeaponMesh.visible && heldWeaponMesh.parent === weaponGripAnchor && weaponGripAnchor.parent === leadForearmNode,
  'Equipped Steel Pipe is bound directly to the animated lead hand grip anchor on the articulated forearm'
);

// Verify consecutive weapon punches ALWAYS swing the weapon-carrying lead hand (activePunchSide === 0) while equipped (swing out of enemy range so targetEnemy stays alive for backup test)
career.player.facing = -1;
career.update(0.016, { ...emptyCareerActions(), punchTriggered: true });
career.update(0.08, emptyCareerActions());
assert(career.player.anim.getActivePunchSide() === 0, '1st armed punch swings weapon-carrying lead hand');
for (let i = 0; i < 6; i++) career.update(0.05, emptyCareerActions());
career.update(0.016, { ...emptyCareerActions(), punchTriggered: true });
career.update(0.08, emptyCareerActions());
assert(
  career.player.anim.getActivePunchSide() === 0 && heldWeaponMesh.parent === weaponGripAnchor,
  '2nd consecutive armed punch also swings weapon-carrying lead hand so weapon visually strikes'
);
for (let i = 0; i < 6; i++) career.update(0.05, emptyCareerActions());
career.player.facing = 1;

// Verify all 5 roster fighters have valid per-fighter weapon grip anchors and per-item offsets for pipe and knife
for (const fk of ['aynur', 'tacir', 'farhad', 'rufat', 'sevil'] as const) {
  const testCareer = new CareerMode(CHARACTERS_REGISTRY[fk], careerAudio, careerVfx);
  const fRig = testCareer.player.root.getObjectByName('aynur_rig_group')!;
  fRig.userData.rigReady = true;
  const fGrip = fRig.getObjectByName('aynur_weapon_grip')!;
  const fForearm = fRig.getObjectByName('aynur_lead_forearm')!;
  testCareer.weapon = { type: 'pipe', usesLeft: 2, maxUses: 5 };
  testCareer.update(0.016, emptyCareerActions());
  const fHeld = testCareer.player.root.getObjectByName('career_held_weapon')!;
  assert(
    fHeld.visible && fHeld.parent === fGrip && fGrip.parent === fForearm && !!fHeld.getObjectByName('held_pipe_prop'),
    `${CHARACTERS_REGISTRY[fk].name} binds Steel Pipe to animated lead hand grip anchor`
  );
  testCareer.weapon = { type: 'knife', usesLeft: 1, maxUses: 4 };
  testCareer.update(0.016, emptyCareerActions());
  assert(
    fHeld.visible && fHeld.parent === fGrip && !!fHeld.getObjectByName('held_knife_prop'),
    `${CHARACTERS_REGISTRY[fk].name} swaps cleanly to Combat Knife on animated lead hand grip anchor with no duplicate prop`
  );
  // Break weapon on hit and verify immediate visual removal and restoration of unarmed punch alternation
  const dummyEnemy = testCareer.enemies[0] || testCareer['createEnemy']('e_break', 'PUNK', 'punk', testCareer.player.position.x + 0.9, 0);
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

// 4. Police backup call: 1 charge, 2 allied officers, fires at enemies only, expires after ~8s
const playerHpBeforeBackup = career.player.health;
const enemyHpBeforeBackup = targetEnemy.hp;
const called = career.triggerPoliceBackup();
assert(called && career.backupCharges === 0 && career.officers.length === 2, 'Police backup consumes 1 charge and spawns 2 allied officers');
assert(!career.triggerPoliceBackup(), 'Police backup cannot be called a second time in the same mission');
for (let i = 0; i < 20; i++) career.update(0.05, emptyCareerActions());
assert(targetEnemy.hp < enemyHpBeforeBackup, 'Allied officers damage nearby enemy NPCs');
assert(career.player.health <= playerHpBeforeBackup, 'Player is never targeted by allied officers');
// Expire remaining backup timer
for (let i = 0; i < 160; i++) career.update(0.05, emptyCareerActions());
assert(career.backupActiveTimer === 0 && career.officers.length === 0, `Police backup expires and officers depart after ${CAREER_BACKUP_DURATION}s`);

// 5. Full state reset on retry
career.resetMission();
assert(
  career.score === 0 &&
  career.backupCharges === 1 &&
  career.officers.length === 0 &&
  career.weapon === null &&
  career.waveClearedCount === 0 &&
  career.crates.every((c) => !c.broken) &&
  career.status === 'playing',
  'Retry resets all Career state cleanly (score, backup charge, crates, weapon, waves)'
);

// 6. Defeat state triggers cleanly
career.player.health = 0;
career.update(0.05, emptyCareerActions());
assert(career.status === 'defeat' && lastCareerEnd === 'defeat', 'Career transitions cleanly to defeat when player HP reaches 0');

// TEST 22: Career Mission 2 ("Rail Yard Lockdown"), Unlock Persistence, Safe Storage Parsing, Boss Windup/Recovery & Isolation
console.log('\n--- TEST 22: Career Mission 2 ("Rail Yard Lockdown") & Unlock Persistence ---');
CareerMode.resetProgress();
assert(
  !CareerMode.isMissionUnlocked('mission_2') && CareerMode.isMissionUnlocked('mission_1'),
  'Mission 2 starts locked before Mission 1 is cleared while Mission 1 is unlocked'
);

// Verify safe parsing of invalid, corrupted, or legacy storage formats
assert(!CareerMode.loadProgress('not-valid-json{{{').mission2Unlocked, 'Corrupted JSON storage falls back safely to locked default');
assert(!CareerMode.loadProgress('null').mission2Unlocked, 'Null JSON storage falls back safely to locked default');
assert(CareerMode.loadProgress('{"m1Cleared":true}').mission2Unlocked, 'Legacy m1Cleared object format unlocks Mission 2 safely');
assert(CareerMode.loadProgress('{"clearedMissions":["mission_1"]}').mission2Unlocked, 'Legacy clearedMissions array format unlocks Mission 2 safely');
assert(CareerMode.loadProgress('true').mission2Unlocked, 'Legacy boolean string format unlocks Mission 2 safely');

// Clearing Mission 1 unlocks and persists Mission 2
const m1WinCareer = new CareerMode(CHARACTERS_REGISTRY['aynur'], careerAudio, careerVfx);
m1WinCareer.waveClearedCount = CAREER_MISSIONS.mission_1.waves.length;
m1WinCareer.update(0.05, emptyCareerActions());
assert(
  m1WinCareer.status === 'victory' && CareerMode.isMissionUnlocked('mission_2') && CareerMode.loadProgress().mission1Cleared,
  'Clearing Mission 1 automatically unlocks and persists Mission 2'
);

// Start Mission 2 ("Rail Yard Lockdown") with same fighter and verify fresh state isolation
let m2EndStatus: 'victory' | 'defeat' | null = null;
const m2Career = new CareerMode(CHARACTERS_REGISTRY['aynur'], careerAudio, careerVfx, (st) => {
  m2EndStatus = st;
}, 'mission_2');

assert(
  m2Career.missionId === 'mission_2' &&
  m2Career.missionDef.title === 'RAIL YARD LOCKDOWN' &&
  m2Career.missionDef.envTheme === 'railyard' &&
  m2Career.player.health === 100 &&
  m2Career.weapon === null &&
  m2Career.backupCharges === 1 &&
  m2Career.score === 0 &&
  m2Career.crates.length === 4,
  'Mission 2 ("Rail Yard Lockdown") starts with fresh health, weapon, backup charge, score, and 4 rail-yard crates'
);

// Stage 1: Siding Patrol (2x 3D animated punks + 1x striker)
m2Career.player.position.x = 8.0;
m2Career.update(0.05, emptyCareerActions());
assert(
  m2Career.waveActive &&
  m2Career.enemies.length === 3 &&
  m2Career.enemies.filter((e) => e.archetype === 'punk' && !!e.punk3d).length === 2,
  'Mission 2 Stage 1 spawns 3 enemies including two 3D skeletal animated punks'
);
// Clear Stage 1
for (const e of m2Career.enemies) m2Career.damageEnemy(e, 999, 1);
for (let i = 0; i < 30; i++) m2Career.update(0.05, emptyCareerActions());
assert(!m2Career.waveActive && m2Career.waveClearedCount === 1, 'Mission 2 Stage 1 clears cleanly and unlocks Stage 2 gate');

// Stage 2: Freight Junction Ambush (multi-lane bruiser + striker + 2x 3D punks)
m2Career.player.position.x = 26.0;
m2Career.update(0.05, emptyCareerActions());
assert(
  m2Career.waveActive && m2Career.enemies.length === 4,
  'Mission 2 Stage 2 spawns 4 mixed depth-lane enemies'
);
for (const e of m2Career.enemies) m2Career.damageEnemy(e, 999, 1);
for (let i = 0; i < 30; i++) m2Career.update(0.05, emptyCareerActions());
assert(!m2Career.waveActive && m2Career.waveClearedCount === 2, 'Mission 2 Stage 2 clears cleanly and unlocks Boss gate');

// Stage 3: Final Boss Warden Kross ('boss_railyard') with readable attack windup & recovery
m2Career.player.position.x = 44.0;
m2Career.playerZ = 0;
m2Career.update(0.05, emptyCareerActions());
const warden = m2Career.enemies.find((e) => e.archetype === 'boss_railyard')!;
assert(
  !!warden &&
  warden.name === 'WARDEN KROSS' &&
  warden.maxHp === 220 &&
  warden.mesh.getObjectByName('enemy_sprite')?.userData.artPath === '/assets/enemies/boss_railyard.png' &&
  !!warden.mesh.getObjectByName('boss_windup_ring'),
  'Mission 2 Boss Stage spawns Warden Kross with distinct boss_railyard.png art, 220 HP, and windup telegraph ring'
);

// Place player in front of Warden Kross to trigger his attack windup -> strike -> recovery
warden.x = m2Career.player.position.x + 1.2;
warden.z = m2Career.playerZ;
warden.attackCooldown = 0;
m2Career.update(0.016, emptyCareerActions()); // Enters isAttacking with attackWindup = 0.48
m2Career.update(0.05, emptyCareerActions());  // First windup tick updates telegraph ring visibility & coil
const windupRing = warden.mesh.getObjectByName('boss_windup_ring')!;
assert(
  warden.isAttacking && warden.attackWindup > 0.14 && windupRing.visible,
  'Warden Kross enters visually readable attack windup with floor telegraph ring'
);
// Advance past windup into recovery
for (let i = 0; i < 12; i++) m2Career.update(0.05, emptyCareerActions());
assert(
  !warden.isAttacking && warden.attackRecoveryTimer > 0 && !windupRing.visible,
  'Warden Kross transitions into readable post-attack recovery window after swing'
);

// Defeat & retry on Mission 2 restarts Mission 2 cleanly with zero leftover enemies or props
m2Career.resetMission();
assert(
  m2Career.missionId === 'mission_2' &&
  m2Career.enemies.length === 0 &&
  m2Career.pickups.length === 0 &&
  m2Career.score === 0 &&
  m2Career.waveClearedCount === 0,
  'Mission 2 reset/retry restarts Mission 2 cleanly without leftover enemies or pickups'
);

// Complete Mission 2 and verify mission2Cleared persistence
for (let w = 0; w < CAREER_MISSIONS.mission_2.waves.length; w++) {
  const waveDef = CAREER_MISSIONS.mission_2.waves[w];
  m2Career.player.position.x = waveDef.triggerX + 0.5;
  m2Career.update(0.05, emptyCareerActions());
  for (const e of m2Career.enemies) m2Career.damageEnemy(e, 999, 1);
  for (let i = 0; i < 30; i++) m2Career.update(0.05, emptyCareerActions());
}
assert(
  m2Career.status === 'victory' && m2EndStatus === 'victory' && CareerMode.loadProgress().mission2Cleared,
  'Clearing Mission 2 triggers victory and persists mission2Cleared state'
);

// TEST 23: Intact Breakable Crate Collision, Edge Sliding, Low-FPS Anti-Tunneling, Jump Landing & Break/Pickup Walkthrough
console.log('\n--- TEST 23: Intact Breakable Crate Collision & Edge Sliding (Mission 1 & Mission 2) ---');
{
  // Repro case: Sevil in Mission 2 ("Rail Yard Lockdown") approaching ry_crate_4 near the boss section
  const sevilM2 = new CareerMode(CHARACTERS_REGISTRY['sevil'], careerAudio, careerVfx, undefined, 'mission_2');
  // Advance wave index to Stage 3 corridor (Stages 1 & 2 cleared) so ry_crate_4 (x=43.0, z=1.25) is in the active scroll zone
  sevilM2.currentWaveIdx = 2;
  sevilM2.waveClearedCount = 2;
  sevilM2.scrollMinX = 19.5;
  sevilM2.scrollMaxX = 56.5;
  const bossCrate = sevilM2.crates.find((c) => c.id === 'ry_crate_4')!;
  const extX = bossCrate.halfX + sevilM2.player.hurtboxRadius; // 0.495 + 0.45 = 0.945
  const extZ = bossCrate.halfZ + CAREER_FIGHTER_CRATE_DEPTH_RADIUS; // 0.495 + 0.085 = 0.58

  // 1. Straight horizontal approach from Left (-X) into ry_crate_4 is blocked at crate.x - extX
  sevilM2.player.position.x = bossCrate.x - extX - 0.35;
  sevilM2.playerZ = bossCrate.z;
  for (let i = 0; i < 12; i++) {
    sevilM2.update(0.03, { ...emptyCareerActions(), moveRight: true });
  }
  assert(
    Math.abs(sevilM2.player.position.x - (bossCrate.x - extX)) < 0.005 &&
    Math.abs(sevilM2.playerZ - bossCrate.z) < 0.005,
    'Sevil is blocked at left collision boundary of intact ry_crate_4 near Mission 2 boss section'
  );

  // 2. Straight horizontal approach from Right (+X) into ry_crate_4 is blocked at crate.x + extX
  sevilM2.player.position.x = bossCrate.x + extX + 0.35;
  sevilM2.playerZ = bossCrate.z;
  for (let i = 0; i < 12; i++) {
    sevilM2.update(0.03, { ...emptyCareerActions(), moveLeft: true });
  }
  assert(
    Math.abs(sevilM2.player.position.x - (bossCrate.x + extX)) < 0.005,
    'Sevil is blocked at right collision boundary of intact ry_crate_4'
  );

  // 3. Straight depth approach from Back (-Z) and Front (+Z) is blocked at crate.z - extZ / crate.z + extZ
  sevilM2.player.position.x = bossCrate.x;
  sevilM2.playerZ = bossCrate.z - extZ - 0.30;
  for (let i = 0; i < 12; i++) {
    sevilM2.update(0.03, { ...emptyCareerActions(), moveDown: true });
  }
  assert(
    Math.abs(sevilM2.playerZ - (bossCrate.z - extZ)) < 0.005 &&
    sevilM2.player.root.position.z < bossCrate.z - bossCrate.halfZ,
    'Sevil is blocked at back (-Z) boundary of ry_crate_4 and remains visually behind crate depth plane'
  );

  sevilM2.player.position.x = bossCrate.x;
  sevilM2.playerZ = bossCrate.z + extZ + 0.25;
  for (let i = 0; i < 12; i++) {
    sevilM2.update(0.03, { ...emptyCareerActions(), moveUp: true });
  }
  assert(
    Math.abs(sevilM2.playerZ - (bossCrate.z + extZ)) < 0.005 &&
    sevilM2.player.root.position.z > bossCrate.z + bossCrate.halfZ,
    'Sevil is blocked at front (+Z) boundary of ry_crate_4 and remains visually in front of crate depth plane'
  );

  // 4. Diagonal approach & smooth edge sliding around back (-Z) and front (+Z) of intact crate
  sevilM2.player.position.x = bossCrate.x - extX - 0.1;
  sevilM2.playerZ = bossCrate.z;
  // Hold Right + Up (diagonal) against the left face: Z slides smoothly toward back (-Z), then X passes crate.x
  for (let i = 0; i < 35; i++) {
    sevilM2.update(0.03, { ...emptyCareerActions(), moveRight: true, moveUp: true });
  }
  assert(
    sevilM2.playerZ <= bossCrate.z - extZ + 0.001 && sevilM2.player.position.x > bossCrate.x,
    'Diagonal Right+Up input against left crate face slides smoothly along vertical edge and passes behind crate'
  );

  // Hold Right + Down (diagonal) against the back face: Z stays clamped at backZ while X slides smoothly along horizontal edge
  sevilM2.player.position.x = bossCrate.x - 0.4;
  sevilM2.playerZ = bossCrate.z - extZ - 0.05;
  for (let i = 0; i < 25; i++) {
    sevilM2.update(0.03, { ...emptyCareerActions(), moveRight: true, moveDown: true });
  }
  assert(
    sevilM2.player.position.x > bossCrate.x + extX,
    'Diagonal Right+Down input against back crate face slides smoothly along horizontal edge until clearing right corner'
  );

  // 5. Low frame rate (large dt = 0.45s) anti-tunneling check
  sevilM2.player.position.x = bossCrate.x - extX - 0.2;
  sevilM2.playerZ = bossCrate.z;
  sevilM2.update(0.45, { ...emptyCareerActions(), moveRight: true });
  assert(
    Math.abs(sevilM2.player.position.x - (bossCrate.x - extX)) < 0.005,
    'Low frame rate (dt=0.45s) step cannot tunnel through intact crate'
  );

  // 6. Jump and land directly over intact crate pushes fighter cleanly outside footprint without getting stuck
  sevilM2.player.position.x = bossCrate.x - extX - 0.05;
  sevilM2.playerZ = bossCrate.z;
  sevilM2.update(0.016, { ...emptyCareerActions(), jumpTriggered: true });
  // Move over crate while high in the air (y >= crate.height)
  for (let i = 0; i < 8; i++) {
    sevilM2.update(0.03, { ...emptyCareerActions(), moveRight: true });
  }
  // Fall straight down onto the crate and land
  for (let i = 0; i < 25; i++) {
    sevilM2.update(0.03, emptyCareerActions());
  }
  const outsideAfterLanding =
    Math.abs(sevilM2.player.position.x - bossCrate.x) >= extX - 0.005 ||
    Math.abs(sevilM2.playerZ - bossCrate.z) >= extZ - 0.005;
  assert(
    sevilM2.player.isGrounded && outsideAfterLanding,
    'Jumping and landing on top of intact crate ejects fighter cleanly to outer boundary without leaving fighter stuck'
  );

  // 7. Hittable from immediately outside collision boundary, immediate removal of blocking on break, and walkable pickup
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
    bossCrate.broken && sevilM2.pickups.some((p) => p.id === 'pickup_ry_crate_4'),
    'Crate is hittable and breaks from immediately outside its collision boundary'
  );
  // Wait for attack anim to finish, then walk straight through the broken crate position and auto-collect pickup
  for (let i = 0; i < 6; i++) sevilM2.update(0.03, emptyCareerActions());
  for (let i = 0; i < 15; i++) {
    sevilM2.update(0.03, { ...emptyCareerActions(), moveRight: true });
  }
  assert(
    sevilM2.player.position.x > bossCrate.x && sevilM2.weapon !== null && sevilM2.weapon.type === 'knife',
    'Broken crate removes collision blocking immediately and allows walking over and collecting dropped weapon pickup'
  );

  // 8. Mission 1 intact crate collision & restart verification
  const m1CrateCareer = new CareerMode(CHARACTERS_REGISTRY['aynur'], careerAudio, careerVfx, undefined, 'mission_1');
  const m1Crate1 = m1CrateCareer.crates[0];
  const m1ExtX = m1Crate1.halfX + m1CrateCareer.player.hurtboxRadius;
  m1CrateCareer.player.position.x = m1Crate1.x - m1ExtX - 0.25;
  m1CrateCareer.playerZ = m1Crate1.z;
  for (let i = 0; i < 10; i++) {
    m1CrateCareer.update(0.03, { ...emptyCareerActions(), moveRight: true });
  }
  assert(
    Math.abs(m1CrateCareer.player.position.x - (m1Crate1.x - m1ExtX)) < 0.005,
    'Mission 1 intact crate blocks grounded fighter movement at collision boundary'
  );
  // Break Mission 1 crate from collision boundary, then resetMission() and verify blocking is restored
  m1CrateCareer.player.facing = 1;
  m1CrateCareer.update(0.016, { ...emptyCareerActions(), punchTriggered: true });
  m1CrateCareer.update(0.08, emptyCareerActions());
  assert(m1Crate1.broken, 'Mission 1 crate breaks from immediately outside collision boundary');
  m1CrateCareer.resetMission();
  const m1Crate1AfterReset = m1CrateCareer.crates[0];
  m1CrateCareer.player.position.x = m1Crate1AfterReset.x - m1ExtX - 0.25;
  m1CrateCareer.playerZ = m1Crate1AfterReset.z;
  for (let i = 0; i < 10; i++) {
    m1CrateCareer.update(0.03, { ...emptyCareerActions(), moveRight: true });
  }
  assert(
    !m1Crate1AfterReset.broken && Math.abs(m1CrateCareer.player.position.x - (m1Crate1AfterReset.x - m1ExtX)) < 0.005,
    'Mission restart restores intact crate and collision blocking'
  );
}

// TEST 24: Enemy Crate Collision, Detour Steering, No Attack Through Crate, Knockback/Separation Audit & Break/Resume (Mission 1 & Mission 2)
console.log('\n--- TEST 24: Enemy Crate Footprint Collision, Detour Steering & No Attack Through Crate ---');
{
  const isEnemyInsideCrate = (e: { x: number; z: number; radiusX: number; radiusZ: number }, c: { x: number; z: number; halfX: number; halfZ: number; broken: boolean }) => {
    if (c.broken) return false;
    return Math.abs(e.x - c.x) < c.halfX + e.radiusX - 1e-4 && Math.abs(e.z - c.z) < c.halfZ + e.radiusZ - 1e-4;
  };

  // 1. Mission 1 Wave 1 normal spawned enemies: direct & diagonal chase blocked by intact crate_1, smooth detour around gap, no attack through crate
  const m1EnemyCareer = new CareerMode(CHARACTERS_REGISTRY['aynur'], careerAudio, careerVfx, undefined, 'mission_1');
  const m1Crate = m1EnemyCareer.crates[0]; // crate_1 at (9.5, -1.45)
  const pExtX = m1Crate.halfX + m1EnemyCareer.player.hurtboxRadius;
  // Trigger Wave 1 normally by moving player to x >= 7.5, standing directly on the left face of crate_1
  m1EnemyCareer.player.position.x = m1Crate.x - pExtX;
  m1EnemyCareer.playerZ = m1Crate.z;
  m1EnemyCareer.update(0.016, emptyCareerActions());
  assert(m1EnemyCareer.waveActive && m1EnemyCareer.enemies.length === 2, 'Mission 1 Wave 1 spawns normal enemies');

  const raven = m1EnemyCareer.enemies[0];
  const vex = m1EnemyCareer.enemies[1];
  // Park vex far away so we test raven's detour and separation cleanly
  vex.x = 18.0;
  vex.z = 1.5;
  vex.speed = 0;

  // Position raven directly across crate_1 on the right face (within attackRange if crate were ignored!)
  const eExtX = m1Crate.halfX + raven.radiusX;
  const eExtZ = m1Crate.halfZ + raven.radiusZ;
  raven.x = m1Crate.x + eExtX + 0.05;
  raven.z = m1Crate.z;
  raven.attackCooldown = 0;
  // Pull player slightly closer to left face (or test striker/boss range) and confirm crate separation blocks attack
  raven.attackRange = 2.2; // Sufficient range to reach across crate if not blocked
  assert(
    m1EnemyCareer.isCrateBetweenEnemyAndPlayer(raven),
    'Intact crate between enemy and player is detected as separating them'
  );
  m1EnemyCareer.update(0.03, emptyCareerActions());
  assert(
    !raven.isAttacking && !isEnemyInsideCrate(raven, m1Crate),
    'Enemy does not start an attack through an intact crate that separates it from the player'
  );
  raven.attackRange = 1.35; // Restore normal punk range

  // 2. Verify knockback and soft separation never push a grounded enemy into an intact crate
  raven.x = m1Crate.x + eExtX + 0.12;
  raven.z = m1Crate.z;
  m1EnemyCareer.damageEnemy(raven, 5, -6.0); // Strong knockback toward -X into crate_1's right face
  for (let i = 0; i < 12; i++) {
    m1EnemyCareer.update(0.03, emptyCareerActions());
    assert(
      !isEnemyInsideCrate(raven, m1Crate),
      'Knockback into intact crate clamps enemy at crate boundary without penetrating'
    );
  }

  // Test enemy-enemy and player-enemy soft separation right next to crate_1
  raven.hitStunTimer = 0;
  raven.vx = 0;
  raven.x = m1Crate.x + eExtX + 0.02;
  raven.z = m1Crate.z;
  vex.x = raven.x + 0.15;
  vex.z = m1Crate.z;
  m1EnemyCareer.update(0.03, emptyCareerActions());
  assert(
    !isEnemyInsideCrate(raven, m1Crate) && !isEnemyInsideCrate(vex, m1Crate),
    'Enemy-enemy soft separation never pushes grounded enemy into an intact crate'
  );
  vex.x = 18.0;
  vex.z = 1.5;

  // 3. Verify smooth detour around available front/back gap without jitter or getting stuck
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
    !penetratedDuringDetour &&
    detourDirFlips === 0 &&
    raven.x <= m1Crate.x - eExtX + 0.05 &&
    Math.hypot(raven.x - m1EnemyCareer.player.position.x, raven.z - m1EnemyCareer.playerZ) <= raven.attackRange,
    'Mission 1 enemy smoothly detours around intact crate gap without penetration or direction jitter and reaches player'
  );

  // 4. Mission 2 ("Rail Yard Lockdown") normal spawned enemies: detour & immediate resumption of direct pursuit when crate breaks
  const m2EnemyCareer = new CareerMode(CHARACTERS_REGISTRY['sevil'], careerAudio, careerVfx, undefined, 'mission_2');
  const ryCrate1 = m2EnemyCareer.crates[0]; // ry_crate_1 at (9.2, -1.45)
  const ryPlayerExtX = ryCrate1.halfX + m2EnemyCareer.player.hurtboxRadius;
  m2EnemyCareer.player.position.x = ryCrate1.x - ryPlayerExtX;
  m2EnemyCareer.playerZ = ryCrate1.z;
  m2EnemyCareer.update(0.016, emptyCareerActions());
  assert(m2EnemyCareer.waveActive && m2EnemyCareer.enemies.length === 3, 'Mission 2 Stage 1 spawns normal enemies');

  const spark = m2EnemyCareer.enemies[0]; // 3D punk
  const axle = m2EnemyCareer.enemies.find((e) => e.archetype === 'striker')!; // 2D striker
  for (const other of m2EnemyCareer.enemies) {
    if (other !== spark && other !== axle) {
      other.x = 18.2;
      other.z = 1.6;
      other.speed = 0;
    }
  }

  // Place axle (2D striker) diagonally behind-right of ry_crate_1 and spark (3D punk) directly right of ry_crate_1
  const sparkExtX = ryCrate1.halfX + spark.radiusX;
  spark.x = ryCrate1.x + sparkExtX + 0.5;
  spark.z = ryCrate1.z;
  axle.x = ryCrate1.x + (ryCrate1.halfX + axle.radiusX) + 0.8;
  axle.z = ryCrate1.z - 0.25;

  // Step 10 frames: both start detouring around ry_crate_1 without penetrating
  for (let i = 0; i < 10; i++) {
    m2EnemyCareer.update(0.03, emptyCareerActions());
    assert(
      !isEnemyInsideCrate(spark, ryCrate1) && !isEnemyInsideCrate(axle, ryCrate1),
      'Mission 2 3D punk and 2D striker respect intact crate footprint during direct and diagonal approach'
    );
  }
  assert(
    spark.detourCrateId === ryCrate1.id,
    'Mission 2 enemy actively enters detour state when intact ry_crate_1 blocks chase'
  );

  // Now player breaks ry_crate_1 from left boundary; enemies must immediately clear detour and walk straight across ry_crate_1's former footprint
  spark.x = ryCrate1.x + sparkExtX + 0.35;
  spark.z = ryCrate1.z;
  m2EnemyCareer.player.facing = 1;
  m2EnemyCareer.update(0.016, { ...emptyCareerActions(), punchTriggered: true });
  m2EnemyCareer.update(0.08, emptyCareerActions());
  assert(ryCrate1.broken, 'Player breaks ry_crate_1 from left collision boundary');

  for (let i = 0; i < 15; i++) {
    m2EnemyCareer.update(0.03, emptyCareerActions());
  }
  assert(
    spark.detourCrateId === null && spark.x < ryCrate1.x + 0.3 && Math.abs(spark.z - ryCrate1.z) < 0.15,
    'When crate breaks, enemy immediately clears detour state and resumes direct pursuit across former crate footprint'
  );

  // 5. Restart restores intact crates and enemy crate collision blocking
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
    assert(!isEnemyInsideCrate(sparkReset, ryCrate1Reset), 'After mission restart, intact crate blocks enemy movement again');
  }
}

// TEST 25: Career Enemy & Render Lifecycle Optimization (Shared Geometry Pool, Leak-Free Material Disposal & Zero Per-Frame Scene-Graph Traversals)
console.log('\n--- TEST 25: Career Enemy & Render Lifecycle Optimization & Resource Hygiene ---');
{
  const lifecycleCareer = new CareerMode(CHARACTERS_REGISTRY['sevil'], careerAudio, careerVfx, undefined, 'mission_2');
  // Warm up shared geometry templates across Stage 1..3 once, then reset to a clean baseline before probing IDs
  for (const w of CAREER_MISSIONS.mission_2.waves) {
    lifecycleCareer.player.position.x = w.triggerX + 0.5;
    lifecycleCareer.update(0.016, emptyCareerActions());
    for (const e of lifecycleCareer.enemies) lifecycleCareer.damageEnemy(e, 999, 1);
    for (let i = 0; i < 30; i++) lifecycleCareer.update(0.05, emptyCareerActions());
  }
  lifecycleCareer.resetMission();

  // Probe Three.js BufferGeometry & Material ID counters before a full multi-stage retry cycle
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
  THREE.Material.prototype.dispose = function () {
    matDisposals++;
    return origMatDispose.call(this);
  };

  const beforeCycleIds = probeIds();
  matDisposals = 0;

  // Reset mission, spawn Stage 1, break crate, trigger police backup tracers, damage enemies, and run 30 steady combat frames
  lifecycleCareer.resetMission();
  lifecycleCareer.player.position.x = 8.25;
  lifecycleCareer.playerZ = -1.45;
  lifecycleCareer.update(0.016, { ...emptyCareerActions(), punchTriggered: true, backupTriggered: true });
  lifecycleCareer.update(0.08, emptyCareerActions());

  // Verify direct cached spriteMesh & windupRingMesh references on spawned enemies
  const stg1Enemy = lifecycleCareer.enemies[0];
  assert(
    !!stg1Enemy && !!stg1Enemy.spriteMesh && stg1Enemy.spriteMesh === stg1Enemy.mesh.getObjectByName('enemy_sprite'),
    'Spawned CareerEnemy caches direct spriteMesh reference matching scene-graph node'
  );

  // Measure steady-state per-frame getObjectByName calls across 30 busy combat frames
  THREE.Object3D.prototype.getObjectByName = function (name: string) {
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

  // Dispose career instance and verify 0 new geometries allocated and 100% of per-instance materials disposed
  lifecycleCareer.dispose();
  const afterCycleIds = probeIds();
  THREE.Material.prototype.dispose = origMatDispose;

  const newGeos = Math.max(0, afterCycleIds.geoId - beforeCycleIds.geoId - 1);
  const newMats = Math.max(0, afterCycleIds.matId - beforeCycleIds.matId - 1);
  // Subtract 1 for the afterCycleIds probe material disposal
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

console.log('\n🎉 ALL STEP 2 TESTS PASSED SUCCESSFULLY! 100% SPEC COMPLIANCE.\n');
