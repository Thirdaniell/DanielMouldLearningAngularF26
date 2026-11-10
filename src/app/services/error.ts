import { Service, signal } from '@angular/core';

@Service()
export class ErrorService {
  public message = signal<string | null>(null);

  show(text: string): void {
    this.message.set(text);
  }
  clear(): void {
    this.message.set(null);
  }
}
