import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { StatBaseComponent } from '@components/main/monitor/player/stat-base/stat-base.component';
import { faFire } from '@fortawesome/free-solid-svg-icons/faFire';
import { StatType } from '@generated/enums/stat-type';
import { TranslocoPipe } from '@jsverse/transloco';
import { SanitizeCssPipe } from '@stewie/framework/common';
import { ValueLabelComponent } from '../../value-label/value-label.component';

@Component({
  selector: 'stat-ship-damage',
  templateUrl: './stat-ship-damage.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    DecimalPipe,
    SanitizeCssPipe,
    TranslocoPipe,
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
