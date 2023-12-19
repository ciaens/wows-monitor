import { Component, Inject, Injectable, NgZone } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRouteSnapshot, CanActivate, NavigationEnd, Router, RouterStateSnapshot } from '@angular/router';
import { environment } from '@environments/environment';
import { AnalyticsService, AnalyticsServiceToken } from '@interfaces/analytics.service';
import { ElectronService, ElectronServiceToken } from '@interfaces/electron.service';
import { UpdateService, UpdateServiceToken } from '@interfaces/update.service';
import { TranslateService } from '@ngx-translate/core';
import { AppInitService } from '@services/app-init.service';
import { GatewayService } from '@services/gateway.service';
import { SettingsService } from '@services/settings.service';
import { AUTH_SERVICE } from '@stewie/framework';
import { AuthService } from '@stewie/framework/lib/auth/auth.service';
import { PrimeNGConfig } from 'primeng/api';
import { forkJoin, from, interval, Observable, of } from 'rxjs';
import { first, map, skip, switchMap, take, tap } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  templateUrl: './app-wrapper.component.html'
})
export class AppWrapperComponent {

  public isUpdating = false;
  public showReset = false;

  get updateProgress() {
    if (environment.browser) {
      return of(100);
    } else {
      return this.updateService.$updateProgress;
    }
  }

  constructor(public appInit: AppInitService,
              private translate: TranslateService,
              public settingsService: SettingsService,
              @Inject(ElectronServiceToken) private electronService: ElectronService,
              @Inject(UpdateServiceToken) private updateService: UpdateService,
              @Inject(AnalyticsServiceToken) private analyticsService: AnalyticsService,
              private router: Router,
              private ngZone: NgZone) {

    this.translate.addLangs(['en']);
    this.translate.setDefaultLang('en');
    this.translate.use(this.translate.getBrowserLang()!);

    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.analyticsService.config(event.urlAfterRedirects);
      }
    });

    if (environment.desktop) {
      this.updateService.$updateAvailable.pipe(takeUntilDestroyed(), skip(1)).subscribe(available => this.handleUpdate(available));
      this.updateService.checkForUpdate();
    } else {
      this.appInit.initialized();
    }

    interval(10000).pipe(takeUntilDestroyed(), take(1)).subscribe(() => {
      this.showReset = true;
    });
  }

  private handleUpdate(available?: boolean | null) {
    if (available) {
      this.ngZone.run(() => {
        this.isUpdating = true;
      });
      setTimeout(() => this.updateService.quitAndInstall(), 2000);
    } else {
      this.ngZone.run(() => {
        this.appInit.initialized();
      });
    }
  }

  async resetAndRestart() {
    await this.settingsService.reset();
    await this.electronService.ipcRenderer.invoke('restart');
  }
}

@Component({
  templateUrl: './app.component.html'
})
export class AppComponent {

  constructor(public wrapper: AppWrapperComponent) {

  }

  ngOnInit() {

  }
}

@Injectable()
export class AppActivator implements CanActivate {

  constructor(private primeNgConfig: PrimeNGConfig,
              private translate: TranslateService,
              private appInit: AppInitService,
              private settingsService: SettingsService,
              private signalrService: GatewayService,
              @Inject(AUTH_SERVICE) private authService: AuthService
  ) {

  }

  canActivateChild(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<boolean> {
    return this.activate();
  }

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<boolean> {
    return this.activate();
  }

  private activate() {
    return forkJoin([
      this.translate.use(this.translate.getBrowserLang()!),
      this.authService.isLoaded$.pipe(first(v => v))
    ])
      .pipe(
        switchMap(() => from(this.settingsService.initialize())),
        switchMap(() => this.appInit.isInitialized$.pipe(first(x => x))),
        switchMap(() => from(this.signalrService.init())),
        map(v => true),
        tap(() => {
          this.translate.get('primeng').subscribe(res => this.primeNgConfig.setTranslation(res));
          this.signalrService.connect();
        }));
  }
}
