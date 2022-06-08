import { Component, Input } from '@angular/core';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { SettingsService } from '@services/settings.service';

@Component({
  selector: 'app-value-label',
  templateUrl: './value-label.component.html'
})
export class ValueLabelComponent {

  @Input()
  label: string;

  @Input()
  icon: IconDefinition;

  @Input()
  solo: boolean;

  constructor(public settingsService: SettingsService) {

  }
}
