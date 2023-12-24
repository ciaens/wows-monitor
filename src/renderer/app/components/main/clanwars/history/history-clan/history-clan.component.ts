import { AsyncPipe, NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons';
import { ClanInfoAppModel } from '@generated/models';
import { TranslateModule } from '@ngx-translate/core';
import { CwHistoryListService, IS_CLAN_HISTORY_DETAIL } from '@services/cw-history-list.service';
import { LastUrlService, routeParamInt, SanitizeCssPipe } from '@stewie/framework';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { PaginatorModule } from 'primeng/paginator';
import { SkeletonModule } from 'primeng/skeleton';
import { combineLatest } from 'rxjs';
import { getRouteData } from '../../../../../rxjs-helpers';
import { GeneralFilterComponent } from '../../general-filter/general-filter.component';
import { MatchItemComponent } from '../../match-item/match-item.component';
import { ClanratingInfoComponent } from './clanrating-info/clanrating-info.component';

@Component({
  selector: 'app-history-clan',
  templateUrl: './history-clan.component.html',
  providers: [CwHistoryListService, { provide: IS_CLAN_HISTORY_DETAIL, useValue: true }],
  standalone: true,
  imports: [
    AsyncPipe,
    CardModule,
    FaIconComponent,
    TranslateModule,
    SanitizeCssPipe,
    ButtonModule,
    GeneralFilterComponent,
    PaginatorModule,
    SkeletonModule,
    NgTemplateOutlet,
    MatchItemComponent,
    ClanratingInfoComponent,
    RouterLink
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HistoryClanComponent {

  protected readonly router = inject(Router);
  protected readonly listService = inject(CwHistoryListService);
  protected readonly clan$ = getRouteData<ClanInfoAppModel>('clan');
  protected readonly faLeft = faArrowLeft;

  constructor(
    public route: ActivatedRoute
  ) {
    console.log(history.state);
    routeParamInt(route, 'clanId').pipe(takeUntilDestroyed()).subscribe(clanId => this.listService.form.clanId.setValue(clanId?.toString()));
    routeParamInt(route, 'seasonId').pipe(takeUntilDestroyed()).subscribe(seasonId => this.listService.form.season.setValue(seasonId));

    combineLatest([
      this.clan$,
      this.listService.form.season.valueChanges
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
