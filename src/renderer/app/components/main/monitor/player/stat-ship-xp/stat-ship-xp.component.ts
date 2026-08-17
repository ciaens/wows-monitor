import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { StatBaseComponent } from '@components/main/monitor/player/stat-base/stat-base.component';
import { faLightbulb } from '@fortawesome/free-solid-svg-icons/faLightbulb';
import { StatType } from '@generated/enums/stat-type';
import { TranslocoPipe } from '@jsverse/transloco';
import { SanitizeCssPipe } from '@stewie/framework/common';
import { ValueLabelComponent } from '../../value-label/value-label.component';

@Component({
  selector: 'stat-ship-xp',
  templateUrl: './stat-ship-xp.component.html',
  standalone: true,
  imports: [
    DecimalPipe,
    SanitizeCssPipe,
    TranslocoPipe,
    ValueLabelComponent
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class StatShipXpComponent extends StatBaseComponent {

  protected readonly icon = faLightbulb;

  constructor() {
    super(StatType.AvgXp, true);
  }
}
