import { ClanLeague } from '../enums';
import { Pipe, PipeTransform } from '@angular/core';
import { getEnumValueLabel } from '@stewie/framework';
@Pipe({
  name: 'clanLeague',
  standalone: true
})
export class ClanLeaguePipe implements PipeTransform {

  transform(value: ClanLeague | undefined | null): string {
    return value != undefined ? getEnumValueLabel(value, () => ClanLeague, 'enums.', false) : ''
  }
}

