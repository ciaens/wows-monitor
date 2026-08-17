import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, inject, Input, Output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CWClanSearchAppModel } from '@generated/models/c-w-clan-search-app-model';
import { ClansApiService } from '@generated/services';
import { TranslocoPipe } from '@jsverse/transloco';
import { shareReplayRefCount, switchMapCatchError } from '@stewie/framework/common';
import { AutoCompleteModule } from 'primeng/autocomplete';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged, filter } from 'rxjs/operators';

@Component({
  selector: 'app-clan-search',
  templateUrl: './clan-search.component.html',
  standalone: true,
  imports: [
    AutoCompleteModule,
    AsyncPipe,
    TranslocoPipe,
    FormsModule
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ClanSearchComponent {

  private readonly clansApi = inject(ClansApiService);

  protected readonly autoCompleteSubject = new Subject<string>();
  protected readonly autoCompleteResult$ = this.autoCompleteSubject.pipe(
    filter(q => q?.length >= 2),
    debounceTime(300),
    distinctUntilChanged(),
    switchMapCatchError(query => this.clansApi.autocomplete({ query })),
    shareReplayRefCount(1)
  );

  selection = signal<CWClanSearchAppModel | null>(null);

  @Input()
  placeholder?: string;

  @Output()
  clanSelected = new EventEmitter<number>();

  onSelect(event: CWClanSearchAppModel) {
    this.clanSelected.emit(event.id);
    this.selection.set(null);
  }
}
