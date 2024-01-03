import { AfterViewInit, ChangeDetectionStrategy, Component, inject, signal, ViewChild, ViewEncapsulation } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { GatewayTokenService } from '@services/gateway-token.service';
import { ZXingScannerComponent, ZXingScannerModule } from '@zxing/ngx-scanner';
import { SelectItem } from 'primeng/api';
import { DropdownModule } from 'primeng/dropdown';
import { DynamicDialogRef } from 'primeng/dynamicdialog';

@Component({
  selector: 'app-qr-scan',
  templateUrl: './qr-scan.component.html',
  standalone: true,
  imports: [
    DropdownModule,
    FormsModule,
    TranslateModule,
    ZXingScannerModule
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styles: [`
    zxing-scanner {
      width: 100%;
      video {
        width: 100%;
      }
    }
  `]
})
export class QrScanComponent implements AfterViewInit {

  protected readonly ref = inject(DynamicDialogRef);
  private readonly gatewayTokenService = inject(GatewayTokenService);

  @ViewChild('scanner', { static: false })
  protected scanner?: ZXingScannerComponent;

  protected readonly hasPermission = signal(false);
  protected readonly enabled = signal(false);
  protected readonly selectedDevice = signal<MediaDeviceInfo | null>(null);
  protected readonly devices = signal<SelectItem[]>([]);

  constructor() {

  }

  async ngAfterViewInit() {
    if (!this.scanner)
      return;

    try {
      await this.scanner.askForPermission();
    } catch {
      return;
    }

    this.hasPermission.set(true);
    let devices = await this.scanner.updateVideoInputDevices();
    devices = devices.filter(d => d.kind === 'videoinput');

    const deviceItems: SelectItem[] = [];
    devices.forEach((device, index) => {
      deviceItems.push({
        label: device.label || 'Camera ' + index + 1,
        value: device
      });
    });

    if (deviceItems.length > 0) {
      this.devices.set(deviceItems);
      this.selectedDevice.set(deviceItems[0].value);
      this.enabled.set(true);
    }
  }

  async handleQrCodeResult(resultString: string) {
    await this.gatewayTokenService.setToken(resultString);
    this.ref.close();
  }

  close() {
    this.ref.close();
  }
}
