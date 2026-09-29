import { Component, input } from '@angular/core';
import { basketball } from '../shard/models/basketball';

@Component({
  imports: [],
  selector: 'app-basketball-list-item',
  styleUrl: './basketball-list-item.css',
  templateUrl: './basketball-list-item.html',
})
export class BasketballListItem {
  Basketball = input.required<basketball>();

}
