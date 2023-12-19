import { inject, Inject, Injectable, Optional } from '@angular/core';
import { Router } from '@angular/router';
import { ElectronService, ElectronServiceToken } from '@interfaces/electron.service';
import { GatewayService } from '@services/gateway.service';
import { SettingsService } from '@services/settings.service';
import { MESSAGING } from '@stewie/framework';
import { firstValueFrom, interval } from 'rxjs';
import { messagingKeys } from '../../messaging-keys';

@Injectable()
export class ScreenshotService {

  public takingScreenshot = false;

  private spaceRegex = new RegExp('\w', 'g');

  private messaging = inject(MESSAGING);

  constructor(@Inject(ElectronServiceToken) @Optional() private electron: ElectronService,
              private settings: SettingsService,
              private signalrService: GatewayService,
              private router: Router) {
  }


  public async screenshot() {

    if (this.electron && !this.takingScreenshot) {
      this.takingScreenshot = true;
      await firstValueFrom(interval(100));


      const matchInfo = await firstValueFrom(this.signalrService.info$);

      let filename = 'wows-monitor';
      let rect = null;
      if (this.router.url === '/' && matchInfo) {
        filename = `${matchInfo.map.name.replace(this.spaceRegex, '-').toLowerCase()}-${matchInfo.matchGroup.toString().toLowerCase()}`;
        const element = document.querySelectorAll('main > .monitor .container')[0].getBoundingClientRect();
        rect = {
          x: Math.floor(element.left),
          y: Math.floor(element.top),
          width: Math.floor(element.width),
          height: Math.floor(element.height)
        }
      }

      filename += '-' + this.getDateString() + '.png';



      await this.electron.ipcRenderer.invoke('take-screenshot', {
        path: this.settings.form.monitorConfig?.screenshotPath?.value,
        filename: filename,
        rect
      });

      if (this.settings.form.monitorConfig.screenshotPath) {
        this.messaging.success(messagingKeys.screenshotSaved);
      } else {
        this.messaging.success(messagingKeys.screenshotTaken);
      }

      this.takingScreenshot = false;
    }
  }

  private getDateString() {
    const date = new Date();

    return `${date.getDate().toString().padStart(2,'0')}-${date.getMonth().toString().padStart(2,'0')}-${date.getFullYear()}-${date.getHours().toString().padStart(2,'0')}-${date.getMinutes().toString().padStart(2,'0')}-${date.getSeconds().toString().padStart(2,'0')}`;
  }
}
