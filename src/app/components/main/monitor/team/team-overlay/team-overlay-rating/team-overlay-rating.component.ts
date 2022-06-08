import { Component, Input } from '@angular/core';
import { ClanRatingAppModel } from '@generated/models';
import { Region } from '@generated/models/region';

@Component({
  selector: 'app-team-overlay-rating',
  templateUrl: './team-overlay-rating.component.html'
})
export class TeamOverlayRatingComponent {

  @Input()
  rating: ClanRatingAppModel;

  @Input()
  region: Region;

  @Input()
  leading: boolean;

  constructor() {

  }

}
