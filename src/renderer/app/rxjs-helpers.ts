import { inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { filterNotNull } from '@stewie/framework/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export function getRouteData<T>(key: string): Observable<NonNullable<T>> {
  const route = inject(ActivatedRoute);
  return route.data.pipe(map(data => data[key] as T), filterNotNull());
}
