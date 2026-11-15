import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'championship',
})
export class ChampionshipPipe implements PipeTransform {
  transform(trophy: boolean | null | undefined): string {
    if (trophy === true) {
      return 'Yes';
    } else if (trophy === false) {
      return 'No, still chasing it';
    }
    return 'Unknown';
  }
}
