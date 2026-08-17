import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TeamStatBaseComponent } from '@components/main/monitor/team/team-stat-base/team-stat-base.component';
import { faTrophy } from '@fortawesome/free-solid-svg-icons/faTrophy';
import { StatType } from '@generated/enums/stat-type';
import { TranslocoPipe } from '@jsverse/transloco';
import { ValueLabelComponent } from '../../value-label/value-label.component';

@Component({
  selector: 'team-stat-acc-wr',
  templateUrl: './team-stat-acc-wr.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    DecimalPipe,
    TranslocoPipe,
    ValueLabelComponent
  ],
  standalone: true
})
export class TeamStatAccWrComponent extends TeamStatBaseComponent {

  protected readonly icon = faTrophy;

  constructor() {
    super(StatType.AccWr);
  }
}
