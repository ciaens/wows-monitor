import { Component } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons';
import { ClanInfoAppModel } from '@generated/models';
import { CwHistoryListService } from '@services/cw-history-list.service';
import { routeParamInt } from '@stewie/framework';
import { combineLatest } from 'rxjs';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-history-clan',
  templateUrl: './history-clan.component.html',
  providers: [CwHistoryListService]
})
export class HistoryClanComponent {


  faLeft = faArrowLeft;

  clan$ = this.route.data.pipe(map(d => d['clan'] as ClanInfoAppModel));

  constructor(
    public service: CwHistoryListService,
    public route: ActivatedRoute,
    private router: Router
  ) {
    routeParamInt(route, 'clanId').pipe(takeUntilDestroyed()).subscribe(clanId => service.form.clanId.setValue(clanId?.toString()));
    routeParamInt(route, 'seasonId').pipe(takeUntilDestroyed()).subscribe(seasonId => service.form.season.setValue(seasonId));

    combineLatest([
      this.clan$,
      this.service.form.season.valueChanges
    ])
      .pipe(takeUntilDestroyed())
      .subscribe(([clan, seasonId]) => {
        if (seasonId) {
          this.router.navigate(['clanwars', clan.id, seasonId], { state: { skipHistory: true }, replaceUrl: true });
        } else {
          this.router.navigate(['clanwars', clan.id], { state: { skipHistory: true }, replaceUrl: true });
        }
      });
  }

  back() {
    history.back();
  }
}
