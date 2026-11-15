import { Component, input, output } from '@angular/core';
import { basketball } from '../shard/models/basketball';
import { basketballEvent } from '../shard/models/basketball-event';
import {BasketballList} from '../basketball-list/basketball-list';
import {RouterLink} from '@angular/router';
import { SlicePipe } from '@angular/common';
import { ChampionshipPipe } from '../pipes/championship-pipe';
import { TruncatePipe } from '../pipes/truncate-pipe';

@Component({
  imports: [RouterLink, SlicePipe, ChampionshipPipe, TruncatePipe],
  selector: 'app-basketball-list-item',
  styleUrl: './basketball-list-item.css',
  templateUrl: './basketball-list-item.html',
})
export class BasketballListItem {
  Basketball = input.required<basketball>();
  basketballEvent = output<basketballEvent>();
  protected readonly output = output;

  open() {
    this.basketballEvent.emit({ id: this.Basketball().id, action: 'opened' });
  }

  favourite() {
    this.basketballEvent.emit({ id: this.Basketball().id, action: 'favourited' });
  }

  remove(event: MouseEvent) {
    event.stopPropagation();
    this.basketballEvent.emit({ id: this.Basketball().id, action: 'removed' });
  }

  protected readonly BasketballList = BasketballList;
}
