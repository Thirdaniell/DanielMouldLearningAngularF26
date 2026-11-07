  import { computed, effect, inject, Service, signal } from '@angular/core';
import { basketball } from '../shard/models/basketball';
  import { BBALL_CONFIG } from '../shard/config/basketball-config';


@Service()
export class Basketball {
  private config = inject(BBALL_CONFIG);
  private team = signal<basketball[]>([
    {
      id: '1',
      teamName: 'Lakers',
      city: 'Los Angeles',
      yearCreated: 1946,
      hasWonChampionship: true,
      numOfPlayers: 15,
    },
    {
      id: '2',
      teamName: 'Celtics',
      city: 'Boston',
      yearCreated: 1946,
      hasWonChampionship: true,
      numOfPlayers: 15,
    },
    {
      id: '3',
      teamName: 'Bulls',
      city: 'Chicago',
      yearCreated: 1966,
      hasWonChampionship: true,
      numOfPlayers: 15,
    },
    {
      id: '4',
      teamName: 'Knicks',
      city: 'New York',
      yearCreated: 1946,
      hasWonChampionship: true,
      numOfPlayers: 15,
    },
    {
      id: '5',
      teamName: 'Spurs',
      city: 'San Antonio',
      yearCreated: 1967,
      hasWonChampionship: true,
      numOfPlayers: 15,
    },
    {
      id: '6',
      teamName: '76ers',
      city: 'Philadelphia',
      yearCreated: 1946,
      hasWonChampionship: true,
      numOfPlayers: 15,
    },
  ]);
  //read only
  basketballList = this.team.asReadonly();

  constructor() {
    effect(() => {
      console.log('Number of teams:', this.basketballList().length);
    });
  }

  filterYear = computed(() => this.basketballList().filter((team) => team.yearCreated > this.config.minYearCreated));
  filterCount = computed(() => this.filterYear().length);
  addTeam(newTeam: basketball): void {
    this.team.update((list) => [...list, newTeam]);
  }

  removeTeam(id: string): void {
    this.team.update((list) => list.filter((team) => team.id !== id));
  }

  updateTeam(editedTeam: basketball):void {
    this.team.update((team) => team.map(team => team.id === editedTeam.id ? editedTeam : team))
  }
}

