import { Component, Input } from '@angular/core';
import { CwHistoryListService } from '@services/cw-history-list.service';
import { ClanwarsComponent } from '../clanwars.component';

@Component({
  selector: 'app-general-filter',
  templateUrl: './general-filter.component.html'
})
export class GeneralFilterComponent {

  @Input()
  isHistory = false;

  @Input()
  isClan = false;

  constructor(
    public clanwars: ClanwarsComponent,
    public service: CwHistoryListService) {
  }
}
