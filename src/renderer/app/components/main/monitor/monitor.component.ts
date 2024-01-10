import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, HostBinding, inject, OnDestroy } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faDesktop, faPaintBrush, faQrcode, faWifi } from '@fortawesome/free-solid-svg-icons';
import { GatewayStatus } from '@models/gateway-status';
import { TranslateModule } from '@ngx-translate/core';
import { GatewayService } from '@services/gateway.service';
import { TopbarTitleService } from '@services/topbar-title.service';
import { IsBrowserDirective } from '@shared/directives/is-browser.directive';
import { IsDesktopDirective } from '@shared/directives/is-desktop.directive';
import { SharedModule } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { MessagesModule } from 'primeng/messages';
import { MonitorDisplayComponent } from './monitor-display/monitor-display.component';

@Component({
  templateUrl: './monitor.component.html',
  standalone: true,
  imports: [
    ButtonModule,
    FaIconComponent,
    RouterLink,
    SharedModule,
    AsyncPipe,
    IsDesktopDirective,
    IsBrowserDirective,
    TranslateModule,
    MonitorDisplayComponent,
    MessagesModule
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'class': 'monitor'
  }
})
export class MonitorComponent implements OnDestroy {

  protected readonly gateway = inject(GatewayService);
  private readonly topbarTitleService = inject(TopbarTitleService);

  protected readonly faWifi = faWifi;
  protected readonly faQr = faQrcode;
  protected readonly faPaintBrush = faPaintBrush;
  protected readonly GatewayStatus = GatewayStatus;

  constructor() {
    this.gateway.match$.pipe(takeUntilDestroyed())
      .subscribe(match => this.topbarTitleService.setMatch(match));
  }

  ngOnDestroy() {
    this.topbarTitleService.setMatch(null);
  }


}
