import { Component, HostBinding, OnDestroy } from '@angular/core';
import { faPaintBrush, faQrcode, faWifi } from '@fortawesome/free-solid-svg-icons';
import { GatewayService } from '@services/gateway.service';
import { TopbarTitleService } from '@services/topbar-title.service';
import { BaseService } from '@stewie/framework';

@Component({
  templateUrl: './monitor.component.html',
  providers: [BaseService]
})
export class MonitorComponent implements OnDestroy {

  @HostBinding('class.monitor')
  public classMonitor = true;

  faWifi = faWifi;
  faQr = faQrcode;
  faPaintBrush = faPaintBrush;


  constructor(
    public signalrService: GatewayService,
    private topbarTitleService: TopbarTitleService,
    private base: BaseService
  ) {
    signalrService.info$.pipe(this.base.untilDestroy()).subscribe(match => this.topbarTitleService.setMatch(match));
  }

  ngOnDestroy() {
    this.topbarTitleService.setMatch(null);
  }
}
