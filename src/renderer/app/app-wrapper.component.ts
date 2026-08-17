import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, isDevMode, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterOutlet } from '@angular/router';
import { UPDATE_SERVICE } from '@interfaces/update.service';
import { TranslocoPipe } from '@jsverse/transloco';
import { ELECTRON_API } from '@services/interfaces/electron-api.interface';
import { SettingsService } from '@services/settings.service';
import { AppInitService } from '@stewie/framework/common';
import { APP_STABLE_SERVICE } from '@shared/framework-compat';
import { ProgressBarModule } from 'primeng/progressbar';
import { interval, switchMap } from 'rxjs';
import { first, skip, take } from 'rxjs/operators';
import { IS_DESKTOP } from './tokens';

@Component({
  selector: 'app-root',
  templateUrl: './app-wrapper.component.html',
  imports: [
    AsyncPipe,
    ProgressBarModule,
    TranslocoPipe,
    RouterOutlet
  ],
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppWrapperComponent {

  protected readonly appInit = inject(AppInitService);
  protected readonly updateService = inject(UPDATE_SERVICE);
  protected readonly isDesktop = inject(IS_DESKTOP);
  protected readonly settingsService = inject(SettingsService);
  protected readonly electronApi = inject(ELECTRON_API, { optional: true });

  protected readonly isUpdating = signal(false);
  protected readonly showReset = signal(false);

  constructor() {
    if (this.isDesktop && !isDevMode()) {
      this.updateService.updateAvailable$.pipe(takeUntilDestroyed(), skip(1)).subscribe(available => this.handleUpdate(available));
      this.updateService.checkForUpdate();
    } else {
      this.appInit.initialized();
    }

    inject(APP_STABLE_SERVICE).isStable$.pipe(first(s => s), switchMap(() => interval(10000)), takeUntilDestroyed(), take(1))
      .subscribe(() => {
        this.showReset.set(true);
      });
  }

  private handleUpdate(available?: boolean | null) {
    if (available) {
      this.isUpdating.set(true);
      setTimeout(() => this.updateService.quitAndInstall(), 2000);
    } else {
      this.appInit.initialized();
    }
  }

  async resetAndRestart() {
    await this.settingsService.reset();
    this.electronApi?.actions.restart();
  }
}
