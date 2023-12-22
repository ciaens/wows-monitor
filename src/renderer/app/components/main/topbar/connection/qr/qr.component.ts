import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { GatewayTokenService } from '@services/gateway-token.service';
import { ELECTRON_API } from '@services/interfaces/electron-api.interface';
import { APP_URL, shareReplayRefCount } from '@stewie/framework';
import { DynamicDialogRef } from 'primeng/dynamicdialog';
import { from, switchMap } from 'rxjs';
import { map, shareReplay } from 'rxjs/operators';

@Component({
  selector: 'app-qr',
  templateUrl: './qr.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class QrComponent {

  private readonly appUrl = inject(APP_URL);
  private readonly gatewayTokenService = inject(GatewayTokenService);
  private readonly ref = inject(DynamicDialogRef);
  private readonly electronApi = inject(ELECTRON_API);

  private readonly token$ = from(this.gatewayTokenService.getToken()).pipe(shareReplayRefCount(1));
  protected readonly tokenCopyUrl$ = this.token$.pipe(map(token => `${this.appUrl}/connect/${encodeURIComponent(token)}`));
  protected readonly tokenUrl$ = this.token$.pipe(switchMap(token => from(this.electronApi.invoke('createQrCode', token))));

  async copy(inputText: HTMLInputElement) {
    inputText.select();
    inputText.setSelectionRange(0, 99999);
    await navigator.clipboard.readText();
  }

  close() {
    this.ref.close();
  }
}
