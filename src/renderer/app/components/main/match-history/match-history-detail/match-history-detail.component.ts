import { Component, inject, OnDestroy } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatchAppModel } from '@generated/models/match-app-model';
import { TopbarTitleService } from '@services/topbar-title.service';
import { getRouteData } from '../../../../rxjs-helpers';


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
