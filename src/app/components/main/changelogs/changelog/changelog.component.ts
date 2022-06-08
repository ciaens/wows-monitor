import { Component, Input, Optional } from '@angular/core';
import { ChangelogService } from '@generated/services';
import { filterNotNull, InputObservable, shareReplayRefCount, switchMapCatchError } from '@stewie/framework';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { BehaviorSubject, merge, Observable } from 'rxjs';

@Component({
  selector: 'app-changelog',
  templateUrl: './changelog.component.html'
})
export class ChangelogComponent {

  private dialogId$ = new BehaviorSubject<number | null>(null);

  @Input()
  @InputObservable()
  id: number;
  id$!: Observable<number>;

  changelog$ = merge(this.id$, this.dialogId$)
    .pipe(filterNotNull(), switchMapCatchError(id => this.changelogService.changelogDetail({ id })), shareReplayRefCount(1));

  constructor(
    @Optional() public ref: DynamicDialogRef,
    @Optional() private dialogConfig: DynamicDialogConfig,
    private changelogService: ChangelogService
  ) {
    if (this.dialogConfig) {
      this.dialogId$.next(this.dialogConfig.data.changelog as number);
    }
  }
}
