import { Component, inject } from '@angular/core';
import { BasketballListItem } from '../basketball-list-item/basketball-list-item';
import { Basketball } from '../services/basketball';

@Component({
  imports: [BasketballListItem],
  selector: 'app-basketball-list',
  styleUrl: './basketball-list.css',
  templateUrl: './basketball-list.html',
})
export class BasketballList {
  private basketballService = inject(Basketball);
  protected basketballList = this.basketballService.basketballList;

  protected filterYear = this.basketballService.filterYear;

  protected addTestTeam(): void {
    this.basketballService.addTeam({id: 7, teamName: 'Warriors', city: 'Golden State', yearCreated: 1946, hasWonChampionship: true, numOfPlayers: 15,})
  }
}
