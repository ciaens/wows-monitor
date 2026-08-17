import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { ClanRatingAppModel } from '@generated/models';
import { ClanLeaguePipe } from '@generated/pipes/clan-league-pipe';
import { TranslocoPipe } from '@jsverse/transloco';
import { RomanPipe } from '@shared/pipes/roman.pipe';

@Component({
  selector: 'app-clanrating-info',
  templateUrl: './clanrating-info.component.html',
  standalone: true,
  imports: [
    TranslocoPipe,
    RomanPipe,
    DecimalPipe,
    ClanLeaguePipe
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ClanratingInfoComponent {

  @Input({ required: true })
  rating?: ClanRatingAppModel | null;
}
