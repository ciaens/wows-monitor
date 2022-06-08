import { AfterViewInit, Component, ElementRef, Inject, ViewChild } from '@angular/core';
import { faTimes } from '@fortawesome/free-solid-svg-icons';
import { AnalyticsService, AnalyticsServiceToken } from '@interfaces/analytics.service';
import { GatewayTokenService } from '@services/gateway-token.service';
import { GatewayService } from '@services/gateway.service';
import { ZXingScannerComponent } from '@zxing/ngx-scanner';
import { SelectItem } from 'primeng/api';
import { DynamicDialogRef } from 'primeng/dynamicdialog';

@Component({
  selector: 'app-qr-scan',
  templateUrl: './qr-scan.component.html'
})
export class QrScanComponent implements AfterViewInit {

  closeIcon = faTimes;

  @ViewChild('scanner', { static: false })
  scanner: ZXingScannerComponent;

  @ViewChild('videoTag', { static: false })
  videoTag: ElementRef<HTMLVideoElement>;

  hasCameras = false;
  hasPermission = true;
  enabled = false;
  qrResultString: string;

  devices: SelectItem[] = [];
  selectedDevice: MediaDeviceInfo = null;

  constructor(
    public ref: DynamicDialogRef,
    private signalrService: GatewayService,
    private gatewayTokenService: GatewayTokenService,
    @Inject(AnalyticsServiceToken) private analyticsService: AnalyticsService
  ) {


  }

  async ngAfterViewInit() {
    this.ref.onClose.subscribe(() => {
      this.selectedDevice = null;
      this.enabled = false;
    });

    this.hasPermission = await this.scanner.askForPermission();
    let devices = await this.scanner.updateVideoInputDevices();
    devices = devices.filter(d => d.kind === 'videoinput');

    this.devices = [];
    devices.forEach((device, index) => {
      this.devices.push({
        label: device.label || 'Camera ' + index + 1,
        value: device
      });
    });

    // for (const device of devices) {
    //   if (/back|rear|environment/gi.test(device.label)) {
    //     this.selectedDevice = device;
    //     break;
    //   }
    // }

    if (this.devices && this.devices.length > 0) {
      this.selectedDevice = this.devices[0].value;
      this.enabled = true;
    }
  }

  handleQrCodeResult(resultString: string) {
    this.analyticsService.send('scanQrCode', 'browserEvents', 'scanQrCode', resultString);
    this.gatewayTokenService.setToken(resultString);
    this.ref.close();
  }

  close() {
    this.ref.close();
  }
}
