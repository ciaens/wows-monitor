import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { StatBaseComponent } from '@components/main/monitor/player/stat-base/stat-base.component';
import { faGavel } from '@fortawesome/free-solid-svg-icons/faGavel';
import { StatType } from '@generated/enums/stat-type';
import { TranslateModule } from '@ngx-translate/core';
import { SanitizeCssPipe } from '@stewie/framework';
import { ValueLabelComponent } from '../../value-label/value-label.component';

@Component({
  selector: 'stat-ship-battles',
  templateUrl: './stat-ship-battles.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    DecimalPipe,
    SanitizeCssPipe,
    TranslateModule,
    ValueLabelComponent
  ],
  standalone: true
})
export class StatShipBattlesComponent extends StatBaseComponent {

  protected readonly icon = faGavel;

  constructor() {
    super(StatType.Battles, true);
  }
}
