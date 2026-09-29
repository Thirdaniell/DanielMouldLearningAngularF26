import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { basketball } from './shard/models/basketball';
import { BasketballList } from './basketball-list/basketball-list';
import { BasketballListItem } from './basketball-list-item/basketball-list-item';

@Component({
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
  imports: [BasketballList, BasketballListItem],
})
export class App {
  protected readonly title = signal('DanielMouldLearningAngularF26');

  protected basketballList: basketball[] = [
    {
      id: 1,
      teamName: 'Lakers',
      city: 'Los Angeles',
      yearCreated: 1946,
      hasWonChampionship: true,
      numOfPlayers: 15,
    },
    {
      id: 2,
      teamName: 'Celtics',
      city: 'Boston',
      yearCreated: 1946,
      hasWonChampionship: true,
      numOfPlayers: 15,
    },
    {
      id: 3,
      teamName: 'Bulls',
      city: 'Chicago',
      yearCreated: 1966,
      hasWonChampionship: true,
      numOfPlayers: 15,
    },
    {
      id: 4,
      teamName: 'Knicks',
      city: 'New York',
      yearCreated: 1946,
      hasWonChampionship: true,
      numOfPlayers: 15,
    },
    {
      id: 5,
      teamName: 'Spurs',
      city: 'San Antonio',
      yearCreated: 1967,
      hasWonChampionship: true,
      numOfPlayers: 15,
    },
    {
      id: 6,
      teamName: '76ers',
      city: 'Philadelphia',
      yearCreated: 1946,
      hasWonChampionship: true,
      numOfPlayers: 15,
    },
  ];

  protected toggleChampionshipsWon(basketball: basketball): void {
    basketball.hasWonChampionship = !basketball.hasWonChampionship;
  }
}
