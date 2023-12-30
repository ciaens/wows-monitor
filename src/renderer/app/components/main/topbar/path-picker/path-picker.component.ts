import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faFolder } from '@fortawesome/free-solid-svg-icons';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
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
    TranslateModule,
    TooltipModule,
    FaIconComponent
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PathPickerComponent {

  private readonly ds = inject(DirectoryService);
  private readonly dialogService = inject(DialogService);
  private readonly translate = inject(TranslateService);
  private readonly electronApi = inject(ELECTRON_API);
  protected readonly status = toSignal(this.electronApi.events.directoryStatus);

  folderIcon = faFolder;

  constructor() {
    this.electronApi.events.infoFileUpdated.subscribe((i) => console.log('Info', i));
    // let subscribtion: Subscription;
    //
    // this.signalrService.gatewayStatus$.subscribe(s => {
    //   if (s === SignalrStatus.Connected) {
    //     subscribtion = combineLatest([
    //       this.directoryService.$changeDetected,
    //       this.directoryService.$status.pipe(filter(ss => ss != null))
    //     ]).pipe(takeUntilDestroyed()).subscribe(arr => {
    //       if (arr.length === 2 && arr[0] != null) {
    //         this.apiService.sendStats(arr[0], arr[1].region!).subscribe({
    //           error: (err: any) => {
    //             this.logger.error('Error during api call', err);
    //           }
    //         });
    //       } else {
    //         this.signalrService.resetInfo();
    //       }
    //     });
    //   } else {
    //     if (subscribtion) {
    //       subscribtion.unsubscribe();
    //     }
    //   }
    // });
  }


  openDialog() {
    this.dialogService.open(PathPickerDialogComponent, {
      styleClass: 'dialogPopup desktop',
      header: this.translate.instant('pathPicker.dialogHeader'),
      showHeader: true,
      dismissableMask: true,
      style: {
        maxWidth: '600px'
      }
    });
  }
}
