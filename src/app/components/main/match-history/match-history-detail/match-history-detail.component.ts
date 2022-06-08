import { Component, OnDestroy } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MatchAppModel } from '@generated/models/match-app-model';
import { TopbarTitleService } from '@services/topbar-title.service';
import { BaseService } from '@stewie/framework';
import { map } from 'rxjs/operators';

@Component({
  templateUrl: './match-history-detail.component.html',
  providers: [BaseService]
})
export class MatchHistoryDetailComponent implements OnDestroy {

  matchInfo = this.route.data.pipe(map(data => data.match as MatchAppModel));

  constructor(private route: ActivatedRoute,
              private topbarTitleService: TopbarTitleService,
              private base: BaseService) {

    this.matchInfo.pipe(this.base.untilDestroy()).subscribe(match => topbarTitleService.setMatch(match));
  }

  ngOnDestroy() {
    this.topbarTitleService.setMatch(null);
  }
}
