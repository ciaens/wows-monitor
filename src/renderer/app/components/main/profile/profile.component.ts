import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, Renderer2, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { marker } from '@jsverse/transloco-keys-manager/marker';
import { Region } from '@generated/enums/region';
import { ProfileAppModel } from '@generated/models';
import { IdentityApiService } from '@generated/services/identity-api.service';
import { ProfileApiService } from '@generated/services/profile-api.service';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { DEVICE_UUID_SERVICE } from '@services/device-uuid.service';
import { JwtAuthService } from '@services/jwt-auth.service';
import { DeviceNamePipe } from '@shared/pipes/device-name.pipe';
import { AUTH_SERVICE, MESSAGING, shareReplayRefCount } from '@stewie/framework/common';
import { DynamicDialogService, StDatePipe } from '@shared/framework-compat';
import { BlockUIModule } from 'primeng/blockui';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { CheckboxModule } from 'primeng/checkbox';
import { ToggleSwitchModule } from 'primeng/toggleswitch';
import { TableModule } from 'primeng/table';
import { TooltipModule } from 'primeng/tooltip';
import { firstValueFrom, from, merge, Observable, Subject } from 'rxjs';
import { map, switchMap } from 'rxjs/operators';
import { messagingKeys } from '../../../messaging-keys';
import { getRouteData } from '../../../rxjs-helpers';

marker('profile.patreon.tiers.1');
marker('profile.patreon.tiers.2');

@Component({
  templateUrl: './profile.component.html',
  standalone: true,
  imports: [
    TranslocoPipe,
    CardModule,
    AsyncPipe,
    ToggleSwitchModule,
    FormsModule,
    ButtonModule,
    TableModule,
    CheckboxModule,
    TooltipModule,
    DeviceNamePipe,
    StDatePipe,
    BlockUIModule
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProfileComponent {

  private readonly uuidService = inject(DEVICE_UUID_SERVICE);
  private readonly profileApi = inject(ProfileApiService);
  private readonly identityApi = inject(IdentityApiService);
  private readonly authService = inject<JwtAuthService>(AUTH_SERVICE);
  private readonly dynamicDialogService = inject(DynamicDialogService);
  private readonly translate = inject(TranslocoService);
  private readonly renderer = inject(Renderer2);
  private readonly router = inject(Router);

  private readonly routeProfile$ = getRouteData<ProfileAppModel>('profile');
  private readonly reloadProfileSubject = new Subject<any>();
  private readonly apiProfile$ = this.reloadProfileSubject.pipe(switchMap(() => this.profileApi.get()));

  protected readonly profile$: Observable<ProfileAppModel>
    = merge(this.routeProfile$, this.apiProfile$).pipe(shareReplayRefCount(1));

  protected readonly ownUuid = toSignal(from(this.uuidService.getUuid()));
  protected readonly patreonAccount$ = this.profile$.pipe(map(p => {
    return [{ patreonName: p.patreonName, patreonTier: p.patreonTier }];
  }));

  protected readonly selectingRegion = signal(false);

  private messaging = inject(MESSAGING);

  private reloadProfile() {
    this.reloadProfileSubject.next(null);
  }

  async setSync(value: boolean) {
    await firstValueFrom(this.profileApi.setSyncSettings({ syncSettings: value }));
    this.messaging.success(messagingKeys.profileSaved);
    await this.authService.loadUserInfo();
    this.reloadProfile();
  }

  async setPublic(accountId: number, value: boolean) {
    await firstValueFrom(this.profileApi.setPublic({ accountId, value }));
    this.messaging.success(messagingKeys.profileSaved);
    this.reloadProfile();
  }

  async setPrimary(accountId: number) {
    await firstValueFrom(this.profileApi.setPrimary({ accountId }));
    this.messaging.success(messagingKeys.profileSaved);
    await this.authService.loadUserInfo();
    this.reloadProfile();
  }

  async deleteWgAccount(accountId: number) {
    const id = await firstValueFrom(this.dynamicDialogService.open({
      content: marker('profile.wgAccounts.delete.content'),
      translate: true,
      config: {
        header: this.translate.translate('profile.wgAccounts.delete.header')
      },
      buttons: [
        {
          id: 'cancel',
          class: 'p-button-secondary',
          label: marker('profile.wgAccounts.delete.cancel')
        },
        {
          id: 'ok',
          class: 'p-button-danger',
          icon: 'pi pi-trash',
          label: marker('profile.wgAccounts.delete.delete')
        }
      ]
    }));

    if (id === 'ok') {
      await firstValueFrom(this.profileApi.deleteWgAccount({ accountId }));
      this.messaging.success(messagingKeys.profileSaved);
      this.reloadProfile();
    }
  }

  async login(event: MouseEvent, region: Region) {
    event.stopPropagation();
    event.cancelBubble = true;
    this.selectingRegion.set(false);
    await this.authService.login({ renderer: this.renderer, region });
    this.messaging.success(messagingKeys.profileSaved);
    this.reloadProfile();
  }

  async logout() {
    await this.authService.logout();
    await this.router.navigateByUrl('/');
  }

  async logoutDevice(deviceId: string) {
    const id = await firstValueFrom(this.dynamicDialogService.open({
      content: marker('profile.devices.logout.content'),
      translate: true,
      config: {
        header: this.translate.translate('profile.devices.logout.header')
      },
      buttons: [
        {
          id: 'cancel',
          class: 'p-button-secondary mr-2',
          label: marker('profile.devices.logout.cancel')
        },
        {
          id: 'ok',
          class: 'p-button-danger',
          icon: 'pi pi-sign-out',
          label: marker('profile.devices.logout.logout')
        }
      ]
    }));

    if (id === 'ok') {
      await firstValueFrom(this.identityApi.logoutDevice({ deviceId: deviceId }));
      this.messaging.success(messagingKeys.deviceLoggedOut);
      this.reloadProfile();
    }
  }

  async connectPatreon() {
    await this.authService.connectPatreon(this.renderer);
    await this.authService.getRefreshToken();
    await this.authService.loadUserInfo();
    this.messaging.success(messagingKeys.profileSaved);
    this.reloadProfile();
  }

  async deletePatreonAccount() {
    const id = await firstValueFrom(this.dynamicDialogService.open({
      content: marker('profile.patreon.delete.content'),
      translate: true,
      config: {
        header: this.translate.translate('profile.patreon.delete.header')
      },
      buttons: [
        {
          id: 'cancel',
          class: 'p-button-secondary mr-2',
          label: marker('profile.patreon.delete.cancel')
        },
        {
          id: 'ok',
          class: 'p-button-danger',
          icon: 'pi pi-trash',
          label: marker('profile.patreon.delete.delete')
        }
      ]
    }));

    if (id === 'ok') {
      await firstValueFrom(this.profileApi.deletePatreonAccount());
      await this.authService.getRefreshToken();
      await this.authService.loadUserInfo();
      this.messaging.success(messagingKeys.profileSaved);
      this.reloadProfile();
    }
  }
}
