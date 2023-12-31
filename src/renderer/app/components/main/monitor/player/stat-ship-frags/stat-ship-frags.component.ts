import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { StatBaseComponent } from '@components/main/monitor/player/stat-base/stat-base.component';
import { faSkull } from '@fortawesome/free-solid-svg-icons/faSkull';
import { StatType } from '@generated/enums/stat-type';
import { TranslateModule } from '@ngx-translate/core';
import { SanitizeCssPipe } from '@stewie/framework';
import { ValueLabelComponent } from '../../value-label/value-label.component';

@Component({
  selector: 'stat-ship-frags',
  templateUrl: './stat-ship-frags.component.html',
  standalone: true,
  imports: [
    DecimalPipe,
    SanitizeCssPipe,
    TranslateModule,
    ValueLabelComponent
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class StatShipFragsComponent extends StatBaseComponent {

  protected readonly icon = faSkull;

  constructor() {
    super(StatType.AvgFrags, true);
  }
}
