import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ExternalLinkDirective } from '@shared/directives/external-link.directive';
import { CardModule } from 'primeng/card';
import { APP_VERSION } from '../../../../common-providers';
import { IS_PORTABLE } from '../../../tokens';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  standalone: true,
  imports: [
    CardModule,
    ExternalLinkDirective
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AboutComponent {

  protected readonly version = inject(APP_VERSION);
  protected readonly isPortable = inject(IS_PORTABLE, { optional: true });
}
