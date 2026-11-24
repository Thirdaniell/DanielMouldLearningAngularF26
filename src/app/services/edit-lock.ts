import { Service, signal,effect } from '@angular/core';

@Service()
export class EditLock {
  private storageKey = 'basketball-app.editLocked';
  guardEnabled = signal(this.load());
  toggle(): void {
    this.guardEnabled.update((v) => !v);
  }
  private load(): boolean {
    try {
      return JSON.parse(localStorage.getItem(this.storageKey) ?? 'true');
    } catch {
      return true;
    }
  }

  constructor() {
    effect(() => {
      try {
        localStorage.setItem(this.storageKey, JSON.stringify(this.guardEnabled()));
      } catch {
        //app will still be working even if saving fails.
      }
    })
  }
}
