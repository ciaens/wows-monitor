import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { StatBaseComponent } from '@components/main/monitor/player/stat-base/stat-base.component';
import { faFire } from '@fortawesome/free-solid-svg-icons/faFire';
import { StatType } from '@generated/enums/stat-type';
import { TranslateModule } from '@ngx-translate/core';
import { SanitizeCssPipe } from '@stewie/framework';
import { ValueLabelComponent } from '../../value-label/value-label.component';

@Component({
  selector: 'stat-ship-damage',
  templateUrl: './stat-ship-damage.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    DecimalPipe,
    SanitizeCssPipe,
    TranslateModule,
    ValueLabelComponent
  ],
  standalone: true
})
export class StatShipDamageComponent extends StatBaseComponent {

  protected readonly icon = faFire;

  constructor() {
    super(StatType.AvgDamage, true);
  }
}
