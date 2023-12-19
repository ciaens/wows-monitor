import { Component, OnDestroy } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { MatchAppModel } from '@generated/models/match-app-model';
import { TopbarTitleService } from '@services/topbar-title.service';
import { map } from 'rxjs/operators';

@Component({
  templateUrl: './match-history-detail.component.html'
})
export class MatchHistoryDetailComponent implements OnDestroy {

  matchInfo = this.route.data.pipe(map(data => data['match'] as MatchAppModel));

  constructor(private route: ActivatedRoute,
              private topbarTitleService: TopbarTitleService) {

    this.matchInfo.pipe(takeUntilDestroyed()).subscribe(match => topbarTitleService.setMatch(match));
  }

  ngOnDestroy() {
    this.topbarTitleService.setMatch(null);
  }
}
