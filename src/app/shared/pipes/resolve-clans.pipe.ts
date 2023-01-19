import { Pipe, PipeTransform } from '@angular/core';
import { CWClanSearchAppModel } from '@generated/models';
import { ClansApiService } from '@generated/services';
import { Observable, of } from 'rxjs';

@Pipe({
  name: 'resolveClans'
})
export class ResolveClansPipe implements PipeTransform {

  constructor(private clansService: ClansApiService) {
  }

  transform(arr: number[]): Observable<CWClanSearchAppModel[]> {
    if (!arr || arr.length === 0) {
      return of([]);
    }
    return this.clansService.resolveIds({ ids: arr.join(',') });
  }
}
