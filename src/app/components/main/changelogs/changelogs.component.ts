import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ChangelogAppModel } from '@generated/models';
import { SettingsService } from '@services/settings.service';
import { map, take } from 'rxjs/operators';

@Component({
  templateUrl: './changelogs.component.html'
})
export class ChangelogsComponent implements OnInit {

  selectedId: number;
  changelogs = this.route.data.pipe(map(d => d.changelogs as ChangelogAppModel[]));

  constructor(public route: ActivatedRoute, private settingsService: SettingsService) {
  }

  ngOnInit() {
    this.changelogs.subscribe(changelogs => {
      this.selectedId = changelogs[0].id;
    });
  }

  isSeen(changelogId: number) {
    return this.settingsService.form.seenChangelogs.value?.some(id => changelogId == id);
  }

  selectChangelog(changelogId: number) {
    this.selectedId = changelogId;
    this.settingsService.form.seenChangelogs.value?.push(changelogId);
    this.settingsService.form.seenChangelogs.updateValueAndValidity({ emitEvent: true });
  }

  async markAllAsSeen() {
    const changelogs = await this.changelogs.pipe(take(1)).toPromise();
    this.settingsService.form.seenChangelogs.value?.push(...changelogs.map(c => c.id));
    this.settingsService.form.seenChangelogs.updateValueAndValidity({ emitEvent: true });
  }
}
