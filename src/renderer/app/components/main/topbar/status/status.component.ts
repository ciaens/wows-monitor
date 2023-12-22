import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { marker } from '@biesbjerg/ngx-translate-extract-marker';
import { faCircle } from '@fortawesome/free-regular-svg-icons';
import { faCheckCircle, faSync } from '@fortawesome/free-solid-svg-icons';
import { FetchingStatus } from '@generated/enums/fetching-status';
import { GatewayService } from '@services/gateway.service';

marker('monitor.refreshStats');

@Component({
  selector: 'app-status',
  templateUrl: './status.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class StatusComponent {

  protected readonly FetchingStatus = FetchingStatus;

  protected readonly gateway = inject(GatewayService);
  //private readonly gateway = inject(GatewayService);

  protected readonly syncIcon = faSync;
  protected readonly checkIcon = faCheckCircle;
  protected readonly circleIcon = faCircle;

  refreshStats() {
    // TODO
    // this.apiService.refreshStats().subscribe();
  }

}
