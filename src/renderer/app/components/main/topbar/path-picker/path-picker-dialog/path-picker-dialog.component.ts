import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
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
import { InputGroupModule } from 'primeng/inputgroup';
import { InputGroupAddonModule } from 'primeng/inputgroupaddon';
import { InputTextModule } from 'primeng/inputtext';
import { OverlayPanelModule } from 'primeng/overlaypanel';
import { TableModule } from 'primeng/table';
import { TooltipModule } from 'primeng/tooltip';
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
    TableModule,
    TooltipModule,
    OverlayPanelModule,
    InputGroupModule,
    InputGroupAddonModule
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PathPickerDialogComponent {

  private readonly electronApi = inject(ELECTRON_API);
  protected readonly settingsService = inject(SettingsService);
  private readonly translateService = inject(TranslateService);
  protected readonly paths = toSignal(this.settingsService.form.clients.value$.pipe(map(v => v ?? []),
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
        label: this.translateService.get('pathPicker.additionalInfo.region'),
        value: this.translateService.instant(new RegionPipe().transform(ad.region) ?? 'enums.region.-1')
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
