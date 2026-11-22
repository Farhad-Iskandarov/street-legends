import * as THREE from 'three';
import { FightingArena, ArenaId } from '../scenes/FightingArena';
import { CameraController } from './CameraController';
import { InputManager } from './InputManager';
import { AudioManager } from './AudioManager';
import { VFXManager } from './VFXManager';
import { CombatSystem } from './CombatSystem';
import { MatchManager } from './MatchManager';
import { UIManager } from '../ui/UIManager';
import { TouchControls } from '../ui/TouchControls';
import { Fighter } from '../characters/Fighter';
import { FighterFactory } from '../characters/FighterFactory';
import { CharacterConfig, CHARACTERS_REGISTRY } from '../characters/CharacterConfig';
import { CareerMode, CareerMissionId } from './CareerMode';

export type GameState =
  | 'MENU'
  | 'CHAR_SELECT'
  | 'VS'
  | 'BATTLE'
  | 'VICTORY'
  | 'CAREER_SELECT'
  | 'CAREER_PLAY'
  | 'CAREER_RESULT';

export class Game {
  private renderer: THREE.WebGLRenderer;
  private canvas: HTMLCanvasElement;
  private arena: FightingArena;
  private cameraCtrl: CameraController;
  private input: InputManager;
  private audio: AudioManager;
  private vfx: VFXManager;
  private combat: CombatSystem;
  private match: MatchManager;
  private ui: UIManager;
  private touchControls: TouchControls;

  private state: GameState = 'MENU';
  private lastTime: number = 0;
  private isPaused: boolean = false;
  private isOrientationPaused: boolean = false;
  private portraitDismissed: boolean = false;
  private touchControlsForced: boolean | null = null;

  // Active Fighters (Versus)
  private fighter1: Fighter;
  private fighter2: Fighter;
  private p1Config: CharacterConfig;
  private p2Config: CharacterConfig;

  // Solo Career Mode (isolated from Versus)
  private career: CareerMode | null = null;
  private careerConfig: CharacterConfig = CHARACTERS_REGISTRY['aynur'];
  private careerMissionId: CareerMissionId = 'mission_1';

