import { Component } from '@angular/core';
import { faChevronUp } from '@fortawesome/free-solid-svg-icons';
import { RatingTeam, Region } from '@generated/models';
import { ClansService } from '@generated/services';
import { ScrollService } from '@services/scroll.service';
import { shareReplayRefCount } from '@stewie/framework';
import { SelectItem } from 'primeng/api';

@Component({
  selector: 'app-clanwars',
  templateUrl: './clanwars.component.html'
})
export class ClanwarsComponent {

  regionOptions: SelectItem[] = [
    {
      label: Region.EU.toString(),
      value: Region.EU
    },
    {
      label: Region.NA.toString(),
      value: Region.NA
    },
    {
      label: Region.RU.toString(),
      value: Region.RU
    },
    {
      label: Region.ASIA.toString(),
      value: Region.ASIA
    }
  ];

  divisionOptions: SelectItem[] = [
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

  leagueOptions: SelectItem[] = [
    {
      label: '0',
      value: 0
    },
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
    },
    {
      label: '4',
      value: 4
    }
  ];

  teamOptions: SelectItem[] = [
    {
      label: 'Alpha',
      value: RatingTeam.Alpha
    },
    {
      label: 'Bravo',
      value: RatingTeam.Bravo
    }
  ];

  seasonOptions$ = this.clansService.clansSeasons().pipe(shareReplayRefCount(1));

  faChevronUp = faChevronUp;

  constructor(
    private clansService: ClansService,
    public scrollService: ScrollService) {
  }
}
