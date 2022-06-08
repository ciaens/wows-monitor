import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons';
import { ClanInfoAppModel } from '@generated/models';
import { CwHistoryListService } from '@services/cw-history-list.service';
import { BaseService, routeParamInt } from '@stewie/framework';
import { combineLatest } from 'rxjs';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-history-clan',
  templateUrl: './history-clan.component.html',
  providers: [BaseService, CwHistoryListService]
})
export class HistoryClanComponent implements OnInit {


  faLeft = faArrowLeft;

  clan$ = this.route.data.pipe(map(d => d.clan as ClanInfoAppModel));

  constructor(
    public service: CwHistoryListService,
    public route: ActivatedRoute,
    private base: BaseService
  ) {
    routeParamInt(route, 'clanId').pipe(base.untilDestroy()).subscribe(clanId => service.form.clanId.setValue(clanId?.toString()));
    routeParamInt(route, 'seasonId').pipe(base.untilDestroy()).subscribe(seasonId => service.form.season.setValue(seasonId));
  }

  ngOnInit() {
    combineLatest([
      this.clan$,
      this.service.form.season.valueChanges
    ])
      .pipe(this.base.untilDestroy())
      .subscribe(([clan, seasonId]) => {
        if (seasonId) {
          this.base.router.navigate(['clanwars', clan.id, seasonId], { state: { skipHistory: true }, replaceUrl: true });
        } else {
          this.base.router.navigate(['clanwars', clan.id], { state: { skipHistory: true }, replaceUrl: true });
        }
      });
  }

  back() {
    history.back();
  }
}
