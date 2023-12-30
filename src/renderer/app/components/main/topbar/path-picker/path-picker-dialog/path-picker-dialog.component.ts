import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ReactiveFormsModule } from '@angular/forms';
import { RegionPipe } from '@generated/pipes/region-pipe';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { ELECTRON_API } from '@services/interfaces/electron-api.interface';
import { SettingsService } from '@services/settings.service';
import { SanitizeHtmlPipe } from '@stewie/framework';
import { SelectItem } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { DropdownModule } from 'primeng/dropdown';
import { InputTextModule } from 'primeng/inputtext';
import { TableModule } from 'primeng/table';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-path-picker-dialog',
  templateUrl: './path-picker-dialog.component.html',
  standalone: true,
  imports: [
    TranslateModule,
    SanitizeHtmlPipe,
    InputTextModule,
    AsyncPipe,
    ButtonModule,
    DropdownModule,
    ReactiveFormsModule,
    TableModule
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PathPickerDialogComponent {

  private readonly electronApi = inject(ELECTRON_API);
  protected readonly settingsService = inject(SettingsService);
  private readonly translateService = inject(TranslateService);
  protected readonly paths = toSignal(this.settingsService.form.configtoolConfig.clientPaths.value$.pipe(map(v => v.filter(p => p))));
  protected readonly options: SelectItem[] = [
    {
      label: this.settingsService.form.mainClient.value!,
      value: this.settingsService.form.mainClient.value
    },
    ...this.settingsService.form.configtoolConfig.clientPaths.value.map(p => <SelectItem>{ label: p, value: p })];

  additionalInformation$ = this.electronApi.events.directoryStatus.pipe(map(ad => {
    if (!ad) {
      return null;
    }

    return [
      {
        label: this.translateService.get('pathPicker.additionalInfo.region'),
        value: this.translateService.instant(new RegionPipe().transform(ad.region))
      },
      { label: this.translateService.get('pathPicker.additionalInfo.clientVersion'), value: ad.clientVersion },
      { label: this.translateService.get('pathPicker.additionalInfo.folderVersion'), value: ad.folderVersion },
      { label: this.translateService.get('pathPicker.additionalInfo.replaysPathBase'), value: ad.replaysPathBase },
      { label: this.translateService.get('pathPicker.additionalInfo.preferencesPathBase'), value: ad.preferencesPathBase },
      { label: this.translateService.get('pathPicker.additionalInfo.replaysFoldersFound'), value: ad.replaysFoldersFound ?? false },
      { label: this.translateService.get('pathPicker.additionalInfo.replaysVersioned'), value: ad.replaysVersioned },
      { label: this.translateService.get('pathPicker.additionalInfo.replaysFolders'), value: ad.replaysFolders?.join('\r\n') }
    ];
  }));


  async pickPath() {
    const odr = await this.electronApi.invoke('openFileDialog', {
      properties: ['openDirectory']
    });

    if (odr && odr.filePaths && odr.filePaths.length > 0) {
      // this.ngZone.run(() => {
      const path = odr.filePaths[0];
      // this.logger.debug('Directory selected', path);
      this.settingsService.form.mainClient.setValue(path);
      this.settingsService.form.selectedDirectory.setValue(path);
      // });
    }
  }
}
