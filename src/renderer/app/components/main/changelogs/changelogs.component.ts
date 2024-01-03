import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { ChangelogAppModel } from '@generated/models';
import { TranslateModule } from '@ngx-translate/core';
import { SettingsService } from '@services/settings.service';
import { ShowOnDirective } from '@stewie/framework';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { DropdownModule } from 'primeng/dropdown';
import { firstValueFrom } from 'rxjs';
import { getRouteData } from '../../../rxjs-helpers';
import { ChangelogComponent } from './changelog/changelog.component';

@Component({
  templateUrl: './changelogs.component.html',
  standalone: true,
  imports: [
    CardModule,
    ShowOnDirective,
    DropdownModule,
    AsyncPipe,
    ButtonModule,
    TranslateModule,
    ChangelogComponent
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ChangelogsComponent {

  selectedId = signal<number | undefined | null>(null);
  changelogs$ = getRouteData<ChangelogAppModel[]>('changelogs');

  constructor(public route: ActivatedRoute, private settingsService: SettingsService) {
    this.changelogs$.pipe(takeUntilDestroyed()).subscribe(changelogs => {
      this.selectedId.set(changelogs[0].id);
    });
  }

  isSeen(changelogId: number) {
    return this.settingsService.form.seenChangelogs.value?.some(id => changelogId == id);
  }

  selectChangelog(changelogId: number) {
    this.selectedId.set(changelogId);
    this.settingsService.form.seenChangelogs.value?.push(changelogId);
    this.settingsService.form.seenChangelogs.updateValueAndValidity({ emitEvent: true });
  }

  async markAllAsSeen() {
    const changelogs = await firstValueFrom(this.changelogs$);
    this.settingsService.form.seenChangelogs.value?.push(...changelogs.map(c => c.id));
    this.settingsService.form.seenChangelogs.updateValueAndValidity({ emitEvent: true });
  }
}
