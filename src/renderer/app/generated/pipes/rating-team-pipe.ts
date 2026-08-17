import { Pipe, PipeTransform } from '@angular/core';
import { getEnumValueLabel } from '@shared/framework-compat';
import { RatingTeam } from '../enums';

@Pipe({
  name: 'ratingTeam',
  standalone: true
})
export class RatingTeamPipe implements PipeTransform {

  transform(value: RatingTeam | undefined | null): string {
    return value != undefined ? getEnumValueLabel(value, () => RatingTeam, 'enums.', false) : ''
  }
}

