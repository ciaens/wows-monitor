import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TeamStatBaseComponent } from '@components/main/monitor/team/team-stat-base/team-stat-base.component';
import { faGavel } from '@fortawesome/free-solid-svg-icons/faGavel';
import { StatType } from '@generated/enums/stat-type';
import { TranslateModule } from '@ngx-translate/core';
import { ValueLabelComponent } from '../../value-label/value-label.component';

@Component({
  selector: 'team-stat-ship-battles',
  templateUrl: './team-stat-ship-battles.component.html',
  standalone: true,
  imports: [
    DecimalPipe,
    TranslateModule,
    ValueLabelComponent
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TeamStatShipBattlesComponent extends TeamStatBaseComponent {

  protected readonly icon = faGavel;

  constructor() {
    super(StatType.Battles);
  }

}
