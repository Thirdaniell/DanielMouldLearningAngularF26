import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import {EditLock} from './services/edit-lock';
import {Loading} from './services/loading';

@Component({
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
  imports: [ RouterOutlet, RouterLinkActive, RouterLink],
})
export class App {
  protected loading = inject(Loading)
  protected lock = inject(EditLock);
  protected readonly title = signal('DanielMouldLearningAngularF26');
}
