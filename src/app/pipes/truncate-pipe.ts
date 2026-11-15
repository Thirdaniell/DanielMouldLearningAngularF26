import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'truncate',
})
export class TruncatePipe implements PipeTransform {
  transform(text: string | null | undefined, max = 10): string {
    if (!text) {
      return '';
    }
    if (text.length <= max) {
      return text;
    }
    return text.slice(0, max) + '…';
  }
}
