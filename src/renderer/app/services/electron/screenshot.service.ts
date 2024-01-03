import { inject, Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { GatewayService } from '@services/gateway.service';
import { SettingsService } from '@services/settings.service';
import { filterNotNull, MESSAGING } from '@stewie/framework';
import type { Rectangle } from 'electron';
import { firstValueFrom, interval } from 'rxjs';
import { messagingKeys } from '../../messaging-keys';
import { ELECTRON_API } from '../interfaces/electron-api.interface';

@Injectable()
export class ScreenshotService {

  private readonly spaceRegex = new RegExp('\w', 'g');

  private readonly electronApi = inject(ELECTRON_API);
  private readonly settingsService = inject(SettingsService);
  private readonly gateway = inject(GatewayService);
  private readonly router = inject(Router);
  private readonly messaging = inject(MESSAGING);

  readonly takingScreenshot = signal(false);

  async screenshot() {
    const screenshotPath = this.settingsService.form.monitorConfig?.screenshotPath?.value;

    if (!this.takingScreenshot()) {

      this.takingScreenshot.set(true);
      await firstValueFrom(interval(100));

      const info = (await firstValueFrom(this.gateway.match$.pipe(filterNotNull())));

      let filename = 'wows-monitor';
      let rect: Rectangle | null = null;
      if (this.router.url === '/' && info) {
        filename = `${info.map.name.replace(this.spaceRegex, '-').toLowerCase()}-${info.matchGroup.toString().toLowerCase()}`;
        const element = document.querySelectorAll('main > .monitor .container')[0].getBoundingClientRect();
        rect = {
          x: Math.floor(element.left),
          y: Math.floor(element.top),
          width: Math.floor(element.width),
          height: Math.floor(element.height)
        };
      }

      filename += '-' + this.getDateString() + '.png';

      this.electronApi.actions.takeScreenshot({
        path: screenshotPath,
        fileName: filename,
        rect
      });

      if (screenshotPath) {
        this.messaging.success(messagingKeys.screenshotSaved);
      } else {
        this.messaging.success(messagingKeys.screenshotTaken);
      }

      this.takingScreenshot.set(false);
    }
  }

  private getDateString() {
    const date = new Date();
    return `${date.getDate().toString().padStart(2, '0')}-${date.getMonth().toString().padStart(2, '0')}-${date.getFullYear()}-${date.getHours().toString().padStart(2, '0')}-${date.getMinutes().toString().padStart(2, '0')}-${date.getSeconds().toString().padStart(2, '0')}`;
  }
}
