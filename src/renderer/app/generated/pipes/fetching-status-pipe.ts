import { Pipe, PipeTransform } from '@angular/core';
import { getEnumValueLabel } from '@stewie/framework';
import { FetchingStatus } from '../enums';

@Pipe({
  name: 'fetchingStatus',
  standalone: true
})
export class FetchingStatusPipe implements PipeTransform {

  transform(value: FetchingStatus | undefined | null): string {
    return value != undefined ? getEnumValueLabel(value, () => FetchingStatus, 'enums.', false) : ''
  }
}

