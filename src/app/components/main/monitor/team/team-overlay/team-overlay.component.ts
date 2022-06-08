import { Component, Input } from '@angular/core';
import { ClanInfoAppModel } from '@generated/models';
import { OverlayPanel } from 'primeng/overlaypanel';

@Component({
  selector: 'app-team-overlay',
  templateUrl: './team-overlay.component.html'
})
export class TeamOverlayComponent {

  @Input()
  clan: ClanInfoAppModel;

  constructor(private panel: OverlayPanel) {

  }

  close(event: MouseEvent) {
    event.preventDefault();
    event.stopPropagation();
    event.cancelBubble = true;
    this.panel.hide();
  }
}
