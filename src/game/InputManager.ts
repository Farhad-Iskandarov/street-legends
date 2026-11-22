export interface PlayerActions {
  moveLeft: boolean;
  moveRight: boolean;
  jump: boolean;
  crouch: boolean;
  punch: boolean;
  kick: boolean;
  special: boolean;
  block: boolean;

  // Single-frame triggers
  punchTriggered: boolean;
  kickTriggered: boolean;
  punchLightTriggered: boolean;
  punchHeavyTriggered: boolean;
  kickLightTriggered: boolean;
  kickHeavyTriggered: boolean;
  specialTriggered: boolean;
  jumpTriggered: boolean;
}

interface KeyHoldTracker {
  startTime: number;
  isHeld: boolean;
  heavyTriggered: boolean;
  source: 'none' | 'keyboard' | 'touch';
}

export class InputManager {
  private activeKeys: Set<string> = new Set();
  private activeVirtualKeys: Set<string> = new Set();
  private prevCombinedKeys: Set<string> = new Set();

  // Attack Hold Trackers (for Light vs Heavy detection at 350ms)
  private holdThresholdMs: number = 350;
  private p1PunchHold: KeyHoldTracker = { startTime: 0, isHeld: false, heavyTriggered: false, source: 'none' };
  private p1KickHold: KeyHoldTracker = { startTime: 0, isHeld: false, heavyTriggered: false, source: 'none' };
  private p2PunchHold: KeyHoldTracker = { startTime: 0, isHeld: false, heavyTriggered: false, source: 'none' };
  private p2KickHold: KeyHoldTracker = { startTime: 0, isHeld: false, heavyTriggered: false, source: 'none' };

  // Queued trigger flags for the current frame
  private p1PunchLight: boolean = false;
  private p1PunchHeavy: boolean = false;
  private p1KickLight: boolean = false;
  private p1KickHeavy: boolean = false;

  private p2PunchLight: boolean = false;
  private p2PunchHeavy: boolean = false;
  private p2KickLight: boolean = false;
  private p2KickHeavy: boolean = false;

  // Keys to prevent default browser behavior (scrolling, text search, etc.)
  private gameKeyCodes: Set<string> = new Set([
    'KeyW', 'KeyA', 'KeyS', 'KeyD', 'KeyF', 'KeyG', 'KeyH', 'KeyR',
    'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight',
    'KeyK', 'KeyL', 'Semicolon', 'KeyO',
    'KeyJ', 'KeyZ', 'KeyX', 'KeyC', 'KeyV', 'KeyE',
    'Space'
  ]);

  constructor() {
    this.setupListeners();
  }

  private startAttackHold(code: string, source: 'keyboard' | 'touch'): void {
    const now = performance.now();
    if (code === 'KeyF' && !this.p1PunchHold.isHeld) {
      this.p1PunchHold = { startTime: now, isHeld: true, heavyTriggered: false, source };
    } else if (code === 'KeyG' && !this.p1KickHold.isHeld) {
      this.p1KickHold = { startTime: now, isHeld: true, heavyTriggered: false, source };
    } else if (code === 'KeyK' && !this.p2PunchHold.isHeld) {
      this.p2PunchHold = { startTime: now, isHeld: true, heavyTriggered: false, source };
    } else if (code === 'KeyL' && !this.p2KickHold.isHeld) {
      this.p2KickHold = { startTime: now, isHeld: true, heavyTriggered: false, source };
    }
  }

