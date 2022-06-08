import { Component } from '@angular/core';
import { CwHistoryListService } from '@services/cw-history-list.service';
import { LivefeedService } from '@services/livefeed.service';
import { ClanwarsComponent } from '../clanwars.component';

@Component({
  selector: 'app-livefeed-filter',
  templateUrl: './livefeed-filter.component.html'
})
export class LivefeedFilterComponent {

  constructor(
    public clanwars: ClanwarsComponent,
    public service: LivefeedService,
    public cwService: CwHistoryListService
  ) {
  }
}
