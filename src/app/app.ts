import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
  imports: [ RouterOutlet, RouterLinkActive, RouterLink],
})
export class App {
  protected readonly title = signal('DanielMouldLearningAngularF26');
}
