import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faFolder } from '@fortawesome/free-solid-svg-icons';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { DirectoryService } from '@services/electron/directory.service';
import { ELECTRON_API } from '@services/interfaces/electron-api.interface';
import { DialogService } from 'primeng/dynamicdialog';
import { TooltipModule } from 'primeng/tooltip';
import { PathPickerDialogComponent } from './path-picker-dialog/path-picker-dialog.component';

@Component({
  selector: 'app-path-picker',
  templateUrl: './path-picker.component.html',
  standalone: true,
  imports: [
    TranslocoPipe,
    TooltipModule,
    FaIconComponent
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PathPickerComponent {

  private readonly ds = inject(DirectoryService);
  private readonly dialogService = inject(DialogService);
  private readonly translate = inject(TranslocoService);
  private readonly electronApi = inject(ELECTRON_API);
  protected readonly status = toSignal(this.electronApi.events.directoryStatus);

  folderIcon = faFolder;

  openDialog() {
    this.dialogService.open(PathPickerDialogComponent, {
      styleClass: 'dialogPopup desktop',
      header: this.translate.translate('pathPicker.dialogHeader'),
      showHeader: true,
      dismissableMask: true,
      style: {
        maxWidth: '600px'
      }
    });
  }
}
