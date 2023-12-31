import { Pipe, PipeTransform } from '@angular/core';
import { Region } from '@generated/enums';

@Pipe({
  name: 'wowsKarma',
  standalone: true
})
export class WowsKarmaPipe implements PipeTransform {

  transform(region: Region): string {
    switch (region) {
      case Region.EU:
        return 'https://wows-karma.com/';
      case Region.NA:
        return 'https://na.wows-karma.com/';
      case Region.RU:
        return 'https://ru.wows-karma.com/';
      case Region.APAC:
        return 'https://asia.wows-karma.com/';
      default:
        return '';
    }
  }
}
