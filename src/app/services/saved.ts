import { Service,effect,signal } from '@angular/core';

@Service()
export class SavedService {
  private storageKey = 'basketball-app.saved';
  private ids = signal<string[]>(this.load());
  savedIds = this.ids.asReadonly();

  private load(): string[] {
    try {
      return JSON.parse(localStorage.getItem(this.storageKey) ?? '[]');
    } catch {
      return [];
    }
  }

  toggle(id: string): void {
    this.ids.update((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]));
  }
  isSaved(id: string): boolean {
    return this.ids().includes(id);
  }

  constructor() {
    effect(() => {
      try {
        localStorage.setItem(this.storageKey, JSON.stringify(this.ids()));
      } catch {
        //app will still be working even if saving fails.
      }
    });
  }
}
