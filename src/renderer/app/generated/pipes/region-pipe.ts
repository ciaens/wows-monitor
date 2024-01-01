import { Pipe, PipeTransform } from '@angular/core';
import { getEnumValueLabel } from '@stewie/framework';
import { Region } from '../enums';

@Pipe({
  name: 'region',
  standalone: true
})
export class RegionPipe implements PipeTransform {

  transform(value: Region | undefined | null): string {
    return value != undefined ? getEnumValueLabel(value, () => Region, 'enums.', false) : ''
  }
}

