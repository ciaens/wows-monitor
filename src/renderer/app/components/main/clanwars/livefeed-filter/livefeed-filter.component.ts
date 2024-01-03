import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { CwHistoryListService } from '@services/cw-history-list.service';
import { LivefeedService } from '@services/livefeed.service';
import { InputSwitchModule } from 'primeng/inputswitch';
import { FavoriteInputComponent } from './favorite-input/favorite-input.component';

@Component({
  selector: 'app-livefeed-filter',
  templateUrl: './livefeed-filter.component.html',
  standalone: true,
  imports: [
    InputSwitchModule,
    TranslateModule,
    ReactiveFormsModule,
    FavoriteInputComponent
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LivefeedFilterComponent {

  protected readonly service = inject(LivefeedService);
  protected readonly listService = inject(CwHistoryListService);
}
