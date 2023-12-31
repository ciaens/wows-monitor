import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TeamStatBaseComponent } from '@components/main/monitor/team/team-stat-base/team-stat-base.component';
import { faGavel } from '@fortawesome/free-solid-svg-icons';
import { StatType } from '@generated/enums';
import { TranslateModule } from '@ngx-translate/core';
import { ValueLabelComponent } from '../../value-label/value-label.component';

@Component({
  selector: 'team-stat-acc-battles',
  templateUrl: './team-stat-acc-battles.component.html',
  standalone: true,
  imports: [
    DecimalPipe,
    TranslateModule,
    ValueLabelComponent
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TeamStatAccBattlesComponent extends TeamStatBaseComponent {

  protected readonly icon = faGavel;

  constructor() {
    super(StatType.AccBattles);
  }
}
