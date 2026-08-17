import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { StatBaseComponent } from '@components/main/monitor/player/stat-base/stat-base.component';
import { faExclamation } from '@fortawesome/free-solid-svg-icons/faExclamation';
import { StatType } from '@generated/enums/stat-type';
import { TranslocoPipe } from '@jsverse/transloco';
import { SanitizeCssPipe } from '@stewie/framework/common';
import { ValueLabelComponent } from '../../value-label/value-label.component';

@Component({
  selector: 'stat-ship-wins',
  templateUrl: './stat-ship-wins.component.html',
  standalone: true,
  imports: [
    DecimalPipe,
    SanitizeCssPipe,
    TranslocoPipe,
    ValueLabelComponent
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class StatShipWinsComponent extends StatBaseComponent {

  protected readonly icon = faExclamation;

  constructor() {
    super(StatType.Wins, true);
  }
}
