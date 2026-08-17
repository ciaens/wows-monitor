import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { TranslocoPipe } from '@jsverse/transloco';
import { CwHistoryListService } from '@services/cw-history-list.service';
import { LivefeedService } from '@services/livefeed.service';
import { ToggleSwitchModule } from 'primeng/toggleswitch';
import { FavoriteInputComponent } from './favorite-input/favorite-input.component';

@Component({
  selector: 'app-livefeed-filter',
  templateUrl: './livefeed-filter.component.html',
  standalone: true,
  imports: [
    ToggleSwitchModule,
    TranslocoPipe,
    ReactiveFormsModule,
    FavoriteInputComponent
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LivefeedFilterComponent {

  protected readonly service = inject(LivefeedService);
  protected readonly listService = inject(CwHistoryListService);
}
