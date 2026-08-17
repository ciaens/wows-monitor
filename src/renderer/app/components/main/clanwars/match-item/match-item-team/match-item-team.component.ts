import { ChangeDetectionStrategy, Component, HostBinding, HostListener, Input, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faStar as faStar } from '@fortawesome/free-regular-svg-icons';
import { faCaretDown, faCaretUp, faSort, faStar as faStarSolid, IconDefinition } from '@fortawesome/free-solid-svg-icons';
import { CWClanAppModel, CWHistoryEntryAppModel } from '@generated/models';
import { ClanLeaguePipe } from '@generated/pipes/clan-league-pipe';
import { TranslocoPipe } from '@jsverse/transloco';
import { AddPlusPipe } from '@shared/pipes/add-plus.pipe';
import { RomanPipe } from '@shared/pipes/roman.pipe';
import { SanitizeCssPipe } from '@stewie/framework/common';

@Component({
  selector: 'app-match-item-team',
  templateUrl: './match-item-team.component.html',
  standalone: true,
  imports: [
    SanitizeCssPipe,
    TranslocoPipe,
    RomanPipe,
    AddPlusPipe,
    FaIconComponent,
    RouterLink,
    ClanLeaguePipe
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MatchItemTeamComponent implements OnInit {

  protected readonly faStarSolid = faStarSolid;
  protected readonly faStar = faStar;
  protected readonly pathname = location.pathname;

  @Input()
  clan?: CWClanAppModel;

  @Input()
  entry?: CWHistoryEntryAppModel;

  @Input({ required: true })
  season!: number;

  @Input()
  @HostBinding('class.right')
  right?: boolean;

  @HostBinding('class.empty')
  get empty() {
    return !this.entry;
  }

  globalRankIcon?: IconDefinition;
  regionRankIcon?: IconDefinition;

  constructor(private router: Router) {
  }

  ngOnInit() {
    if (this.entry) {
      this.globalRankIcon = this.getRankIcon(this.entry.globalRankDiff!);
      this.regionRankIcon = this.getRankIcon(this.entry.regionRankDiff!);
    }
  }

  private getRankIcon(diff: number | undefined | null) {
    if (diff! > 0) {
      return faCaretDown;
    }
    if (diff! < 0) {
      return faCaretUp;
    }
    return faSort;
  }

  protected readonly location = location;
}
