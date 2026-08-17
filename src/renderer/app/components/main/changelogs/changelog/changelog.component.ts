import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, Input } from '@angular/core';
import { ChangelogAppModel } from '@generated/models/changelog-app-model';
import { ChangelogApiService } from '@generated/services';
import { TranslocoPipe } from '@jsverse/transloco';
import { ShowdownComponent } from '@shared/components/showdown/showdown.component';
import { ExternalLinkDirective } from '@shared/directives/external-link.directive';
import { filterNotNull, shareReplayRefCount, switchMapCatchError } from '@stewie/framework/common';
import { InputObservable } from '@shared/framework-compat';
import { ButtonModule } from 'primeng/button';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { BehaviorSubject, merge, Observable } from 'rxjs';

@Component({
  selector: 'app-changelog',
  templateUrl: './changelog.component.html',
  imports: [
    ExternalLinkDirective,
    ButtonModule,
    TranslocoPipe,
    AsyncPipe,
    ShowdownComponent
  ],
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ChangelogComponent {

  protected readonly ref = inject(DynamicDialogRef, { optional: true });
  private readonly dialogConfig = inject(DynamicDialogConfig<ChangelogAppModel>, { optional: true });
  private readonly changelogApi = inject(ChangelogApiService);

  private readonly dialogIdSubject = new BehaviorSubject<number | null | undefined>(null);

  @Input()
  @InputObservable()
  id?: number | null;
  id$!: Observable<number | null | undefined>;

  protected readonly changelog$ = merge(this.id$, this.dialogIdSubject)
    .pipe(filterNotNull(), switchMapCatchError(id => this.changelogApi.detail({ id })), shareReplayRefCount(1));

  constructor() {
    if (this.dialogConfig) {
      this.dialogIdSubject.next(this.dialogConfig.data?.id);
    }
  }
}
