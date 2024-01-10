import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faWindowClose, faWindowMaximize, faWindowMinimize, faWindowRestore } from '@fortawesome/free-solid-svg-icons';
import { TranslateModule } from '@ngx-translate/core';
import { ChangelogService } from '@services/changelog.service';
import { ELECTRON_API } from '@services/interfaces/electron-api.interface';
import { SettingsService } from '@services/settings.service';
import { ExternalLinkDirective } from '@shared/directives/external-link.directive';
import { firstValueFrom, from, merge, Observable, switchMap } from 'rxjs';
import { debounceTime, shareReplay, startWith } from 'rxjs/operators';
import { type CurrentWindowState } from '../../../../../preload/models/current-window-state';
import { APP_VERSION } from '../../../../common-providers';
import { IS_PORTABLE } from '../../../tokens';

const versionRegex = () => new RegExp(/(\d*)\.(\d*)\.(\d*)(\-(beta|alpha)\.(\d*))*/g);

function parseVersion(version: string): number {
  const result = versionRegex().exec(version);
  if(!result || result.length <= 0)
    return 99999;
  let num = result[1] + result[2] + result[3];
  if(result[4]){
    num += result[4] === 'beta' ? 1 : 2;
    num += result[6];
  }

  return +num;
}

@Component({
  selector: 'app-titlebar',
  templateUrl: './titlebar.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    TranslateModule,
    AsyncPipe,
    FaIconComponent,
    ExternalLinkDirective
  ],
  standalone: true,
  styles: [`
    .update-available {
      -webkit-app-region: none;
      background-color: var(--success-color);
      border-radius: 2px;
      padding: 0 .5rem;
      color: #FFF;
      font-size: .7rem;
    }
  `]
})
export class TitlebarComponent {

  protected readonly closeIcon = faWindowClose;
  protected readonly maximizeIcon = faWindowMaximize;
  protected readonly restoreIcon = faWindowRestore;
  protected readonly minimizeIcon = faWindowMinimize;
  protected readonly windowState$: Observable<CurrentWindowState>
  protected readonly appVersion = inject(APP_VERSION);
  protected readonly isPortable = inject(IS_PORTABLE);

  private readonly electronApi = inject(ELECTRON_API);
  private readonly changelogService = inject(ChangelogService);
  private readonly settingsService = inject(SettingsService);


  protected autoUpdateEnabled = computed(() => this.settingsService.monitorConfig()?.autoUpdate);
  protected updateAvailable = computed(() => {
    if(!this.changelogService.latestChangelog())
      return false;

    const latest = parseVersion(this.changelogService.latestChangelog()!.version);
    const current = parseVersion(this.appVersion);

    return current < latest;
  })

  constructor() {
    this.windowState$ = merge(
      this.electronApi.events.windowShowed,
      this.electronApi.events.windowMaximized,
      this.electronApi.events.windowUnmaximized,
      this.electronApi.events.windowMinimized,
      this.electronApi.events.windowRestored,
      this.electronApi.events.windowResized,
      this.electronApi.events.windowMoved
    ).pipe(
      startWith(null),
      switchMap(() => from(this.electronApi.invoke('getWindowState'))),
      takeUntilDestroyed(),
      debounceTime(10),
      shareReplay(1)
    );
  }

  private async getState() {
    return await firstValueFrom(this.windowState$);
  }

  async minimize() {
    const state = await this.getState();
    if (state.minimizable) {
      this.electronApi.actions.minimizeWindow();
    }
  }

  async maximize() {
    const state = await this.getState();
    if (state.maximizable && !state.isMaximized) {
      this.electronApi.actions.maximizeWindow();
    } else {
      this.electronApi.actions.restoreWindow();
    }
  }

  async close() {
    const state = await this.getState();
    if (state.closable) {
      this.electronApi.actions.closeWindow();
    }
  }
}
