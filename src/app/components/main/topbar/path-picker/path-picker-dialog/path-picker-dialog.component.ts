import { Component, Inject, NgZone, OnInit } from '@angular/core';
import { DirectoryService, DirectoryServiceToken } from '@interfaces/directory.service';
import { ElectronService, ElectronServiceToken } from '@interfaces/electron.service';
import { LoggerService, LoggerServiceToken } from '@interfaces/logger.service';
import { TranslateService } from '@ngx-translate/core';
import { SettingsService } from '@services/settings.service';
import { RegionPipe } from '@shared/pipes/region.pipe';
import { SelectItem } from 'primeng/api';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-path-picker-dialog',
  templateUrl: './path-picker-dialog.component.html'
})
export class PathPickerDialogComponent implements OnInit {

  paths = this.settingsService.form.configtoolConfig.clientPaths.value.filter(p => p);
  options: SelectItem[] = [];

  additionalInformation$ = this.directoryService.$status.pipe(map(ad => {
    if (!ad) {
      return null;
    }

    return [
      { label: this.translateService.get('pathPicker.additionalInfo.region'), value: new RegionPipe().transform(ad.region) },
      { label: this.translateService.get('pathPicker.additionalInfo.clientVersion'), value: ad.clientVersion },
      { label: this.translateService.get('pathPicker.additionalInfo.folderVersion'), value: ad.folderVersion },
      { label: this.translateService.get('pathPicker.additionalInfo.replaysPathBase'), value: ad.replaysPathBase },
      { label: this.translateService.get('pathPicker.additionalInfo.preferencesPathBase'), value: ad.preferencesPathBase },
      { label: this.translateService.get('pathPicker.additionalInfo.replaysFoldersFound'), value: ad.replaysFoldersFound },
      { label: this.translateService.get('pathPicker.additionalInfo.replaysVersioned'), value: ad.replaysVersioned },
      { label: this.translateService.get('pathPicker.additionalInfo.replaysFolders'), value: ad.replaysFolders?.join('\r\n') }
    ];
  }));

  constructor(
    @Inject(ElectronServiceToken) private electronService: ElectronService,
    @Inject(DirectoryServiceToken) public directoryService: DirectoryService,
    private translateService: TranslateService,
    public settingsService: SettingsService,
    private ngZone: NgZone,
    @Inject(LoggerServiceToken) private logger: LoggerService
  ) {

  }

  ngOnInit() {
    this.setOptions();
  }

  async pickPath() {
    const odr = await this.electronService.showOpenDialog({
      // defaultPath: this.settingsService.form.selectedDirectory.model,
      properties: ['openDirectory']
    });
    if (odr && odr.filePaths && odr.filePaths.length > 0) {
      this.ngZone.run(() => {
        const path = odr.filePaths[0];
        this.logger.debug('Directory selected', path);
        this.settingsService.form.mainClient.setValue(path);
        this.settingsService.form.selectedDirectory.setValue(path);
        this.setOptions();
      });
    }
  }

  private setOptions() {
    this.options = [{ label: this.settingsService.form.mainClient.value, value: this.settingsService.form.mainClient.value },
      ...this.settingsService.form.configtoolConfig.clientPaths.value.map(p => <SelectItem> { label: p, value: p })];
  }
}
