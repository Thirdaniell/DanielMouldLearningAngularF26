import { computed, Service, signal } from '@angular/core';

@Service()
export class Loading {
  private request = signal(0);

  start(): void{
    this.request.update((n) => n+1);
  }

  stop(): void {
    this.request.update((n) => Math.max(0, n-1));
  }

  isLoading = computed(() => this.request() > 0);
}
