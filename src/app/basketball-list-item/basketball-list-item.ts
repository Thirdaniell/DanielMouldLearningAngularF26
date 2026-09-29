import { Component, input } from '@angular/core';
import { Basketball } from '../shard/models/Basketball';

@Component({
  imports: [],
  selector: 'app-basketball-list-item',
  styleUrl: './basketball-list-item.css',
  templateUrl: './basketball-list-item.html',
})
export class BasketballListItem {
  Basketball = input.required<Basketball>();

}