  private releaseAttackHold(code: string, fireLightIfShort: boolean): void {
    const now = performance.now();

    if (code === 'KeyF' && this.p1PunchHold.isHeld) {
      if (fireLightIfShort && now - this.p1PunchHold.startTime < this.holdThresholdMs && !this.p1PunchHold.heavyTriggered) {
        this.p1PunchLight = true;
      }
      this.p1PunchHold.isHeld = false;
      this.p1PunchHold.source = 'none';
    } else if (code === 'KeyG' && this.p1KickHold.isHeld) {
      if (fireLightIfShort && now - this.p1KickHold.startTime < this.holdThresholdMs && !this.p1KickHold.heavyTriggered) {
        this.p1KickLight = true;
      }
      this.p1KickHold.isHeld = false;
      this.p1KickHold.source = 'none';
    } else if (code === 'KeyK' && this.p2PunchHold.isHeld) {
      if (fireLightIfShort && now - this.p2PunchHold.startTime < this.holdThresholdMs && !this.p2PunchHold.heavyTriggered) {
        this.p2PunchLight = true;
      }
      this.p2PunchHold.isHeld = false;
      this.p2PunchHold.source = 'none';
    } else if (code === 'KeyL' && this.p2KickHold.isHeld) {
      if (fireLightIfShort && now - this.p2KickHold.startTime < this.holdThresholdMs && !this.p2KickHold.heavyTriggered) {
        this.p2KickLight = true;
      }
      this.p2KickHold.isHeld = false;
      this.p2KickHold.source = 'none';
    }
  }

