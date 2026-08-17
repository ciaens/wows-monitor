import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { TranslocoPipe } from '@jsverse/transloco';
import { GatewayTokenService } from '@services/gateway-token.service';
import { ELECTRON_API } from '@services/interfaces/electron-api.interface';
import { APP_URL, MESSAGING, shareReplayRefCount } from '@stewie/framework/common';
import { ButtonModule } from 'primeng/button';
import { DynamicDialogRef } from 'primeng/dynamicdialog';
import { InputTextModule } from 'primeng/inputtext';
import { firstValueFrom, from, switchMap } from 'rxjs';
import { map, shareReplay, tap } from 'rxjs/operators';
import { messagingKeys } from '../../../../../messaging-keys';

@Component({
  selector: 'app-qr',
  templateUrl: './qr.component.html',
  standalone: true,
  imports: [
    AsyncPipe,
    FormsModule,
    InputTextModule,
    TranslocoPipe,
    ButtonModule
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class QrComponent {

  private readonly appUrl = inject(APP_URL);
  private readonly gatewayTokenService = inject(GatewayTokenService);
  private readonly ref = inject(DynamicDialogRef);
  private readonly electronApi = inject(ELECTRON_API);
  private readonly messaging = inject(MESSAGING);

  private readonly token$ = from(this.gatewayTokenService.getToken()).pipe(shareReplayRefCount(1));
  protected readonly tokenCopyUrl$ = this.token$.pipe(map(token => `${this.appUrl}/connect/${encodeURIComponent(token)}`));
  protected readonly tokenUrl$ = this.token$.pipe(switchMap(token => from(this.electronApi.invoke('createQrCode', token))));

  async copy(inputText: HTMLInputElement) {
    const copyUrl = await firstValueFrom(this.tokenCopyUrl$);
    this.electronApi.actions.copyToClipboard(copyUrl);
    this.messaging.success(messagingKeys.copiedToClipboard);
  }

  close() {
    this.ref.close();
  }
}
