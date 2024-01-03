import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TeamStatBaseComponent } from '@components/main/monitor/team/team-stat-base/team-stat-base.component';
import { faTrophy } from '@fortawesome/free-solid-svg-icons/faTrophy';
import { StatType } from '@generated/enums/stat-type';
import { TranslateModule } from '@ngx-translate/core';
import { ValueLabelComponent } from '../../value-label/value-label.component';

@Component({
  selector: 'team-stat-ship-wr',
  templateUrl: './team-stat-ship-wr.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    DecimalPipe,
    TranslateModule,
    ValueLabelComponent
  ],
  standalone: true
})
export class TeamStatShipWrComponent extends TeamStatBaseComponent {

  protected readonly icon = faTrophy;

  constructor() {
    super(StatType.Wr);
  }

}

