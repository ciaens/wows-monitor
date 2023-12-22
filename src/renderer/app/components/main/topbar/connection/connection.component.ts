import { ChangeDetectionStrategy, Component, inject, ViewChild } from '@angular/core';
import { faQrcode, faWifi } from '@fortawesome/free-solid-svg-icons';
import { GatewayStatus } from '@models/gateway-status';
import { TranslateService } from '@ngx-translate/core';
import { GatewayService } from '@services/gateway.service';
import { DialogService } from 'primeng/dynamicdialog';
import { OverlayPanel } from 'primeng/overlaypanel';
import { IS_DESKTOP } from '../../../../tokens';
import { QrScanComponent } from './qr-scan/qr-scan.component';
import { QrComponent } from './qr/qr.component';

@Component({
  selector: 'app-connection',
  templateUrl: './connection.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ConnectionComponent {

  protected readonly GatewayStatus = GatewayStatus;

  protected readonly connectionIcon = faWifi;
  protected readonly qrIcon = faQrcode;

  protected readonly isDesktop = inject(IS_DESKTOP);
  protected readonly gateway = inject(GatewayService);
  private readonly dialogService = inject(DialogService);
  private readonly translate = inject(TranslateService);

  @ViewChild('qrErrorDetails', { static: true })
  protected qrErrorDetails?: OverlayPanel;

  async connect() {
    await this.gateway.connect();
  }

  openQrDialog() {
    if (this.isDesktop) {
      this.dialogService.open(QrComponent, {
        styleClass: 'qrPopup custom-popup desktop',
        header: this.translate.instant('webConnect.desktop.title'),
        dismissableMask: true
      });
    } else {
      this.dialogService.open(QrScanComponent, {
        styleClass: 'qrPopup custom-popup browser',
        header: this.translate.instant('webConnect.browser.title'),
        dismissableMask: true
      });
    }
  }
}
