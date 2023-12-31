import { Pipe, PipeTransform } from '@angular/core';
import { Region } from '@generated/enums/region';

@Pipe({
  name: 'wowsNumbers',
  standalone: true
})
export class WowsNumbersPipe implements PipeTransform {

  transform(region: Region): string {
    switch (region) {
      case Region.EU:
        return 'https://wows-numbers.com/';
      case Region.NA:
        return 'https://na.wows-numbers.com/';
      case Region.RU:
        return 'https://ru.wows-numbers.com/';
      case Region.APAC:
        return 'https://asia.wows-numbers.com/';
      default:
        return '';
    }
  }
}
