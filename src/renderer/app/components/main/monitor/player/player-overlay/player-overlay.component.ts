import { Component, Input } from '@angular/core';
import { PlayerAppModel } from '@generated/models/player-app-model';
import { OverlayPanel } from 'primeng/overlaypanel';

@Component({
  selector: 'app-player-overlay',
  templateUrl: './player-overlay.component.html'
})
export class PlayerOverlayComponent {

  @Input()
  player: PlayerAppModel;

  constructor(private panel: OverlayPanel) {}

  close() {
    this.panel.hide();
  }
}
