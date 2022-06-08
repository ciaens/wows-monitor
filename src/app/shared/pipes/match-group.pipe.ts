import { Pipe, PipeTransform } from '@angular/core';
import { MatchGroup } from '@generated/models/match-group';

@Pipe({
  name: 'matchGroup'
})
export class MatchGroupPipe implements PipeTransform {

  transform(matchGroup: MatchGroup): string {
    return 'monitor.matchGroup.' + matchGroup.toString();
  }
}
