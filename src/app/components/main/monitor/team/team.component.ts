import { Component, ElementRef, HostListener, Input, ViewChild } from '@angular/core';
import { marker } from '@biesbjerg/ngx-translate-extract-marker';
import { ClanInfoAppModel, TeamAverageAppModel } from '@generated/models';
import { MenuItem } from 'primeng/api';
import { OverlayPanel } from 'primeng/overlaypanel';

marker('monitor.cw.leagues.0');
marker('monitor.cw.leagues.1');
marker('monitor.cw.leagues.2');
marker('monitor.cw.leagues.3');
marker('monitor.cw.leagues.4');

@Component({
  selector: 'app-team',
  templateUrl: './team.component.html'
})
export class TeamComponent {

  @Input()
  clan: ClanInfoAppModel;

  @Input()
  averages: TeamAverageAppModel[];

  @Input()
  cw: boolean;

  @ViewChild('clansOverlay')
  clansOverlay: OverlayPanel;

  items: MenuItem[];

  constructor(
    public el: ElementRef) {
  }

  @HostListener('click', ['$event'])
  onClick($event: MouseEvent) {
    this.clansOverlay.show($event);
  }
}
