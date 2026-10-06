import { Component, signal } from '@angular/core';
import { BasketballList } from './basketball-list/basketball-list';
import { BasketballListItem } from './basketball-list-item/basketball-list-item';

@Component({
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
  imports: [BasketballList],
})
export class App {
  protected readonly title = signal('DanielMouldLearningAngularF26');
}
