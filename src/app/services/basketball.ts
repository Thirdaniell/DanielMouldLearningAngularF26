import { computed, effect, inject, Service, signal } from '@angular/core';
import { basketball } from '../shard/models/basketball';
import { BBALL_CONFIG } from '../shard/config/basketball-config';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs';
import { BasketballApiResponse } from '../shard/models/basketball-api';

@Service()
export class Basketball {
  private http = inject(HttpClient);
  private config = inject(BBALL_CONFIG);
  private team = signal<basketball[]>([]);
  //read only
  basketballList = this.team.asReadonly();
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);

  constructor() {
    this.load();
    effect(() => {
      console.log('Number of teams:', this.basketballList().length);
    });
  }

  load(): void {
    this.loading.set(true);
    this.error.set(null);


    this.http
      .get<BasketballApiResponse>(`${this.config.apiBaseUrl}/search_all_teams.php`, {
        params: { l: 'NBA' },
      })
      .pipe(
        map((res) =>
          res.teams.map((t) => ({
            id: t.idTeam,
            teamName: t.strTeam,
            city: t.strLocation,
            yearCreated: Number(t.intFormedYear),
            hasWonChampionship: false,
            numOfPlayers: 15,
          })),
        ),
      )
      .subscribe({
        next: (list) => {
          this.team.set(list);
          this.loading.set(false);
        },
        error: () => {
          this.error.set('Could not load teams')
          this.loading.set(false)
        }
      });
  }

  filterYear = computed(() =>
    this.basketballList().filter((team) => team.yearCreated > this.config.minYearCreated),
  );
  filterCount = computed(() => this.filterYear().length);
  addTeam(newTeam: basketball): void {
    this.team.update((list) => [...list, newTeam]);
  }

  removeTeam(id: string): void {
    this.team.update((list) => list.filter((team) => team.id !== id));
  }

  updateTeam(editedTeam: basketball): void {
    this.team.update((team) => team.map((team) => (team.id === editedTeam.id ? editedTeam : team)));
  }
}

