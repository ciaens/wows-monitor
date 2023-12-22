import { Component, inject, OnDestroy } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { MatchAppModel } from '@generated/models/match-app-model';
import { TopbarTitleService } from '@services/topbar-title.service';
import { filterNotNull } from '@stewie/framework';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

function getRouteData<T>(key: string): Observable<NonNullable<T>> {
  const route = inject(ActivatedRoute);
  return route.data.pipe(map(data => data[key] as T), filterNotNull());
}

@Component({
  templateUrl: './match-history-detail.component.html'
})
export class MatchHistoryDetailComponent implements OnDestroy {

  private readonly topbarTitleService = inject(TopbarTitleService);

  matchInfo$ = getRouteData<MatchAppModel>('match');

  constructor() {
    this.matchInfo$.pipe(takeUntilDestroyed()).subscribe(match => this.topbarTitleService.setMatch(match));
  }

  ngOnDestroy() {
    this.topbarTitleService.setMatch(null);
  }
}
