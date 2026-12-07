import { Component, inject, OnInit } from '@angular/core';
import { BasketballListItem } from '../basketball-list-item/basketball-list-item';
import { Basketball } from '../services/basketball';
import {basketballEvent} from "../shard/models/basketball-event";
import { DecimalPipe } from '@angular/common';
import { Highlight} from '../directives/highlight';
import { MatProgressBar } from '@angular/material/progress-bar';
import { MatButton } from '@angular/material/button';

@Component({
  imports: [BasketballListItem, DecimalPipe, Highlight, MatProgressBar, MatButton],
  selector: 'app-basketball-list',
  styleUrl: './basketball-list.css',
  templateUrl: './basketball-list.html',
})
export class BasketballList implements OnInit {
  ngOnInit(): void {
    console.log('Basketball List is ready');
  }

  private basketballService = inject(Basketball);
  protected basketballList = this.basketballService.basketballList;

  protected filterYear = this.basketballService.filterYear;
  protected filterCount = this.basketballService.filterCount;

  loading = this.basketballService.loading;
  error = this.basketballService.error;

  protected addTestTeam(): void {
    this.basketballService.addTeam({
      id: crypto.randomUUID(),
      teamName: 'Warriors',
      city: 'Golden State',
      yearCreated: 1970,
      hasWonChampionship: true,
      numOfPlayers: 15,
    });
  }

  protected onBasketballEvent(event: basketballEvent) {
    if (event.action === 'removed') {
      this.basketballService.removeTeam(event.id);
    }
  }
}
