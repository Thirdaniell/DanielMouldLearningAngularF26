import { Component, computed, inject, input, OnDestroy, OnInit } from '@angular/core';
import { Basketball } from '../services/basketball';
import { UpperCasePipe } from '@angular/common';
import { ChampionshipPipe } from '../pipes/championship-pipe';
import { SavedService } from '../services/saved';
import {MatButton} from "@angular/material/button";
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  imports: [UpperCasePipe, ChampionshipPipe, MatButton],
  selector: 'app-basketball-detail',
  styleUrl: './basketball-detail.css',
  templateUrl: './basketball-detail.html',
})
export class BasketballDetail implements OnInit, OnDestroy {
  basketballId = input.required<string>();

  private openAt = 0;
  private teamName = '';
  private saved = inject(SavedService);
  private snackBar = inject(MatSnackBar);
  ngOnInit(): void {
    const team = this.service.basketballList().find((t) => t.id === this.basketballId());
    this.teamName = team ? team.teamName : 'unknown team';
    this.openAt = Date.now();
    console.log(`[lifecycle] opened: ${this.teamName}`);
  }
  ngOnDestroy(): void {
    const seconds = Math.round((Date.now() - this.openAt) / 1000);
    console.log(`[lifecycle] closed: ${this.teamName} after ${seconds} seconds`);
  }

  private service = inject(Basketball);

  basketballDetail = computed(() =>
    this.service.basketballList().find((b) => b.id === this.basketballId()),
  );

  protected toggleSaved(): void {
    this.saved.toggle(this.basketballId());
    this.snackBar.open(this.isSaved() ? 'Team saved' : 'Team unsaved', 'OK', { duration: 3000 });
  }

  protected isSaved(): boolean {
    return this.saved.isSaved(this.basketballId());
  }
}
