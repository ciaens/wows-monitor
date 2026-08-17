import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { StatBaseComponent } from '@components/main/monitor/player/stat-base/stat-base.component';
import { faTrophy } from '@fortawesome/free-solid-svg-icons/faTrophy';
import { StatType } from '@generated/enums/stat-type';
import { TranslocoPipe } from '@jsverse/transloco';
import { SanitizeCssPipe } from '@stewie/framework/common';
import { ValueLabelComponent } from '../../value-label/value-label.component';

@Component({
  selector: 'stat-ship-wr',
  templateUrl: './stat-ship-wr.component.html',
  standalone: true,
  imports: [
    DecimalPipe,
    SanitizeCssPipe,
    TranslocoPipe,
    ValueLabelComponent
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class StatShipWrComponent extends StatBaseComponent {

  protected readonly icon = faTrophy;

  constructor() {
    super(StatType.Wr, true);
  }
}
