import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faChevronUp } from '@fortawesome/free-solid-svg-icons';
import { ShowOnScrollDirective } from '@shared/directives/show-on-scroll.directive';
import { ScrollService } from '@shared/framework-compat';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-clanwars',
  templateUrl: './clanwars.component.html',
  standalone: true,
  imports: [
    RouterOutlet,
    ButtonModule,
    RouterLink,
    FaIconComponent,
    ShowOnScrollDirective
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ClanwarsComponent {

  protected readonly scrollService = inject(ScrollService);
  protected readonly faChevronUp = faChevronUp;
}
