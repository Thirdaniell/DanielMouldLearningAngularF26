import { computed, effect, inject, Injectable, signal } from '@angular/core';
import { basketball } from '../shard/models/basketball';
import { BBALL_CONFIG } from '../shard/config/basketball-config';

@Injectable()
export class MockBasketball {
  private config = inject(BBALL_CONFIG);
  private team = signal<basketball[]>([
    {
      id: '1',
      teamName: 'Mock Team 1',
      city: 'FakeVille',
      yearCreated: 1976,
      hasWonChampionship: true,
      numOfPlayers: 0,
    },
    {
      id: '2',
      teamName: 'diguiser',
      city: 'Reel City',
      yearCreated: 1940,
      hasWonChampionship: true,
      numOfPlayers: 42,
    },
    {
      id: '3',
      teamName: 'Buprince charels',
      city: 'Lost Town',
      yearCreated: 1967,
      hasWonChampionship: true,
      numOfPlayers: 15,
    },
    {
      id: '4',
      teamName: 'SKnickers',
      city: 'New Mars Bar',
      yearCreated: 1946,
      hasWonChampionship: true,
      numOfPlayers: 20,
    },
    {
      id: '5',
      teamName: 'Spazzers',
      city: 'Wild Nation',
      yearCreated: 1999,
      hasWonChampionship: true,
      numOfPlayers: 1,
    },
    {
      id: '6',
      teamName: '6_7ers',
      city: 'Dill Phil',
      yearCreated: 1930,
      hasWonChampionship: true,
      numOfPlayers: 69,
    },
  ]);
  //read only
  basketballList = this.team.asReadonly();

  constructor() {
    effect(() => {
      console.log('Number of teams:', this.basketballList().length);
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
    this.team.update((list) => list.map((team) => (team.id === editedTeam.id ? editedTeam : team)));
  }
}
