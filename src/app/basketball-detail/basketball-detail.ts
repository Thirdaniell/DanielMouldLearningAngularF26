import { Component, computed, inject, input } from '@angular/core';
import { Basketball } from '../services/basketball';
import { UpperCasePipe } from '@angular/common';
import { ChampionshipPipe } from '../pipes/championship-pipe';

@Component({
  imports: [UpperCasePipe, ChampionshipPipe],
  selector: 'app-basketball-detail',
  styleUrl: './basketball-detail.css',
  templateUrl: './basketball-detail.html',
})
export class BasketballDetail {
  basketballId = input.required<string>();

  private service = inject(Basketball);

  basketballDetail = computed(() =>
    this.service.basketballList().find((b) => b.id === this.basketballId()),
  );
}
