import { DecimalPipe, NgStyle } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { Region } from '@generated/enums/region';
import { ClanRatingAppModel } from '@generated/models';
import { TranslateModule } from '@ngx-translate/core';
import { RomanPipe } from '@shared/pipes/roman.pipe';

@Component({
  selector: 'app-team-overlay-rating',
  templateUrl: './team-overlay-rating.component.html',
  standalone: true,
  imports: [
    NgStyle,
    TranslateModule,
    RomanPipe,
    DecimalPipe
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TeamOverlayRatingComponent {

  @Input({ required: true })
  rating!: ClanRatingAppModel;

  @Input({ required: true })
  region!: Region;

  @Input()
  leading: boolean = false;

}
