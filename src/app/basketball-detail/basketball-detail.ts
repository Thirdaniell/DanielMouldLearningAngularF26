import { Component, computed, inject, input } from '@angular/core';
import { Basketball } from '../services/basketball';

@Component({
  imports: [],
  selector: 'app-basketball-detail',
  styleUrl: './basketball-detail.css',
  templateUrl: './basketball-detail.html',
})


export class BasketballDetail {
  basketballId = input.required<number>;

  private service = inject(Basketball);

  basketballDetail = computed(() => this.service.basketballList().find(b => b.id === Number(this.basketballId)))

  protected readonly Basketball = Basketball;
}
