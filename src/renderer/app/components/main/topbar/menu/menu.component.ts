import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, Input, Renderer2, WritableSignal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { marker } from '@jsverse/transloco-keys-manager/marker';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  faCog,
  faDesktop,
  faFileAlt,
  faGavel,
  faHistory,
  faPodcast,
  faQuestionCircle,
  faShieldAlt
} from '@fortawesome/free-solid-svg-icons';
import { Region } from '@generated/enums/region';
import { ChangelogApiService } from '@generated/services';
import { MenuEntry } from '@interfaces/menu-entry';
import { TranslocoPipe } from '@jsverse/transloco';
import { GatewayService } from '@services/gateway.service';
import { JwtAuthService } from '@services/jwt-auth.service';
import { SettingsService } from '@services/settings.service';
import { ShowMenuEntryDirective } from '@shared/directives/show-menu-entry.directive';
import { AUTH_SERVICE } from '@stewie/framework/common';
import { BlockUI, BlockUIModule } from 'primeng/blockui';
import { ButtonModule } from 'primeng/button';
import { BehaviorSubject, combineLatest, of } from 'rxjs';
import { map, startWith } from 'rxjs/operators';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    FaIconComponent,
    TranslocoPipe,
    RouterLink,
    AsyncPipe,
    RouterLinkActive,
    ShowMenuEntryDirective,
    ButtonModule,
    BlockUIModule
  ],
  standalone: true
})
export class MenuComponent {

  readonly usersIcon = faPodcast;
  readonly matchesIcon = faGavel;

  private readonly changelogsBadgeSubject = new BehaviorSubject(false);
  private readonly changelogsBadgeCountSubject = new BehaviorSubject(0);

  selectingRegion = false;


  @Input()
  visibleSignal?: WritableSignal<boolean>;

  protected readonly menu: MenuEntry[] = [
    {
      key: marker('meta.monitor.title'),
      routerLink: '/',
      icon: faDesktop
    },
    {
      key: marker('meta.matchHistory.title'),
      routerLink: '/match-history',
      icon: faHistory,
      requireAuth: true
    },
    {
      key: marker('meta.livefeed.title'),
      routerLink: '/clanwars/livefeed',
      icon: faShieldAlt
    },
    {
      key: marker('meta.clanwars.title'),
      routerLink: '/clanwars',
      icon: faShieldAlt
    },
    {
      key: marker('meta.changelogs.title'),
      routerLink: '/changelogs',
      icon: faFileAlt,
      badge$: this.changelogsBadgeSubject,
      badgeCount$: this.changelogsBadgeCountSubject
    },
    {
      key: marker('meta.settings.title'),
      routerLink: '/settings',
      icon: faCog
    },
    {
      key: marker('meta.about.title'),
      routerLink: '/about',
      icon: faQuestionCircle
    }
  ];

  readonly badge$ = combineLatest(this.menu.filter(e => e.badge$).map(e => e.badge$!))
    .pipe(map(arr => {
      return arr.some(b => b);
    }));


  readonly badgeCount$ = combineLatest(this.menu.filter(e => e.badgeCount$).map(e => e.badgeCount$!))
    .pipe(map(arr => {
      return arr.reduce((a, b) => a + b);
    }));

  private readonly changelogApi = inject(ChangelogApiService);
  private readonly settingsService = inject(SettingsService);
  private readonly renderer = inject(Renderer2);

  protected readonly authService = inject<JwtAuthService>(AUTH_SERVICE);
  protected readonly gateway = inject(GatewayService);

  constructor() {

    combineLatest([
      this.changelogApi.ids(this.settingsService.form?.monitorConfig.allowBeta.value ? { channel: 'beta' } : {}),
      this.settingsService.form?.seenChangelogs.valueChanges.pipe(startWith(this.settingsService.form.seenChangelogs.value)) ?? of([])
    ]).pipe(takeUntilDestroyed())
      .subscribe(([ids, seenIds]) => {
        if (ids != null && seenIds != null) {
          this.changelogsBadgeSubject.next(ids.length > seenIds.length);
          this.changelogsBadgeCountSubject.next(ids.length - seenIds.length);
        }
      });
  }

  menuClick(event: MouseEvent, entry: MenuEntry) {
    if (entry.requireAuth && !this.authService.isAuthenticated) {
      event.stopPropagation();
      event.cancelBubble = true;
      this.selectingRegion = true;
    } else if (this.visibleSignal) {
      this.visibleSignal.set(false);
    }
  }

  async login(event: MouseEvent, region: Region, blockui: BlockUI) {
    event.stopPropagation();
    event.cancelBubble = true;
    this.selectingRegion = false;
    await this.authService.login({ renderer: this.renderer, region });
    blockui.destroyModal();
  }

  logout() {
    this.authService.logout();
  }
}
