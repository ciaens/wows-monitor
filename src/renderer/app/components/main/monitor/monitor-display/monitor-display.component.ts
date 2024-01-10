import { AsyncPipe } from '@angular/common';
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component, computed,
  HostBinding, inject,
  Inject,
  Input,
  OnInit,
  Optional,
  QueryList,
  ViewChildren
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FontSize } from '@generated/enums/font-size';
import { MatchGroup } from '@generated/enums/match-group';
import { MatchAppModel } from '@generated/models/match-app-model';
import { PlayerAppModel } from '@generated/models/player-app-model';
import { TranslateService } from '@ngx-translate/core';
import { GatewayService } from '@services/gateway.service';
import { SettingsService } from '@services/settings.service';
import { CardModule } from 'primeng/card';
import { MessageModule } from 'primeng/message';
import { MessagesModule } from 'primeng/messages';
import { OverlayPanel, OverlayPanelModule } from 'primeng/overlaypanel';
import { map, startWith } from 'rxjs/operators';
import { PlayerOverlayComponent } from '../player/player-overlay/player-overlay.component';
import { PlayerComponent } from '../player/player.component';
import { TeamComponent } from '../team/team.component';

@Component({
  selector: 'app-monitor-display',
  templateUrl: './monitor-display.component.html',
  standalone: true,
  imports: [
    CardModule,
    AsyncPipe,
    OverlayPanelModule,
    TeamComponent,
    PlayerOverlayComponent,
    PlayerComponent
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MonitorDisplayComponent {

  protected readonly settingsService = inject(SettingsService);

  @Input({
    required: true
  })
  matchInfo!: MatchAppModel;

  @HostBinding('class.monitor')
  protected readonly classMonitor = true;

  @ViewChildren(OverlayPanel)
  protected readonly playerOverlays!: QueryList<OverlayPanel>;

  protected readonly fontSizeClass = computed(() => {
    const config = this.settingsService.monitorConfig();
    return config ? 'fz-' + FontSize[config.fontSize!] : '';
  })


  clickPlayer(event: MouseEvent, player: PlayerAppModel, panel: OverlayPanel) {
    if (player.bot) {
      return;
    }
    for (const playerOverlay of this.playerOverlays) {
      if (playerOverlay.overlayVisible) {
        playerOverlay.hide();
      }
    }

    panel.show(event);
  }

  protected readonly MatchGroup = MatchGroup;
}
