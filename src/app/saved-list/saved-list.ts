import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Basketball } from '../services/basketball';
import { SavedService } from '../services/saved';

@Component({
  imports: [RouterLink],
  selector: 'app-saved-list',
  styleUrl: './saved-list.css',
  templateUrl: './saved-list.html',
})
export class SavedList {
  private service = inject(Basketball);
  private save = inject(SavedService);

  protected savedTeams = computed(() =>
    this.service.basketballList().filter((c) => this.save.savedIds().includes(c.id))
  );
}
