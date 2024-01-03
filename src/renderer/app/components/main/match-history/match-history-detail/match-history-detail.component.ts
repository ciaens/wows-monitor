import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, OnDestroy } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatchAppModel } from '@generated/models/match-app-model';
import { TopbarTitleService } from '@services/topbar-title.service';
import { getRouteData } from '../../../../rxjs-helpers';
import { MonitorDisplayComponent } from '../../monitor/monitor-display/monitor-display.component';


@Component({
  templateUrl: './match-history-detail.component.html',
  standalone: true,
  imports: [
    MonitorDisplayComponent,
    AsyncPipe
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MatchHistoryDetailComponent implements OnDestroy {

  private readonly topbarTitleService = inject(TopbarTitleService);

  protected readonly matchInfo$ = getRouteData<MatchAppModel>('match');

  constructor() {
    this.matchInfo$.pipe(takeUntilDestroyed()).subscribe(match => this.topbarTitleService.setMatch(match));
  }

  ngOnDestroy() {
    this.topbarTitleService.setMatch(null);
  }
}
