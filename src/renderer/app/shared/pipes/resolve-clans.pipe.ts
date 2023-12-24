import { inject, Pipe, PipeTransform } from '@angular/core';
import { CWClanSearchAppModel } from '@generated/models';
import { ClansApiService } from '@generated/services';
import { Observable, of } from 'rxjs';

@Pipe({
  name: 'resolveClans',
  standalone: true
})
export class ResolveClansPipe implements PipeTransform {

  private readonly clansApi = inject(ClansApiService)

  transform(arr: number[]): Observable<CWClanSearchAppModel[]> {
    if (!arr || arr.length === 0) {
      return of([]);
    }
    return this.clansApi.resolveIds({ ids: arr.join(',') });
  }
}
