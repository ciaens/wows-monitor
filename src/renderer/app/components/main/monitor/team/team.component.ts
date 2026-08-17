import { ChangeDetectionStrategy, Component, ElementRef, HostListener, inject, Input, ViewChild } from '@angular/core';
import { ClanInfoAppModel, TeamAverageAppModel } from '@generated/models';
import { RegionPipe } from '@generated/pipes/region-pipe';
import { TranslocoPipe } from '@jsverse/transloco';
import { SanitizeCssPipe } from '@stewie/framework/common';
import { MenuItem } from 'primeng/api';
import { Popover, PopoverModule } from 'primeng/popover';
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
    PopoverModule,
    SanitizeCssPipe,
    RegionPipe,
    TranslocoPipe,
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
  clansOverlay!: Popover;

  @HostListener('click', ['$event'])
  onClick($event: MouseEvent) {
    if(!this.clan)
      return;

    this.clansOverlay.show($event);
  }
}
