import { Component, HostBinding, OnDestroy } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { faPaintBrush, faQrcode, faWifi } from '@fortawesome/free-solid-svg-icons';
import { GatewayService } from '@services/gateway.service';
import { TopbarTitleService } from '@services/topbar-title.service';

@Component({
  templateUrl: './monitor.component.html',
})
export class MonitorComponent implements OnDestroy {

  @HostBinding('class.monitor')
  public classMonitor = true;

  faWifi = faWifi;
  faQr = faQrcode;
  faPaintBrush = faPaintBrush;


  constructor(
    public signalrService: GatewayService,
    private topbarTitleService: TopbarTitleService
  ) {
    signalrService.info$.pipe(takeUntilDestroyed()).subscribe(match => this.topbarTitleService.setMatch(match));
  }

  ngOnDestroy() {
    this.topbarTitleService.setMatch(null);
  }
}
