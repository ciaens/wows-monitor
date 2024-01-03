import { NgStyle } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ClanInfoAppModel } from '@generated/models';
import { TranslateModule } from '@ngx-translate/core';
import { ExternalLinkDirective } from '@shared/directives/external-link.directive';
import { ReplaceWhitespacePipe } from '@shared/pipes/replace-whitespaces.pipe';
import { WowsNumbersPipe } from '@shared/pipes/wows-numbers.pipe';
import { OverlayPanel } from 'primeng/overlaypanel';
import { TeamOverlayRatingComponent } from './team-overlay-rating/team-overlay-rating.component';

@Component({
  selector: 'app-team-overlay',
  templateUrl: './team-overlay.component.html',
  standalone: true,
  imports: [
    NgStyle,
    RouterLink,
    TranslateModule,
    ExternalLinkDirective,
    WowsNumbersPipe,
    ReplaceWhitespacePipe,
    TeamOverlayRatingComponent
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TeamOverlayComponent {

  private readonly panel = inject(OverlayPanel);

  @Input({ required: true })
  clan!: ClanInfoAppModel;

  close(event: MouseEvent) {
    event.preventDefault();
    event.stopPropagation();
    event.cancelBubble = true;
    this.panel.hide();
  }
}
