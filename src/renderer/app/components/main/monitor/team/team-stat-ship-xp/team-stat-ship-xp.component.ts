import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TeamStatBaseComponent } from '@components/main/monitor/team/team-stat-base/team-stat-base.component';
import { faLightbulb } from '@fortawesome/free-solid-svg-icons/faLightbulb';
import { StatType } from '@generated/enums/stat-type';
import { TranslocoPipe } from '@jsverse/transloco';
import { ValueLabelComponent } from '../../value-label/value-label.component';

@Component({
  selector: 'team-stat-ship-xp',
  templateUrl: './team-stat-ship-xp.component.html',
  standalone: true,
  imports: [
    ValueLabelComponent,
    TranslocoPipe,
    DecimalPipe
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TeamStatShipXpComponent extends TeamStatBaseComponent {

  protected readonly icon = faLightbulb;

  constructor() {
    super(StatType.AvgXp);
  }

}
