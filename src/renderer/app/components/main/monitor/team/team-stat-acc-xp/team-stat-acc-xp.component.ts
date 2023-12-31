import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TeamStatBaseComponent } from '@components/main/monitor/team/team-stat-base/team-stat-base.component';
import { faLightbulb } from '@fortawesome/free-solid-svg-icons/faLightbulb';
import { StatType } from '@generated/enums/stat-type';
import { TranslateModule } from '@ngx-translate/core';
import { ValueLabelComponent } from '../../value-label/value-label.component';

@Component({
  selector: 'team-stat-acc-xp',
  templateUrl: './team-stat-acc-xp.component.html',
  standalone: true,
  imports: [
    DecimalPipe,
    TranslateModule,
    ValueLabelComponent
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TeamStatAccXpComponent extends TeamStatBaseComponent {

  protected readonly icon = faLightbulb;

  constructor() {
    super(StatType.AccAvgXp);
  }

}
