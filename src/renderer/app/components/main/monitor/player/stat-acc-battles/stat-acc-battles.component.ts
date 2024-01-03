import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { StatBaseComponent } from '@components/main/monitor/player/stat-base/stat-base.component';
import { faGavel } from '@fortawesome/free-solid-svg-icons/faGavel';
import { StatType } from '@generated/enums/stat-type';
import { TranslateModule } from '@ngx-translate/core';
import { SanitizeCssPipe } from '@stewie/framework';
import { ValueLabelComponent } from '../../value-label/value-label.component';

@Component({
  selector: 'stat-acc-battles',
  templateUrl: './stat-acc-battles.component.html',
  standalone: true,
  imports: [
    ValueLabelComponent,
    TranslateModule,
    SanitizeCssPipe,
    DecimalPipe
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class StatAccBattlesComponent extends StatBaseComponent {

  protected readonly icon = faGavel;

  constructor() {
    super(StatType.AccBattles);
  }
}
