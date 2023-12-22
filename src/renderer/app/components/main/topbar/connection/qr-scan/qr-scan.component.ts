import { NgStyle } from '@angular/common';
import { AfterViewInit, ChangeDetectionStrategy, Component, ElementRef, inject, signal, ViewChild } from '@angular/core';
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
    NgStyle,
    ZXingScannerModule
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class QrScanComponent implements AfterViewInit {

  protected readonly ref = inject(DynamicDialogRef);
  private readonly gatewayTokenService = inject(GatewayTokenService);

  @ViewChild('scanner', { static: false })
  protected scanner?: ZXingScannerComponent;

  @ViewChild('videoTag', { static: false })
  protected videoTag?: ElementRef<HTMLVideoElement>;

  protected readonly hasPermission = signal(true);
  protected readonly enabled = signal(false);
  protected readonly selectedDevice = signal<MediaDeviceInfo | null>(null);
  protected readonly devices = signal<SelectItem[]>([]);

  async ngAfterViewInit() {
    if (!this.scanner || !this.videoTag)
      return;

    this.hasPermission.set(await this.scanner.askForPermission());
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

  handleQrCodeResult(resultString: string) {
    this.gatewayTokenService.setToken(resultString);
    this.ref.close();
  }

  close() {
    this.ref.close();
  }
}
