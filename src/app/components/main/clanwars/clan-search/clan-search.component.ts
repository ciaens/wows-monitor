import { ChangeDetectionStrategy, ChangeDetectorRef, Component, EventEmitter, Input, Output } from '@angular/core';
import { ClansService } from '@generated/services';
import { shareReplayRefCount, switchMapCatchError } from '@stewie/framework';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged, filter } from 'rxjs/operators';

@Component({
  selector: 'app-clan-search',
  templateUrl: './clan-search.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ClanSearchComponent {

  autoCompleteQuery$ = new Subject<string>();
  autoCompleteResult$ = this.autoCompleteQuery$.pipe(
    filter(q => q?.length > 2),
    debounceTime(300),
    distinctUntilChanged(),
    switchMapCatchError(query => this.clansService.clansAutocomplete({ query })),
    shareReplayRefCount(1)
  );

  selection = null;

  @Input()
  placeholder: string;

  @Output()
  clanSelected = new EventEmitter<number>();
  
  constructor(
    private clansService: ClansService,
    private cd: ChangeDetectorRef
  ) {
  }

  onSelect(event: any) {
    this.clanSelected.emit(event.id);
    this.selection = null;
    this.cd.markForCheck();
  }
}
