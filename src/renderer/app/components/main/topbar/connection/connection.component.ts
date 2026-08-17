import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, ViewChild } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faQrcode, faWifi } from '@fortawesome/free-solid-svg-icons';
import { GatewayStatus } from '@models/gateway-status';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { GatewayService } from '@services/gateway.service';
import { IsBrowserDirective } from '@shared/directives/is-browser.directive';
import { IsDesktopDirective } from '@shared/directives/is-desktop.directive';
import { GatewayStatusPipe } from '@shared/pipes/gateway-status.pipe';
import { ShowOnDirective } from '@shared/framework-compat';
import { ButtonModule } from 'primeng/button';
import { DialogService } from 'primeng/dynamicdialog';
import { Popover, PopoverModule } from 'primeng/popover';
import { TooltipModule } from 'primeng/tooltip';
import { IS_DESKTOP } from '../../../../tokens';
import { QrScanComponent } from './qr-scan/qr-scan.component';
import { QrComponent } from './qr/qr.component';

@Component({
  selector: 'app-connection',
  templateUrl: './connection.component.html',
  standalone: true,
  imports: [
    AsyncPipe,
    TranslocoPipe,
    FaIconComponent,
    PopoverModule,
    TooltipModule,
    IsBrowserDirective,
    IsDesktopDirective,
    GatewayStatusPipe,
    ButtonModule,
    ShowOnDirective
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ConnectionComponent {

  protected readonly GatewayStatus = GatewayStatus;

  protected readonly connectionIcon = faWifi;
  protected readonly qrIcon = faQrcode;

  protected readonly isDesktop = inject(IS_DESKTOP);
  protected readonly gateway = inject(GatewayService);
  private readonly dialogService = inject(DialogService);
  private readonly translate = inject(TranslocoService);

  @ViewChild('qrErrorDetails', { static: true })
  protected qrErrorDetails?: Popover;

  async connect() {
    await this.gateway.connect();
  }

  openQrDialog() {
    if (this.isDesktop) {
      this.dialogService.open(QrComponent, {
        styleClass: 'qrPopup custom-popup desktop',
        header: this.translate.translate('webConnect.desktop.title'),
        dismissableMask: true
      });
    } else {
      this.dialogService.open(QrScanComponent, {
        styleClass: 'qrPopup custom-popup browser',
        header: this.translate.translate('webConnect.browser.title'),
        dismissableMask: true
      });
    }
  }
}
