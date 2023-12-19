import { Component, inject, Inject, Renderer2 } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { marker } from '@biesbjerg/ngx-translate-extract-marker';
import { Region } from '@generated/enums/region';
import { ProfileAppModel } from '@generated/models';
import { IdentityApiService } from '@generated/services/identity-api.service';
import { ProfileApiService } from '@generated/services/profile-api.service';
import { DeviceUuidService, DeviceUuidServiceToken } from '@services/device-uuid.service';
import { JwtAuthService } from '@services/jwt-auth.service';
import { AUTH_SERVICE, DynamicDialogService, MESSAGING } from '@stewie/framework';
import { of } from 'rxjs';
import { map, switchMap, tap } from 'rxjs/operators';
import { messagingKeys } from '../../../messaging-keys';

marker('profile.patreon.tiers.1');
marker('profile.patreon.tiers.2');

@Component({
  templateUrl: './profile.component.html'
})
export class ProfileComponent {

  ownUuid: string;
  profile$ = this.route.data.pipe(map(data => data['profile'] as ProfileAppModel));
  patreonAccount = this.profile$.pipe(map(p => {
    return [{ patreonName: p.patreonName, patreonTier: p.patreonTier }];
  }));

  selectingRegion: boolean = false;

  private messaging = inject(MESSAGING);

  constructor(private route: ActivatedRoute,
              private renderer: Renderer2,
              private profileService: ProfileApiService,
              @Inject(AUTH_SERVICE) private authService: JwtAuthService,
              private dynamicDialog: DynamicDialogService,
              private identityService: IdentityApiService,
              @Inject(DeviceUuidServiceToken) private uuidService: DeviceUuidService,
              private router: Router) {

    this.ownUuid = this.uuidService.getUuid();
  }

  setSync(value: boolean) {
    this.profileService.setSyncSettings({ syncSettings: value }).subscribe(() => {
      this.messaging.success(messagingKeys.profileSaved);
      this.authService.loadUserInfo();
      this.router.navigate(['.'], { relativeTo: this.route });
    });
  }

  setPublic(accountId: number, value: boolean) {
    this.profileService.setPublic({ accountId, value }).subscribe(() => {
      this.messaging.success(messagingKeys.profileSaved);
      this.router.navigate(['.'], { relativeTo: this.route });
    });
  }

  setPrimary(accountId: number) {
    this.profileService.setPrimary({ accountId }).subscribe(() => {
      this.messaging.success(messagingKeys.profileSaved);
      this.authService.loadUserInfo();
      this.router.navigate(['.'], { relativeTo: this.route });
    });
  }

  deleteWgAccount(accountId: number) {
    this.dynamicDialog.open({
      content: marker('profile.wgAccounts.delete.content'),
      translate: true,
      config: {
        header: marker('profile.wgAccounts.delete.header')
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
    }).pipe(switchMap(id => {
      if (id === 'ok') {
        return this.profileService.deleteWgAccount({ accountId }).pipe(tap(() => {
          this.messaging.success(messagingKeys.profileSaved);
          this.router.navigate(['.'], { relativeTo: this.route });
        }));
      } else {
        return of(id);
      }
    })).subscribe();
  }

  async login(event: MouseEvent, region: Region) {
    event.stopPropagation();
    event.cancelBubble = true;
    this.selectingRegion = false;
    await this.authService.login({ renderer: this.renderer, region }).toPromise();
    this.messaging.success(messagingKeys.profileSaved);
    this.router.navigate(['.'], { relativeTo: this.route });
  }

  logout() {
    this.authService.logout();
    this.router.navigateByUrl('/');
  }

  logoutDevice(deviceId: string) {
    this.dynamicDialog.open({
      content: marker('profile.devices.logout.content'),
      translate: true,
      config: {
        header: marker('profile.devices.logout.header')
      },
      buttons: [
        {
          id: 'cancel',
          class: 'p-button-secondary',
          label: marker('profile.devices.logout.cancel')
        },
        {
          id: 'ok',
          class: 'p-button-danger',
          icon: 'pi pi-sign-out',
          label: marker('profile.devices.logout.logout')
        }
      ]
    }).subscribe(id => {
      if (id === 'ok') {
        this.identityService.logoutDevice({ deviceId: deviceId }).subscribe(() => {
          this.messaging.success(messagingKeys.deviceLoggedOut);
          this.router.navigate(['.'], { relativeTo: this.route });
        });
      }
    });
  }

  connectPatreon() {
    this.authService.connectPatreon(this.renderer).pipe(switchMap(() => this.authService.getRefreshToken())).subscribe(() => {
      this.authService.loadUserInfo();
      this.messaging.success(messagingKeys.profileSaved);
      this.router.navigate(['.'], { relativeTo: this.route });
    });
  }

  deletePatreonAccount() {
    this.dynamicDialog.open({
      content: marker('profile.patreon.delete.content'),
      translate: true,
      config: {
        header: marker('profile.patreon.delete.header')
      },
      buttons: [
        {
          id: 'cancel',
          class: 'p-button-secondary',
          label: marker('profile.patreon.delete.cancel')
        },
        {
          id: 'ok',
          class: 'p-button-danger',
          icon: 'pi pi-trash',
          label: marker('profile.patreon.delete.delete')
        }
      ]
    }).pipe(switchMap(id => {
      if (id === 'ok') {
        return this.profileService.deletePatreonAccount().pipe(
          switchMap(() => this.authService.getRefreshToken()),
          tap(() => {
            this.authService.loadUserInfo();
            this.messaging.success(messagingKeys.profileSaved);
            this.router.navigate(['.'], { relativeTo: this.route });
          }));
      } else {
        return of(id);
      }
    })).subscribe();
  }
}
