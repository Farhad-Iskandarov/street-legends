import { InputManager } from '../game/InputManager';

interface ActivePointerBinding {
  code: string;
  button: HTMLElement;
}

/**
 * Multi-touch virtual gamepad controller for local 2-player mobile gameplay.
 * Maps Pointer Events (by pointerId) for Player 1 and Player 2 touch pads directly
 * into InputManager's virtual key layer, supporting simultaneous touches, attack holds,
 * and automatic stuck-input clearing on cancel, rotation, resize, blur, or hide.
 */
export class TouchControls {
  private input: InputManager;
  private container: HTMLElement | null;
  private activePointers: Map<number, ActivePointerBinding> = new Map();

  constructor(input: InputManager) {
    this.input = input;
    this.container = typeof document !== 'undefined' ? document.getElementById('touch-controls-layer') : null;
    this.init();
  }

  private init(): void {
    if (!this.container || typeof window === 'undefined') return;

    const buttons = this.container.querySelectorAll<HTMLElement>('.touch-btn[data-key]');
    buttons.forEach((btn) => {
      const code = btn.dataset.key;
      if (!code) return;

      btn.addEventListener('contextmenu', (e) => e.preventDefault());

      btn.addEventListener('pointerdown', (e: PointerEvent) => {
        e.preventDefault();
        e.stopPropagation();

        // Capture pointer so holds remain reliable even if finger drifts slightly
        try {
          btn.setPointerCapture(e.pointerId);
        } catch {
          // Ignore if synthetic event without active pointerId
        }

        // Release previous binding for same pointerId if any
        if (this.activePointers.has(e.pointerId)) {
          this.releasePointer(e.pointerId, true);
        }

        this.activePointers.set(e.pointerId, { code, button: btn });
        btn.classList.add('pressed');
        this.input.setVirtualKey(code, true);
      });

      const handleUp = (e: PointerEvent) => {
        if (!this.activePointers.has(e.pointerId)) return;
        e.preventDefault();
        e.stopPropagation();
        this.releasePointer(e.pointerId, false);
      };

      const handleCancel = (e: PointerEvent) => {
        if (!this.activePointers.has(e.pointerId)) return;
        e.preventDefault();
        e.stopPropagation();
        this.releasePointer(e.pointerId, true);
      };

      btn.addEventListener('pointerup', handleUp);
      btn.addEventListener('pointercancel', handleCancel);
      btn.addEventListener('lostpointercapture', handleCancel);
    });

    // Global safety listeners to guarantee no touch input ever gets stuck
    window.addEventListener('blur', () => this.clearAllTouches());
    window.addEventListener('pagehide', () => this.clearAllTouches());
    window.addEventListener('orientationchange', () => this.clearAllTouches());
    window.addEventListener('resize', () => this.clearAllTouches());
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.clearAllTouches();
      }
    });
  }

  private releasePointer(pointerId: number, cancelled: boolean): void {
    const binding = this.activePointers.get(pointerId);
    if (!binding) return;

    this.activePointers.delete(pointerId);

    // Check if any other pointer is still pressing the same button or key code
    let buttonStillPressed = false;
    let codeStillPressed = false;
    for (const active of this.activePointers.values()) {
      if (active.button === binding.button) buttonStillPressed = true;
      if (active.code === binding.code) codeStillPressed = true;
    }

    if (!buttonStillPressed) {
      binding.button.classList.remove('pressed');
    }

    if (!codeStillPressed) {
      if (cancelled) {
        this.input.cancelVirtualKey(binding.code);
      } else {
        this.input.setVirtualKey(binding.code, false);
      }
    }
  }

  public clearAllTouches(): void {
    for (const binding of this.activePointers.values()) {
      binding.button.classList.remove('pressed');
    }
    this.activePointers.clear();
    this.input.clearVirtualInputs();
  }

  public setVisible(visible: boolean): void {
    if (!this.container) return;
    this.container.classList.toggle('hidden', !visible);
    if (!visible) {
      this.clearAllTouches();
    }
  }
}
