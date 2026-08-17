import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ReactiveFormsModule } from '@angular/forms';
import { RegionPipe } from '@generated/pipes/region-pipe';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { ELECTRON_API } from '@services/interfaces/electron-api.interface';
import { SettingsService } from '@services/settings.service';
import { SanitizeHtmlPipe } from '@stewie/framework/common';
import { SelectItem } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { SelectModule } from 'primeng/select';
import { InputGroupModule } from 'primeng/inputgroup';
import { InputGroupAddonModule } from 'primeng/inputgroupaddon';
import { InputTextModule } from 'primeng/inputtext';
import { PopoverModule } from 'primeng/popover';
import { TableModule } from 'primeng/table';
import { TooltipModule } from 'primeng/tooltip';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-path-picker-dialog',
  templateUrl: './path-picker-dialog.component.html',
  standalone: true,
  imports: [
    TranslocoPipe,
    SanitizeHtmlPipe,
    InputTextModule,
    AsyncPipe,
    ButtonModule,
    SelectModule,
    ReactiveFormsModule,
    TableModule,
    TooltipModule,
    PopoverModule,
    InputGroupModule,
    InputGroupAddonModule
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PathPickerDialogComponent {

  private readonly electronApi = inject(ELECTRON_API);
  protected readonly settingsService = inject(SettingsService);
  private readonly translateService = inject(TranslocoService);
  protected readonly paths = toSignal(this.settingsService.form.clients.$.value.pipe(map(v => v ?? []),
    map(v => v.filter(p => p))), { requireSync: true });
  protected readonly options = computed(() => {
    return this.paths().map(p => ({ value: p, label: p } as SelectItem));
  });

  additionalInformation$ = this.electronApi.events.directoryStatus.pipe(map(ad => {
    if (!ad) {
      return null;
    }

    return [
      {
        label: this.translateService.selectTranslate('pathPicker.additionalInfo.region'),
        value: this.translateService.translate(new RegionPipe().transform(ad.region) ?? 'enums.region.-1')
      },
      { label: this.translateService.selectTranslate('pathPicker.additionalInfo.clientVersion'), value: ad.clientVersion },
      { label: this.translateService.selectTranslate('pathPicker.additionalInfo.folderVersion'), value: ad.folderVersion },
      { label: this.translateService.selectTranslate('pathPicker.additionalInfo.replaysPathBase'), value: ad.replaysPathBase },
      { label: this.translateService.selectTranslate('pathPicker.additionalInfo.preferencesPathBase'), value: ad.preferencesPathBase },
      { label: this.translateService.selectTranslate('pathPicker.additionalInfo.replaysFoldersFound'), value: ad.replaysFoldersFound ?? false },
      { label: this.translateService.selectTranslate('pathPicker.additionalInfo.replaysVersioned'), value: ad.replaysVersioned },
      { label: this.translateService.selectTranslate('pathPicker.additionalInfo.replaysFolders'), value: ad.replaysFolders?.join('\r\n') }
    ];
  }));


  async pickPath() {
    const odr = await this.electronApi.invoke('openFileDialog', {
      properties: ['openDirectory']
    });

    if (odr && odr.filePaths && odr.filePaths.length > 0) {
      const path = odr.filePaths[0];
      this.settingsService.form.selectedDirectory.setValue(path);
      const clients = this.settingsService.form.clients.value ?? [];
      clients[0] = path;
      this.settingsService.form.clients.setValue([...clients]);
    }
  }

  async addClient() {
    const odr = await this.electronApi.invoke('openFileDialog', {
      properties: ['openDirectory']
    });

    if (odr && odr.filePaths && odr.filePaths.length > 0) {
      const path = odr.filePaths[0];
      const clients = this.settingsService.form.clients.value ?? [];
      clients.push(path);
      this.settingsService.form.clients.setValue([...clients]);
    }
  }

  async removeClient(index: number) {
    const clients = this.settingsService.form.clients.value ?? [];
    try {
      clients.splice(index, 1);
      this.settingsService.form.clients.setValue([...clients]);
      this.settingsService.form.selectedDirectory.setValue(clients.length > 0 ? clients[0] : null);
    } catch {
    }

  }
}
