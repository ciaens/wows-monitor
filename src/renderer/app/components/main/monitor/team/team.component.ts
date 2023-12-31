import { ChangeDetectionStrategy, Component, ElementRef, HostListener, inject, Input, ViewChild } from '@angular/core';
import { ClanInfoAppModel, TeamAverageAppModel } from '@generated/models';
import { RegionPipe } from '@generated/pipes/region-pipe';
import { TranslateModule } from '@ngx-translate/core';
import { SanitizeCssPipe } from '@stewie/framework';
import { MenuItem } from 'primeng/api';
import { OverlayPanel, OverlayPanelModule } from 'primeng/overlaypanel';
import { TeamOverlayComponent } from './team-overlay/team-overlay.component';
import { TeamStatAccBattlesComponent } from './team-stat-acc-battles/team-stat-acc-battles.component';
import { TeamStatAccWrComponent } from './team-stat-acc-wr/team-stat-acc-wr.component';
import { TeamStatAccXpComponent } from './team-stat-acc-xp/team-stat-acc-xp.component';
import { TeamStatShipBattlesComponent } from './team-stat-ship-battles/team-stat-ship-battles.component';
import { TeamStatShipWrComponent } from './team-stat-ship-wr/team-stat-ship-wr.component';
import { TeamStatShipXpComponent } from './team-stat-ship-xp/team-stat-ship-xp.component';

@Component({
  selector: 'app-team',
  templateUrl: './team.component.html',
  standalone: true,
  imports: [
    OverlayPanelModule,
    SanitizeCssPipe,
    RegionPipe,
    TranslateModule,
    TeamOverlayComponent,
    TeamStatShipXpComponent,
    TeamStatShipWrComponent,
    TeamStatShipBattlesComponent,
    TeamStatAccXpComponent,
    TeamStatAccWrComponent,
    TeamStatAccBattlesComponent
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TeamComponent {

  protected readonly element = inject(ElementRef);

  @Input()
  clan?: ClanInfoAppModel | null;

  @Input({required: true})
  averages!: TeamAverageAppModel[];

  @Input()
  cw: boolean = false;

  @ViewChild('clansOverlay')
  clansOverlay!: OverlayPanel;

  @HostListener('click', ['$event'])
  onClick($event: MouseEvent) {
    if(!this.clan)
      return;

    this.clansOverlay.show($event);
  }
}
