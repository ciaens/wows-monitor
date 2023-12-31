import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { StatBaseComponent } from '@components/main/monitor/player/stat-base/stat-base.component';
import { faTrophy } from '@fortawesome/free-solid-svg-icons/faTrophy';
import { StatType } from '@generated/enums/stat-type';
import { TranslateModule } from '@ngx-translate/core';
import { SanitizeCssPipe } from '@stewie/framework';
import { ValueLabelComponent } from '../../value-label/value-label.component';

@Component({
  selector: 'stat-acc-wr',
  templateUrl: './stat-acc-wr.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    DecimalPipe,
    SanitizeCssPipe,
    TranslateModule,
    ValueLabelComponent
  ],
  standalone: true
})
export class StatAccWrComponent extends StatBaseComponent {

  protected readonly icon = faTrophy;

  constructor() {
    super(StatType.AccWr);
  }
}
