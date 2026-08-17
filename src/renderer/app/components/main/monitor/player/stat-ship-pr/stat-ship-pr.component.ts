import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { StatBaseComponent } from '@components/main/monitor/player/stat-base/stat-base.component';
import { faExclamation } from '@fortawesome/free-solid-svg-icons/faExclamation';
import { StatType } from '@generated/enums/stat-type';
import { TranslocoPipe } from '@jsverse/transloco';
import { SanitizeCssPipe } from '@stewie/framework/common';
import { TooltipModule } from 'primeng/tooltip';
import { ValueLabelComponent } from '../../value-label/value-label.component';

@Component({
  selector: 'stat-ship-pr',
  templateUrl: './stat-ship-pr.component.html',
  standalone: true,
  imports: [
    DecimalPipe,
    SanitizeCssPipe,
    TranslocoPipe,
    ValueLabelComponent,
    TooltipModule
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class StatShipPrComponent extends StatBaseComponent {

  protected readonly icon = faExclamation;

  constructor() {
    super(StatType.Pr, true);
  }
}
