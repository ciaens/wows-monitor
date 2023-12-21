import { Pipe, PipeTransform } from '@angular/core';
import { MatchGroup } from '@generated/enums/match-group';

@Pipe({
  name: 'matchGroup',
  standalone: true
})
export class MatchGroupPipe implements PipeTransform {

  //TODO: WOrk on this
  transform(matchGroup: MatchGroup): string {
    return 'monitor.matchGroup.' + matchGroup.toString();
  }
}
