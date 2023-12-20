import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CwHistoryListService } from '@services/cw-history-list.service';

@Component({
  selector: 'app-history',
  templateUrl: './history.component.html'
})
export class HistoryComponent implements OnInit {

  constructor(public service: CwHistoryListService,
              private router: Router) {
  }

  ngOnInit() {
  }

  clanSelected(clanId: number) {
    if (this.service.form.season.value) {
      this.router.navigateByUrl(`/clanwars/${clanId}/${this.service.form.season.value}`);
    } else {
      this.router.navigateByUrl('/clanwars/' + clanId);
    }
  }

}
