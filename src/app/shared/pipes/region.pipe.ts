import { Pipe, PipeTransform } from '@angular/core';
import { Region } from '@generated/enums';

@Pipe({
  name: 'region'
})
export class RegionPipe implements PipeTransform {
  transform(region: number): string {
    return Region[region];
  }
}
