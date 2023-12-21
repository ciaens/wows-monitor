import { Pipe, PipeTransform } from '@angular/core';
import { MatchGroup } from '@generated/enums/match-group';

@Pipe({
  name: 'matchGroupEquals',
  standalone: true
})
export class MatchGroupEqualsPipe implements PipeTransform {

  transform(value: MatchGroup, match: string): boolean {
    const check = value as any as string;
    return check === match;
  }

}
