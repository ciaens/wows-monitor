import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { AppInitService } from '@stewie/framework';
import { ProgressBarModule } from 'primeng/progressbar';

@Component({
  selector: 'app-root',
  templateUrl: './app-wrapper.component.html',
  imports: [
    AsyncPipe,
    ProgressBarModule,
    TranslateModule,
    RouterOutlet
  ],
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppWrapperComponent {

  protected readonly appInit = inject(AppInitService);

  protected readonly isUpdating = signal(false);
  protected readonly showReset = signal(false);

  constructor() {
    this.appInit.initialized();
    // if (environment.desktop) {
    //   this.updateService.$updateAvailable.pipe(takeUntilDestroyed(), skip(1)).subscribe(available => this.handleUpdate(available));
    //   this.updateService.checkForUpdate();
    // } else {
    //   this.appInit.initialized();
    // }
    //
    // interval(10000).pipe(takeUntilDestroyed(), take(1)).subscribe(() => {
    //   this.showReset = true;
    // });
  }

  // private handleUpdate(available?: boolean | null) {
  //   if (available) {
  //     this.ngZone.run(() => {
  //       this.isUpdating = true;
  //     });
  //     setTimeout(() => this.updateService.quitAndInstall(), 2000);
  //   } else {
  //     this.ngZone.run(() => {
  //       this.appInit.initialized();
  //     });
  //   }
  // }
  //
  // async resetAndRestart() {
  //   await this.settingsService.reset();
  //   await this.electronService.ipcRenderer.invoke('restart');
  // }
}
