import { NgStyle } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, Input } from '@angular/core';
import { PlayerAppModel } from '@generated/models/player-app-model';
import { ExternalLinkDirective } from '@shared/directives/external-link.directive';
import { WowsKarmaPipe } from '@shared/pipes/wows-karma.pipe';
import { WowsNumbersPipe } from '@shared/pipes/wows-numbers.pipe';
import { OverlayPanel } from 'primeng/overlaypanel';

@Component({
  selector: 'app-player-overlay',
  templateUrl: './player-overlay.component.html',
  standalone: true,
  imports: [
    NgStyle,
    ExternalLinkDirective,
    WowsNumbersPipe,
    WowsKarmaPipe
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PlayerOverlayComponent {

  private readonly panel = inject(OverlayPanel);

  @Input({required: true})
  player!: PlayerAppModel;

  close() {
    this.panel.hide();
  }
}
