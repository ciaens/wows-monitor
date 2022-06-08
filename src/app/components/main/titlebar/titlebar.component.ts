import { AfterViewInit, Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { staticValues } from '@environments/static-values';
import { faWindowClose, faWindowMaximize, faWindowMinimize, faWindowRestore } from '@fortawesome/free-solid-svg-icons';
import { ElectronService, ElectronServiceToken } from '@interfaces/electron.service';
import { Subject } from 'rxjs';

declare type WindowState = {
  maximizable: boolean;
  isMaximized: boolean;
  minimizable: boolean;
  closable: boolean;
}

@Component({
  selector: 'app-titlebar',
  templateUrl: './titlebar.component.html'
})
export class TitlebarComponent implements OnInit {

  closeIcon = faWindowClose;
  maximizeIcon = faWindowMaximize;
  restoreIcon = faWindowRestore;
  minimizeIcon = faWindowMinimize;

  title = staticValues.applicationName;

  constructor(@Inject(ElectronServiceToken) private electronService: ElectronService) {

  }

  private checkState = new Subject();
  public windowState: WindowState;

  ngOnInit() {
    this.electronService.ipcRenderer
      .on('win-show', () => this.checkState.next(true))
      .on('win-maximize', () => this.checkState.next(true))
      .on('win-unmaximize', () => this.checkState.next(true))
      .on('win-minimize', () => this.checkState.next(true))
      .on('win-restore', () => this.checkState.next(true))
      .on('win-resized', () => this.checkState.next(true))
      .on('win-move', () => this.checkState.next(true));

    this.checkState
      //.pipe(debounceTime(10))
      .subscribe(() => this.resolveState());
    this.checkState.next(true);
  }

  private async resolveState() {
    this.windowState = await this.electronService.ipcRenderer.invoke('get-win-state');
  }

  async minimize() {
    if (this.windowState.minimizable) {
      await this.electronService.ipcRenderer.invoke('minimize-win');
    }
  }

  async maximize() {
    if (this.windowState.maximizable && !this.windowState.isMaximized) {
      await this.electronService.ipcRenderer.invoke('maximize-win');
    } else {
      await this.electronService.ipcRenderer.invoke('restore-win');
    }
  }

  async close() {
    if (this.windowState.closable) {
      await this.electronService.ipcRenderer.invoke('close-win');
    }
  }
}
