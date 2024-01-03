import { ChangeDetectionStrategy, Component, inject, Input } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { LayoutMode } from '@generated/enums/layout-mode';
import { SettingsService } from '@services/settings.service';
import { TooltipModule } from 'primeng/tooltip';

@Component({
  selector: 'app-value-label',
  templateUrl: './value-label.component.html',
  standalone: true,
  imports: [
    TooltipModule,
    FaIconComponent
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ValueLabelComponent {

  protected readonly settingsService = inject(SettingsService);
  protected readonly LayoutMode = LayoutMode;

  @Input({required: true})
  label!: string;

  @Input({required: true})
  icon!: IconDefinition;

  @Input()
  solo: boolean = false;

  protected readonly layoutMode = toSignal(this.settingsService.form.monitorConfig.layoutMode.value$);
}