  private setupListeners(): void {
    window.addEventListener('keydown', (e: KeyboardEvent) => {
      // Prevent browser scroll or quick search
      if (this.gameKeyCodes.has(e.code) || e.key === ';' || e.key === 'ArrowUp' || e.key === 'ArrowDown') {
        e.preventDefault();
      }

      // Prevent OS key-repeat from firing multiple attacks
      if (e.repeat) return;

      this.startAttackHold(e.code, 'keyboard');

      this.activeKeys.add(e.code);
      if (e.key === ';') {
        this.activeKeys.add('Semicolon');
      }
    });

    window.addEventListener('keyup', (e: KeyboardEvent) => {
      if (this.gameKeyCodes.has(e.code) || e.key === ';' || e.key === 'ArrowUp' || e.key === 'ArrowDown') {
        e.preventDefault();
      }

      this.releaseAttackHold(e.code, true);

      this.activeKeys.delete(e.code);
      if (e.key === ';') {
        this.activeKeys.delete('Semicolon');
      }
    });

    // Clear all inputs on blur, tab hide, page hide, or orientation change to prevent stuck inputs
    window.addEventListener('blur', () => {
      this.reset();
    });

    window.addEventListener('pagehide', () => {
      this.reset();
    });

    window.addEventListener('orientationchange', () => {
      this.reset();
    });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.reset();
      }
    });
  }

  /**
   * Set or release a virtual (touch) input mapped to a standard game key code.
   * Supports simultaneous multi-touch across both players and 350ms light/heavy attack holds.
   */
  public setVirtualKey(code: string, isDown: boolean): void {
    if (isDown) {
      if (!this.activeVirtualKeys.has(code)) {
        this.activeVirtualKeys.add(code);
        this.startAttackHold(code, 'touch');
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
  public cancelVirtualKey(code: string): void {
    if (this.activeVirtualKeys.has(code)) {
      this.activeVirtualKeys.delete(code);
      this.releaseAttackHold(code, false);
    }
  }

  /**
   * Clears all active virtual touch inputs without firing phantom attacks.
   */
  public clearVirtualInputs(): void {
    for (const code of Array.from(this.activeVirtualKeys)) {
      this.activeVirtualKeys.delete(code);
      this.releaseAttackHold(code, false);
    }
    if (this.p1PunchHold.source === 'touch') this.p1PunchHold = { startTime: 0, isHeld: false, heavyTriggered: false, source: 'none' };
    if (this.p1KickHold.source === 'touch') this.p1KickHold = { startTime: 0, isHeld: false, heavyTriggered: false, source: 'none' };
    if (this.p2PunchHold.source === 'touch') this.p2PunchHold = { startTime: 0, isHeld: false, heavyTriggered: false, source: 'none' };
    if (this.p2KickHold.source === 'touch') this.p2KickHold = { startTime: 0, isHeld: false, heavyTriggered: false, source: 'none' };
  }

  public isKeyDown(code: string): boolean {
    return this.activeKeys.has(code) || this.activeVirtualKeys.has(code);
  }

  public isKeyJustPressed(code: string): boolean {
    return this.isKeyDown(code) && !this.prevCombinedKeys.has(code);
  }

  public getPlayer1Actions(): PlayerActions {
    const now = performance.now();

    // Check ongoing holds reaching heavy threshold (350ms)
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

    const moveLeft = this.isKeyDown('KeyA');
    const moveRight = this.isKeyDown('KeyD');
    const jump = this.isKeyDown('KeyW');
    const crouch = this.isKeyDown('KeyS');
    const punch = this.isKeyDown('KeyF');
    const kick = this.isKeyDown('KeyG');
    const special = this.isKeyDown('KeyH');
    const block = this.isKeyDown('KeyR');

    const jumpTriggered = this.isKeyJustPressed('KeyW');
    const specialTriggered = this.isKeyJustPressed('KeyH');

    // Trigger states
    const punchLightTriggered = this.p1PunchLight;
    const punchHeavyTriggered = this.p1PunchHeavy;
    const kickLightTriggered = this.p1KickLight;
    const kickHeavyTriggered = this.p1KickHeavy;
    const punchTriggered = punchLightTriggered || punchHeavyTriggered;
    const kickTriggered = kickLightTriggered || kickHeavyTriggered;

    // Reset single-frame flags after consumption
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

  public getPlayer2Actions(): PlayerActions {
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

    const moveLeft = this.isKeyDown('ArrowLeft');
    const moveRight = this.isKeyDown('ArrowRight');
    const jump = this.isKeyDown('ArrowUp');
    const crouch = this.isKeyDown('ArrowDown');
    const punch = this.isKeyDown('KeyK');
    const kick = this.isKeyDown('KeyL');
    const special = this.isKeyDown('Semicolon') || this.isKeyDown('Quote');
    const block = this.isKeyDown('KeyO');

    const jumpTriggered = this.isKeyJustPressed('ArrowUp');
    const specialTriggered = this.isKeyJustPressed('Semicolon') || this.isKeyJustPressed('Quote');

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
  public getCareerActions(): {
    moveLeft: boolean;
    moveRight: boolean;
    moveUp: boolean;
    moveDown: boolean;
    jumpTriggered: boolean;
    punchTriggered: boolean;
    kickTriggered: boolean;
    backupTriggered: boolean;
  } {
    const moveLeft = this.isKeyDown('KeyA') || this.isKeyDown('ArrowLeft');
    const moveRight = this.isKeyDown('KeyD') || this.isKeyDown('ArrowRight');
    const moveUp = this.isKeyDown('KeyW') || this.isKeyDown('ArrowUp');
    const moveDown = this.isKeyDown('KeyS') || this.isKeyDown('ArrowDown');

    const jumpTriggered =
      this.isKeyJustPressed('Space') ||
      this.isKeyJustPressed('KeyX') ||
      this.isKeyJustPressed('KeyK');

    const punchTriggered =
      this.isKeyJustPressed('KeyF') ||
      this.isKeyJustPressed('KeyJ') ||
      this.isKeyJustPressed('KeyZ');

    const kickTriggered =
      this.isKeyJustPressed('KeyG') ||
      this.isKeyJustPressed('KeyL');

    const backupTriggered =
      this.isKeyJustPressed('KeyH') ||
      this.isKeyJustPressed('KeyC') ||
      this.isKeyJustPressed('KeyV') ||
      this.isKeyJustPressed('KeyE');

    // Clear queued versus hold flags so Career inputs don't leak into Versus later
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

  public update(): void {
    this.prevCombinedKeys = new Set([...this.activeKeys, ...this.activeVirtualKeys]);
  }

  public reset(): void {
    this.activeKeys.clear();
    this.activeVirtualKeys.clear();
    this.prevCombinedKeys.clear();
    this.p1PunchHold = { startTime: 0, isHeld: false, heavyTriggered: false, source: 'none' };
    this.p1KickHold = { startTime: 0, isHeld: false, heavyTriggered: false, source: 'none' };
    this.p2PunchHold = { startTime: 0, isHeld: false, heavyTriggered: false, source: 'none' };
    this.p2KickHold = { startTime: 0, isHeld: false, heavyTriggered: false, source: 'none' };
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
