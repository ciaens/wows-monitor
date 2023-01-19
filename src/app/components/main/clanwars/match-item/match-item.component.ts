import { Component, HostBinding, Input, OnInit } from '@angular/core';
import { CWMatchAppModel } from '@generated/models';

@Component({
  selector: 'app-match-item',
  templateUrl: './match-item.component.html'
})
export class MatchItemComponent implements OnInit {

  @Input()
  match: CWMatchAppModel;

  @Input()
  clanId: string;

  @HostBinding('class.normal')
  normal = true;

  @HostBinding('class.inverted')
  get inverted() {
    return !this.normal;
  }

  constructor() {
  }

  ngOnInit() {
    if (this.clanId) {
      if (parseInt(this.clanId, 0) === this.match.looserId) {
        this.normal = false;
      }
    }
  }

}
