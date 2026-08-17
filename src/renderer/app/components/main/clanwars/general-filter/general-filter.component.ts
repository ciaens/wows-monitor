import { AsyncPipe, NgIf } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, Input } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ClanLeague } from '@generated/enums/clan-league';
import { RatingTeam } from '@generated/enums/rating-team';
import { Region } from '@generated/enums/region';
import { ClanLeaguePipe } from '@generated/pipes/clan-league-pipe';
import { RatingTeamPipe } from '@generated/pipes/rating-team-pipe';
import { RegionPipe } from '@generated/pipes/region-pipe';
import { ClansApiService } from '@generated/services/clans-api.service';
import { TranslocoPipe } from '@jsverse/transloco';
import { CwHistoryListService } from '@services/cw-history-list.service';
import { RomanPipe } from '@shared/pipes/roman.pipe';
import { shareReplayRefCount } from '@stewie/framework/common';
import { getEnumSelectItems } from '@shared/framework-compat';
import { SelectItem } from 'primeng/api';
import { SelectModule } from 'primeng/select';
import { MultiSelectModule } from 'primeng/multiselect';

@Component({
  selector: 'app-general-filter',
  templateUrl: './general-filter.component.html',
  standalone: true,
  imports: [
    TranslocoPipe,
    MultiSelectModule,
    ReactiveFormsModule,
    NgIf,
    RegionPipe,
    ClanLeaguePipe,
    RomanPipe,
    SelectModule,
    AsyncPipe,
    RatingTeamPipe
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class GeneralFilterComponent {

  protected readonly clansApi = inject(ClansApiService);
  protected readonly listService = inject(CwHistoryListService);

  protected readonly divisionOptions: SelectItem[] = [
    {
      label: '1',
      value: 1
    },
    {
      label: '2',
      value: 2
    },
    {
      label: '3',
      value: 3
    }
  ];

  protected readonly regions = getEnumSelectItems(() => Region).filter(v => [Region.EU, Region.NA, Region.RU, Region.APAC].includes(v.value));
  protected readonly leagues = getEnumSelectItems(() => ClanLeague);
  protected readonly teams = getEnumSelectItems(() => RatingTeam).filter(v => v.value !== RatingTeam.None);
  protected readonly seasons$ = this.clansApi.seasons({}).pipe(shareReplayRefCount(1));

  @Input()
  isHistory = false;

  @Input()
  isClan = false;
}
