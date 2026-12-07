import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { BasketballListItem } from '../basketball-list-item/basketball-list-item';
import { Basketball } from '../services/basketball';
import {basketballEvent} from "../shard/models/basketball-event";
import { DecimalPipe } from '@angular/common';
import { Highlight} from '../directives/highlight';
import { MatProgressBar } from '@angular/material/progress-bar';
import { MatButton } from '@angular/material/button';
import { MatPaginator,PageEvent } from '@angular/material/paginator';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  imports: [BasketballListItem, DecimalPipe, Highlight, MatProgressBar, MatButton, MatPaginator],
  selector: 'app-basketball-list',
  styleUrl: './basketball-list.css',
  templateUrl: './basketball-list.html',
})
export class BasketballList implements OnInit {
  ngOnInit(): void {
    console.log('Basketball List is ready');
  }

  private basketballService = inject(Basketball);
  private snackBar = inject(MatSnackBar);
  protected basketballList = this.basketballService.basketballList;

  protected filterYear = this.basketballService.filterYear;
  protected filterCount = this.basketballService.filterCount;

  protected pageIndex = signal(0);
  protected pageSize = signal(5);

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
    this.snackBar.open('Team added', 'OK', { duration: 3000 });
  }

  protected onBasketballEvent(event: basketballEvent) {
    if (event.action === 'removed') {
      this.basketballService.removeTeam(event.id);
      this.snackBar.open('Team removed', 'OK', { duration: 3000 });
    }
  }

  protected pagedTeams = computed(() => {
    const start = this.pageIndex() * this.pageSize();
    return this.basketballList().slice(start, start + this.pageSize());
  });

  protected onPage(e: PageEvent): void {
    this.pageIndex.set(e.pageIndex);
    this.pageSize.set(e.pageSize);
  }
}
