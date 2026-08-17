import { ChangeDetectionStrategy, Component, computed } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { StatBaseComponent } from '@components/main/monitor/player/stat-base/stat-base.component';
import { faHeart } from '@fortawesome/free-solid-svg-icons/faHeart';
import { TranslocoPipe } from '@jsverse/transloco';
import { filterNotNull, SanitizeCssPipe } from '@stewie/framework/common';
import { TooltipModule } from 'primeng/tooltip';
import { combineLatest } from 'rxjs';
import { map, shareReplay, startWith } from 'rxjs/operators';
import { ValueLabelComponent } from '../../value-label/value-label.component';

@Component({
  selector: 'stat-karma',
  templateUrl: './stat-karma.component.html',
  standalone: true,
  imports: [
    ValueLabelComponent,
    TranslocoPipe,
    TooltipModule,
    SanitizeCssPipe
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class StatKarmaComponent extends StatBaseComponent {

  private readonly showWowsKarma$ = toObservable(computed(() => this.settingsService.monitorConfig()?.showWowsKarma));

  private readonly karma$ = combineLatest([
    this.showWowsKarma$,
    this.player$.pipe(filterNotNull())
  ]).pipe(
    map(([enabled, player]) => {
      if (enabled) {
        return (player.karma ?? 0) + (player.wowsKarma ?? 0);
      }
      return player.karma ?? 0;
    })
  );

  protected readonly karma = toSignal(this.karma$);

  private readonly  karmaColor$ = combineLatest([this.showWowsKarma$, this.karma$]).pipe(
    map(([enabled, karma]) => {
      if (enabled) {
        if (karma === 0) {
          return 'rgb(255, 199, 31)';
        } else if (karma > 0) {
          return 'rgb(68, 179, 0)';
        } else if (karma < 0) {
          return 'rgb(254, 14, 0)';
        }
      }
      return null;
    })
  );

  protected readonly karmaColor = toSignal(this.karmaColor$);

  protected readonly icon = faHeart;

  constructor() {
    super(null);
  }
}
