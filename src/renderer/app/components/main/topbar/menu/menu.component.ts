import { Component, Inject, Input, OnInit, Renderer2 } from '@angular/core';
import {
  faCog,
  faDesktop,
  faFileAlt,
  faGavel,
  faHistory,
  faPodcast,
  faQuestionCircle,
  faShieldAlt,
  faWrench
} from '@fortawesome/free-solid-svg-icons';
import { Region } from '@generated/enums/region';
import { ChangelogApiService } from '@generated/services';
import { MenuEntry } from '@interfaces/menu-entry';
import { GatewayService } from '@services/gateway.service';
import { JwtAuthService } from '@services/jwt-auth.service';
import { SettingsService } from '@services/settings.service';
import { AUTH_SERVICE } from '@stewie/framework';
import { BlockUI } from 'primeng/blockui';
import { BehaviorSubject, combineLatest, of } from 'rxjs';
import { map, startWith } from 'rxjs/operators';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html'
})
export class MenuComponent implements OnInit {

  usersIcon = faPodcast;
  matchesIcon = faGavel;

  private $changelogsBadgeSubject = new BehaviorSubject(false);
  private $changelogsBadgeCountSubject = new BehaviorSubject(0);
  public selectingRegion = false;

  @Input()
  menuClickAction?: () => void;

  menu: MenuEntry[] = [
    {
      key: 'meta.monitor.title',
      routerLink: '/',
      icon: faDesktop
    },
    {
      key: 'meta.matchHistory.title',
      routerLink: '/match-history',
      icon: faHistory,
      requireAuth: true
    },
    {
      key: 'meta.configtool.title',
      routerLink: '/configtool',
      icon: faWrench,
      browser: false,
      desktop: true
    },
    {
      key: 'meta.livefeed.title',
      routerLink: '/clanwars/livefeed',
      icon: faShieldAlt
    },
    {
      key: 'meta.clanwars.title',
      routerLink: '/clanwars',
      icon: faShieldAlt
    },
    {
      key: 'meta.changelogs.title',
      routerLink: '/changelogs',
      icon: faFileAlt,
      badge: this.$changelogsBadgeSubject,
      badgeCount: this.$changelogsBadgeCountSubject
    },
    {
      key: 'meta.settings.title',
      routerLink: '/settings',
      icon: faCog
    },
    {
      key: 'meta.about.title',
      routerLink: '/about',
      icon: faQuestionCircle
    }
  ];

  badge = combineLatest(this.menu.filter(e => e.badge).map(e => e.badge!))
    .pipe(map(arr => {
      return arr.some(b => b);
    }));


  badgeCount = combineLatest(this.menu.filter(e => e.badgeCount).map(e => e.badgeCount!))
    .pipe(map(arr => {
      return arr.reduce((a, b) => a + b);
    }));

  userMenu = [
    {
      label: 'File'
    },
    {
      label: 'Edit',
      icon: 'pi pi-fw pi-pencil'
    }
  ];

  constructor(private changelogService: ChangelogApiService,
              private settingsService: SettingsService,
              public gatewayService: GatewayService,
              @Inject(AUTH_SERVICE) public auth: JwtAuthService,
              private renderer: Renderer2) {

    combineLatest([
      this.changelogService.ids(this.settingsService.form?.monitorConfig.allowBeta.value ? { channel: 'beta' } : {}),
      this.settingsService.form?.seenChangelogs.valueChanges.pipe(startWith(this.settingsService.form.seenChangelogs.value)) ?? of([])
    ])
      .subscribe(([ids, seenIds]) => {
        if (ids != null && seenIds != null) {
          this.$changelogsBadgeSubject.next(ids.length > seenIds.length);
          this.$changelogsBadgeCountSubject.next(ids.length - seenIds.length);
        }
      });
  }

  ngOnInit() {
  }

  menuClick(event: MouseEvent, entry: MenuEntry) {
    if (entry.requireAuth && !this.auth.isAuthenticated) {
      event.stopPropagation();
      event.cancelBubble = true;
      this.selectingRegion = true;
    } else if(this.menuClickAction) {
      this.menuClickAction();
    }
  }

  async login(event: MouseEvent, region: Region, blockui: BlockUI) {
    event.stopPropagation();
    event.cancelBubble = true;
    this.selectingRegion = false;
    this.auth.login({ renderer: this.renderer, region }).subscribe(() => blockui.destroyModal());
  }

  logout() {
    this.auth.logout();
  }
}
