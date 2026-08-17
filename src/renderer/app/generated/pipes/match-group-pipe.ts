import { Pipe, PipeTransform } from '@angular/core';
import { getEnumValueLabel } from '@shared/framework-compat';
import { MatchGroup } from '../enums';

@Pipe({
  name: 'matchGroup',
  standalone: true
})
export class MatchGroupPipe implements PipeTransform {

  transform(value: MatchGroup | undefined | null): string {
    return value != undefined ? getEnumValueLabel(value, () => MatchGroup, 'enums.', false) : ''
  }
}

