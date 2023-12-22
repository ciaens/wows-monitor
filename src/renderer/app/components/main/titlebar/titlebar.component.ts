import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faWindowClose, faWindowMaximize, faWindowMinimize, faWindowRestore } from '@fortawesome/free-solid-svg-icons';
import { TranslateModule } from '@ngx-translate/core';
import { ELECTRON_API } from '@services/interfaces/electron-api.interface';
import { firstValueFrom, from, merge, Observable, switchMap } from 'rxjs';
import { debounceTime, shareReplay, startWith } from 'rxjs/operators';
import { type CurrentWindowState } from '../../../../../preload/models/current-window-state';


@Component({
  selector: 'app-titlebar',
  templateUrl: './titlebar.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    TranslateModule,
    AsyncPipe,
    FaIconComponent
  ],
  standalone: true
})
export class TitlebarComponent {

  protected closeIcon = faWindowClose;
  protected maximizeIcon = faWindowMaximize;
  protected restoreIcon = faWindowRestore;
  protected minimizeIcon = faWindowMinimize;
  protected windowState$: Observable<CurrentWindowState>;

  private electronApi = inject(ELECTRON_API);

  constructor() {
    this.windowState$ = merge(
      this.electronApi.events.windowShowed,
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
