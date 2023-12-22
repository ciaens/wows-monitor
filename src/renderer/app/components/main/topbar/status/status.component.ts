import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { marker } from '@biesbjerg/ngx-translate-extract-marker';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faCircle } from '@fortawesome/free-regular-svg-icons';
import { faCheckCircle, faSync } from '@fortawesome/free-solid-svg-icons';
import { FetchingStatus } from '@generated/enums/fetching-status';
import { FetchingStatusPipe } from '@generated/pipes/fetching-status-pipe';
import { TranslateModule } from '@ngx-translate/core';
import { GatewayService } from '@services/gateway.service';
import { IsDesktopDirective } from '@shared/directives/is-desktop.directive';
import { TooltipModule } from 'primeng/tooltip';

marker('monitor.refreshStats');

@Component({
  selector: 'app-status',
  templateUrl: './status.component.html',
  standalone: true,
  imports: [
    AsyncPipe,
    IsDesktopDirective,
    TooltipModule,
    FetchingStatusPipe,
    TranslateModule,
    FaIconComponent
  ],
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
