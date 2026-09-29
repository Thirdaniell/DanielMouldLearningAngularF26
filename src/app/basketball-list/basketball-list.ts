import { Component } from '@angular/core';
import { basketball } from '../shard/models/basketball';
import { BasketballListItem } from '../basketball-list-item/basketball-list-item';

@Component({
  imports: [BasketballListItem],
  selector: 'app-basketball-list',
  styleUrl: './basketball-list.css',
  templateUrl: './basketball-list.html',
})
export class BasketballList {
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
}