  constructor() {
    this.canvas = document.getElementById('game-canvas') as HTMLCanvasElement;

    // 1. WebGL Renderer
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      powerPreference: 'high-performance'
    });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;

    // 2. Scene & Environment
    this.arena = new FightingArena();
    this.cameraCtrl = new CameraController(45, window.innerWidth / window.innerHeight);

    // 3. Subsystems
    this.input = new InputManager();
    this.touchControls = new TouchControls(this.input);
    this.audio = new AudioManager();
    this.vfx = new VFXManager(this.arena.scene);

    // 4. Default Selected Fighters (Alex vs Aynur)
    this.p1Config = CHARACTERS_REGISTRY['alex'];
    this.p2Config = CHARACTERS_REGISTRY['aynur'];
    this.fighter1 = FighterFactory.createFromConfig(1, this.p1Config);
    this.fighter2 = FighterFactory.createFromConfig(2, this.p2Config);

    this.arena.scene.add(this.fighter1.root);
    this.arena.scene.add(this.fighter2.root);

    // 5. Combat System
    this.combat = new CombatSystem(this.vfx, this.audio);
    this.combat.comboManager.onComboUpdate = (playerId, hits, comboName) => {
      this.ui.showCombo(playerId, hits, comboName);
    };

    // 6. UI & Match Managers
    this.ui = new UIManager(this.audio, {
      onStartClicked: () => this.handleStartClicked(),
      onSelectBackClicked: () => this.handleSelectBackClicked(),
      onBothFightersLocked: (p1, p2, arenaId) => this.handleFightersLocked(p1, p2, arenaId),
      onArenaSelected: (arenaId) => this.arena.setArena(arenaId),
      onRematchClicked: () => this.handleRematchClicked(),
      onCharSelectClicked: () => this.handleCharSelectClicked(),
      onMainMenuClicked: () => this.handleMainMenuClicked(),
      onPauseToggle: () => this.togglePause(),
      onPauseResume: () => this.resumeBattle(),
      onPauseRestart: () => this.restartFromPause(),
      onTouchToggle: () => this.handleTouchToggle(),
      onRotateDismiss: () => this.handleRotateDismiss(),
      onCareerClicked: () => this.handleCareerClicked(),
      onCareerDeploy: (charConfig, missionId) => this.startCareerMission(charConfig, missionId),
      onCareerContinueNextMission: () => {
        if (!CareerMode.isMissionUnlocked('mission_2')) return;
        this.startCareerMission(this.careerConfig, 'mission_2');
      },
      onCareerRetry: () => this.handleCareerRetry(),
      onCareerChangeFighter: () => this.handleCareerClicked(),
      onCareerMainMenu: () => this.handleMainMenuClicked()
    });

    this.match = new MatchManager(this.ui, this.audio, (winnerId) => this.handleMatchEnded(winnerId));

    // 7. Window Resize, Orientation Change & Pause Shortcut
    window.addEventListener('resize', () => this.handleResize());
    window.addEventListener('orientationchange', () => this.handleOrientationChange());
    window.addEventListener('keydown', (e: KeyboardEvent) => {
      if (e.repeat) return;
      if (
        (e.code === 'Escape' || e.code === 'KeyP') &&
        (this.state === 'BATTLE' || this.state === 'CAREER_PLAY') &&
        !this.isOrientationPaused
      ) {
        e.preventDefault();
        this.togglePause();
      }
    });

    // 8. Start Game Loop
    this.lastTime = performance.now();
    requestAnimationFrame((t) => this.loop(t));
  }

  private isTouchOrMobileViewport(): boolean {
    if (typeof window === 'undefined') return false;
    const coarse = typeof window.matchMedia === 'function' && window.matchMedia('(pointer: coarse)').matches;
    const hasTouch = 'ontouchstart' in window || (typeof navigator !== 'undefined' && navigator.maxTouchPoints > 0);
    return coarse || hasTouch || window.innerWidth <= 1024;
  }

  private syncTouchControlsVisibility(): void {
    const isPlayState = this.state === 'BATTLE' || this.state === 'CAREER_PLAY';
    const shouldShow =
      isPlayState &&
      !this.isPaused &&
      !this.isOrientationPaused &&
      (this.touchControlsForced !== null ? this.touchControlsForced : this.isTouchOrMobileViewport());
    this.touchControls.setVisible(shouldShow, this.state === 'CAREER_PLAY' ? 'career' : 'versus');
    this.ui.setTouchToggleActive(shouldShow);
  }

  private checkOrientation(): void {
    const isPortraitMobile = window.innerHeight > window.innerWidth && window.innerWidth <= 900;
    if (!isPortraitMobile) {
      // Rotated back to landscape: reset portrait dismiss flag
      this.portraitDismissed = false;
    }

    const shouldPromptRotate = (this.state === 'BATTLE' || this.state === 'VS') && isPortraitMobile && !this.portraitDismissed;
    this.isOrientationPaused = shouldPromptRotate && this.state === 'BATTLE';
    this.ui.setRotateOverlayVisible(shouldPromptRotate);

    if (shouldPromptRotate) {
      this.touchControls.clearAllTouches();
      this.input.reset();
    }
    this.syncTouchControlsVisibility();
  }

  private handleResize(): void {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.renderer.setSize(w, h);
    this.cameraCtrl.onResize(w, h);
    this.touchControls.clearAllTouches();
    this.checkOrientation();
  }

  private handleOrientationChange(): void {
    this.touchControls.clearAllTouches();
    this.input.reset();
    // Defer slightly so innerWidth/innerHeight settle on mobile browsers
    setTimeout(() => this.handleResize(), 80);
  }

  private handleTouchToggle(): void {
    const currentlyVisible =
      this.touchControlsForced !== null ? this.touchControlsForced : this.isTouchOrMobileViewport();
    this.touchControlsForced = !currentlyVisible;
    this.syncTouchControlsVisibility();
  }

  private handleRotateDismiss(): void {
    this.portraitDismissed = true;
    this.isOrientationPaused = false;
    this.ui.setRotateOverlayVisible(false);
    this.syncTouchControlsVisibility();
  }

  private togglePause(): void {
    if (this.state !== 'BATTLE' && this.state !== 'CAREER_PLAY') return;
    if (this.isPaused) {
      this.resumeBattle();
    } else {
      this.isPaused = true;
      this.touchControls.clearAllTouches();
      this.input.reset();
      this.ui.showPauseModal();
      this.syncTouchControlsVisibility();
    }
  }

  private resumeBattle(): void {
    if (!this.isPaused) return;
    this.isPaused = false;
    this.touchControls.clearAllTouches();
    this.input.reset();
    this.ui.hidePauseModal();
    this.lastTime = performance.now();
    this.syncTouchControlsVisibility();
  }

  private restartFromPause(): void {
    if (this.state === 'CAREER_PLAY') {
      this.handleCareerRetry();
      return;
    }
    this.isPaused = false;
    this.isOrientationPaused = false;
    this.touchControls.clearAllTouches();
    this.input.reset();
    this.ui.hidePauseModal();
    this.vfx.clearAll();
    this.combat.comboManager.reset();
    this.state = 'BATTLE';
    this.ui.showGameHUD(this.p1Config.name, this.p2Config.name);
    this.match.restartSameMatch(this.fighter1, this.fighter2);
    this.audio.startBattleMusic();
    this.checkOrientation();
  }

  // --- SOLO CAREER FLOW HANDLERS ---

  private cleanupCareer(): void {
    if (this.career) {
      this.arena.scene.remove(this.career.root);
      this.career.dispose();
      this.career = null;
    }
    this.arena.setArenaGeometryVisible(true);
    this.fighter1.root.visible = true;
    this.fighter2.root.visible = true;
  }

  private handleCareerClicked(): void {
    this.audio.ensureContext();
    this.cleanupCareer();
    this.isPaused = false;
    this.isOrientationPaused = false;
    this.touchControls.clearAllTouches();
    this.input.reset();
    this.audio.stopBattleMusic();
    this.state = 'CAREER_SELECT';
    this.ui.showCareerSelect();
    this.syncTouchControlsVisibility();
  }

  private startCareerMission(charConfig: CharacterConfig, missionId: CareerMissionId = 'mission_1'): void {
    this.audio.ensureContext();
    this.cleanupCareer();
    this.careerConfig = charConfig;
    this.careerMissionId = CareerMode.isMissionUnlocked(missionId) ? missionId : 'mission_1';
    this.ui.careerMissionId = this.careerMissionId;
    this.isPaused = false;
    this.isOrientationPaused = false;
    this.touchControls.clearAllTouches();
    this.input.reset();
    this.vfx.clearAll();

    // Hide Versus fighters & Versus arena geometry while Solo Career is active
    this.arena.setArenaGeometryVisible(false);
    this.fighter1.root.visible = false;
    this.fighter2.root.visible = false;

    this.career = new CareerMode(
      charConfig,
      this.audio,
      this.vfx,
      (status, hudState) => {
        this.state = 'CAREER_RESULT';
        this.touchControls.clearAllTouches();
        this.audio.stopBattleMusic();
        this.ui.showCareerResult(status, hudState);
        this.syncTouchControlsVisibility();
      },
      this.careerMissionId
    );
    this.arena.scene.add(this.career.root);

    this.state = 'CAREER_PLAY';
    this.ui.showCareerHUD();
    this.ui.updateCareerHUD(this.career.getHUDState());
    this.audio.startBattleMusic();
    this.syncTouchControlsVisibility();
  }

  private handleCareerRetry(): void {
    if (!this.career) {
      this.startCareerMission(this.careerConfig, this.careerMissionId);
      return;
    }
    this.isPaused = false;
    this.isOrientationPaused = false;
    this.touchControls.clearAllTouches();
    this.input.reset();
    this.ui.hidePauseModal();
    this.vfx.clearAll();
    this.career.resetMission();
    this.state = 'CAREER_PLAY';
    this.ui.showCareerHUD();
    this.ui.updateCareerHUD(this.career.getHUDState());
    this.audio.startBattleMusic();
    this.syncTouchControlsVisibility();
  }

  // --- UI FLOW HANDLERS ---

  private handleStartClicked(): void {
    this.audio.ensureContext();
    this.cleanupCareer();
    this.isPaused = false;
    this.isOrientationPaused = false;
    this.touchControls.clearAllTouches();
    this.state = 'CHAR_SELECT';
    this.ui.showCharSelect();
    this.syncTouchControlsVisibility();
  }

  private handleSelectBackClicked(): void {
    this.isPaused = false;
    this.isOrientationPaused = false;
    this.touchControls.clearAllTouches();
    this.state = 'MENU';
    this.ui.showMainMenu();
    this.syncTouchControlsVisibility();
  }

  private async handleFightersLocked(p1Char: CharacterConfig, p2Char: CharacterConfig, arenaId: ArenaId = 'khirdalan'): Promise<void> {
    this.p1Config = p1Char;
    this.p2Config = p2Char;
    this.arena.setArena(arenaId);
    this.isPaused = false;
    this.touchControls.clearAllTouches();

    // Remove existing fighters from scene
    this.arena.scene.remove(this.fighter1.root);
    this.arena.scene.remove(this.fighter2.root);

    // Spawn selected fighters (supporting custom GLB models with procedural fallback)
    this.fighter1 = await FighterFactory.createFighterAsync(1, this.p1Config);
    this.fighter2 = await FighterFactory.createFighterAsync(2, this.p2Config);
    this.arena.scene.add(this.fighter1.root);
    this.arena.scene.add(this.fighter2.root);

    // Show VS Screen
    this.state = 'VS';
    this.ui.showVSScreen(p1Char, p2Char, () => {
      if (this.state === 'VS') {
        this.startCombatMatch();
      }
    });
    this.checkOrientation();
  }

  private startCombatMatch(): void {
    this.isPaused = false;
    this.state = 'BATTLE';
    this.touchControls.clearAllTouches();
    this.input.reset();
    this.vfx.clearAll();
    this.combat.comboManager.reset();
    this.ui.showGameHUD(this.p1Config.name, this.p2Config.name);
    this.match.startNewMatch(this.fighter1, this.fighter2);
    this.audio.startBattleMusic();
    this.checkOrientation();
  }

  private handleRematchClicked(): void {
    this.isPaused = false;
    this.touchControls.clearAllTouches();
    this.input.reset();
    this.vfx.clearAll();
    this.combat.comboManager.reset();
    this.state = 'BATTLE';
    this.ui.showGameHUD(this.p1Config.name, this.p2Config.name);
    this.match.restartSameMatch(this.fighter1, this.fighter2);
    this.audio.startBattleMusic();
    this.checkOrientation();
  }

  private handleCharSelectClicked(): void {
    if (this.career) {
      this.handleCareerClicked();
      return;
    }
    this.isPaused = false;
    this.isOrientationPaused = false;
    this.touchControls.clearAllTouches();
    this.input.reset();
    this.vfx.clearAll();
    this.audio.stopBattleMusic();
    this.state = 'CHAR_SELECT';
    this.ui.showCharSelect();
    this.checkOrientation();
  }

  private handleMainMenuClicked(): void {
    this.cleanupCareer();
    this.isPaused = false;
    this.isOrientationPaused = false;
    this.touchControls.clearAllTouches();
    this.input.reset();
    this.vfx.clearAll();
    this.audio.stopBattleMusic();
    this.state = 'MENU';
    this.ui.showMainMenu();
    this.checkOrientation();
  }

  private handleMatchEnded(winnerId: 1 | 2): void {
    this.isPaused = false;
    this.isOrientationPaused = false;
    this.touchControls.clearAllTouches();
    this.input.reset();
    this.state = 'VICTORY';
    this.audio.stopBattleMusic();
    const winnerName = winnerId === 1 ? this.p1Config.name : this.p2Config.name;
    this.ui.showVictoryScreen(winnerId, winnerName, this.match.p1Wins, this.match.p2Wins);
    this.checkOrientation();
  }

  // --- MAIN GAME LOOP ---

  private loop(currentTime: number): void {
    const rawDt = (currentTime - this.lastTime) * 0.001;
    this.lastTime = currentTime;
    const dt = Math.min(rawDt, 0.05); // Clamp dt to prevent spiral of death on tab unfocus

    // 1. Process State-Specific Updates
    if (this.state === 'CHAR_SELECT') {
      this.updateCharSelectInput();
    } else if (this.state === 'BATTLE' && !this.isPaused && !this.isOrientationPaused) {
      this.updateBattle(dt);
    } else if (this.state === 'CAREER_PLAY' && this.career && !this.isPaused && !this.isOrientationPaused) {
      const careerActions = this.input.getCareerActions();
      this.career.update(dt, careerActions);
      this.ui.updateCareerHUD(this.career.getHUDState());
    }

    // UI Updates (e.g. 3D Character Previews)
    this.ui.update(dt);

    // 2. Scene & Lighting Animations
    if (!this.isPaused && !this.isOrientationPaused) {
      if ((this.state === 'CAREER_PLAY' || this.state === 'CAREER_RESULT') && this.career) {
        const cx = this.career.cameraX;
        this.cameraCtrl.camera.position.set(cx, 4.15, 10.6);
        this.cameraCtrl.camera.lookAt(cx, 1.35, -0.35);
      } else {
        this.arena.update(dt, this.cameraCtrl.camera.position.x);
        this.cameraCtrl.update(dt, this.fighter1, this.fighter2, this.arena.arenaHalfWidth);
      }
      this.vfx.update(dt, this.cameraCtrl.camera);
    }

    // 5. Render 3D Scene
    this.renderer.render(this.arena.scene, this.cameraCtrl.camera);

    // 6. End-of-frame Input Snapshot
    this.input.update();

    requestAnimationFrame((t) => this.loop(t));
  }

  private updateCharSelectInput(): void {
    const p1Left = this.input.isKeyJustPressed('KeyA');
    const p1Right = this.input.isKeyJustPressed('KeyD');
    const p1Confirm = this.input.isKeyJustPressed('KeyF');

    const p2Left = this.input.isKeyJustPressed('ArrowLeft');
    const p2Right = this.input.isKeyJustPressed('ArrowRight');
    const p2Confirm = this.input.isKeyJustPressed('KeyK');

    const arenaPrev = this.input.isKeyJustPressed('KeyW') || this.input.isKeyJustPressed('ArrowUp');
    const arenaNext = this.input.isKeyJustPressed('KeyS') || this.input.isKeyJustPressed('ArrowDown');

    this.ui.handleCharSelectInput({
      p1Left,
      p1Right,
      p1Confirm,
      p2Left,
      p2Right,
      p2Confirm,
      arenaPrev,
      arenaNext
    });
  }

  private updateBattle(dt: number): void {
    // 1. Process Player Inputs only during fighting phase
    if (this.match.phase === 'fighting') {
      this.processCombatInputs();
    } else {
      // Idle fighters during countdown / round over
      if (!this.fighter1.isVictorious && !this.fighter1.isKnockedOut) {
        this.fighter1.stopMoving();
      }
      if (!this.fighter2.isVictorious && !this.fighter2.isKnockedOut) {
        this.fighter2.stopMoving();
      }
    }

    // 2. Auto-facing: characters continuously face each other
    this.fighter1.autoFaceOpponent(this.fighter2.position.x);
    this.fighter2.autoFaceOpponent(this.fighter1.position.x);

    // 3. Update Fighter Physics & Animations
    this.fighter1.update(dt, this.arena.arenaHalfWidth);
    this.fighter2.update(dt, this.arena.arenaHalfWidth);

    // 4. Update Combat & Push Collisions
    this.combat.update(dt, this.fighter1, this.fighter2, this.arena.arenaHalfWidth);

    // 5. Update Match Rules (Timer, Rounds, KO)
    this.match.update(dt, this.fighter1, this.fighter2);

    // 6. Update UI HUD
    this.ui.updateHUD(
      this.fighter1.health,
      this.fighter2.health,
      this.fighter1.config.stats.maxHealth,
      this.fighter2.config.stats.maxHealth,
      this.fighter1.specialCooldown,
      this.fighter2.specialCooldown,
      this.fighter1.config.stats.specialCooldown,
      this.match.p1Wins,
      this.match.p2Wins,
      this.match.currentRound,
      this.match.roundTimer
    );
  }

  private processCombatInputs(): void {
    const p1 = this.input.getPlayer1Actions();
    const p2 = this.input.getPlayer2Actions();

    // --- PLAYER 1 INPUTS ---
    // Blocking
    if (p1.block) {
      this.fighter1.block(true);
    } else if (this.fighter1.isBlocking) {
      this.fighter1.block(false);
    }

    // Movement & Crouch
    if (!this.fighter1.isBlocking) {
      if (p1.crouch) {
        this.fighter1.crouch(true);
      } else {
        if (this.fighter1.isCrouching) this.fighter1.crouch(false);

        if (p1.jumpTriggered) {
          this.fighter1.jump();
          this.audio.playJump();
        } else if (p1.moveLeft) {
          this.fighter1.move(-1);
        } else if (p1.moveRight) {
          this.fighter1.move(1);
        } else {
          this.fighter1.stopMoving();
        }
      }

      // Attacks
      if (p1.specialTriggered) {
        if (this.fighter1.specialAttack()) {
          this.audio.playSpecialAttack();
          const spawnPos = this.fighter1.getProjectileSpawnPosition();
          this.vfx.spawnProjectile(1, spawnPos, this.fighter1.facing, this.fighter1.config.stats.specialDamage, 0x00d2ff);
        }
      } else if (p1.kickTriggered) {
        this.fighter1.kick();
      } else if (p1.punchTriggered) {
        this.fighter1.punch();
      }
    }

    // --- PLAYER 2 INPUTS ---
    // Blocking
    if (p2.block) {
      this.fighter2.block(true);
    } else if (this.fighter2.isBlocking) {
      this.fighter2.block(false);
    }

    // Movement & Crouch
    if (!this.fighter2.isBlocking) {
      if (p2.crouch) {
        this.fighter2.crouch(true);
      } else {
        if (this.fighter2.isCrouching) this.fighter2.crouch(false);

        if (p2.jumpTriggered) {
          this.fighter2.jump();
          this.audio.playJump();
        } else if (p2.moveLeft) {
          this.fighter2.move(-1);
        } else if (p2.moveRight) {
          this.fighter2.move(1);
        } else {
          this.fighter2.stopMoving();
        }
      }

      // Attacks
      if (p2.specialTriggered) {
        if (this.fighter2.specialAttack()) {
          this.audio.playSpecialAttack();
          const spawnPos = this.fighter2.getProjectileSpawnPosition();
          this.vfx.spawnProjectile(2, spawnPos, this.fighter2.facing, this.fighter2.config.stats.specialDamage, 0xff3366);
        }
      } else if (p2.kickTriggered) {
        this.fighter2.kick();
      } else if (p2.punchTriggered) {
        this.fighter2.punch();
      }
    }
  }
}
