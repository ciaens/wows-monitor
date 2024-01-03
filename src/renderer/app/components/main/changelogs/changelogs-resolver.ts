import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { ChangelogAppModel } from '@generated/models';
import { ChangelogApiService } from '@generated/services';
import { SettingsService } from '@services/settings.service';

export function changelogsResolver(): ReturnType<ResolveFn<ChangelogAppModel[]>> {
  return inject(ChangelogApiService).list(inject(SettingsService).form.monitorConfig.allowBeta.value ? { channel: 'beta' } : {});
}
