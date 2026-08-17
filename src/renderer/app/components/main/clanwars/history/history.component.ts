import { JsonPipe, NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ClansApiService } from '@generated/services/clans-api.service';
import { TranslocoPipe } from '@jsverse/transloco';
import { CwHistoryListService } from '@services/cw-history-list.service';
import { shareReplayRefCount } from '@stewie/framework/common';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { ToggleSwitchModule } from 'primeng/toggleswitch';
import { PaginatorModule } from 'primeng/paginator';
import { SkeletonModule } from 'primeng/skeleton';
import { ClanSearchComponent } from '../clan-search/clan-search.component';
import { GeneralFilterComponent } from '../general-filter/general-filter.component';
import { FavoriteInputComponent } from '../livefeed-filter/favorite-input/favorite-input.component';
import { MatchItemComponent } from '../match-item/match-item.component';

@Component({
  selector: 'app-history',
  templateUrl: './history.component.html',
  standalone: true,
  imports: [
    TranslocoPipe,
    CardModule,
    ButtonModule,
    PaginatorModule,
    NgTemplateOutlet,
    SkeletonModule,
    JsonPipe,
    MatchItemComponent,
    GeneralFilterComponent,
    ClanSearchComponent,
    ToggleSwitchModule,
    FavoriteInputComponent,
    ReactiveFormsModule
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HistoryComponent {

  protected readonly listService = inject(CwHistoryListService);
  private readonly router = inject(Router);

  constructor() {
    this.listService.reload();
  }

  clanSelected(clanId: number) {
    if (this.listService.form.season.value) {
      this.router.navigateByUrl(`/clanwars/${clanId}/${this.listService.form.season.value}`);
    } else {
      this.router.navigateByUrl('/clanwars/' + clanId);
    }
  }
}
