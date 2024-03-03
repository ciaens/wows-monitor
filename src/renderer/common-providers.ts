import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { APP_ID, EnvironmentProviders, ErrorHandler, importProvidersFrom, InjectionToken, Provider } from '@angular/core';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideRouter, withRouterConfig } from '@angular/router';
import { ApiModule } from '@generated/api.module';
import { LOADING_BAR_CONFIG } from '@ngx-loading-bar/core';
import { LoadingBarHttpClientModule } from '@ngx-loading-bar/http-client';
import { LoadingBarRouterModule } from '@ngx-loading-bar/router';
import { appVersionInterceptor } from '@services/app-version.interceptor';
import { ChangelogService } from '@services/changelog.service';
import { CustomErrorHandler } from '@services/error-handler';
import { GatewayTokenService } from '@services/gateway-token.service';
import { GatewayService } from '@services/gateway.service';
import { JwtAuthService } from '@services/jwt-auth.service';
import { provideJwtInterceptor } from '@services/jwt.interceptor';
import { MatchHistoryListService } from '@services/match-history-list.service';
import { SettingsService } from '@services/settings.service';
import { TopbarTitleService } from '@services/topbar-title.service';
import {
  AppInitService,
  DefaultTranslateMetaLoader,
  LastUrlService,
  provideAuthService,
  provideCoreServices,
  provideDefaultTimezoneResolver,
  provideDynamicDialog,
  provideTranslateMeta,
  TranslateMetaSettings
} from '@stewie/framework';
import { ProgressBarModule } from 'primeng/progressbar';
import appRoutes from './app/app-routes';

function provideLoadingBarConfiguration(): Provider {
  return { provide: LOADING_BAR_CONFIG, useValue: { latencyThreshold: 100 } };
}

const translateMetaSettings = {
  applicationName: 'WoWs Monitor',
  pageTitleSeparator: '|',
  enableTracing: false,
  descriptionMaxLength: 170
} satisfies TranslateMetaSettings;

export const APP_VERSION = new InjectionToken<string>('APP_VERSION');

export function provideCommonProviders(): (Provider | EnvironmentProviders)[] {
  return [
    { provide: APP_ID, useValue: 'wows-monitor' },
    { provide: APP_VERSION, useValue: '1.3.4' },
    { provide: ErrorHandler, useClass: CustomErrorHandler },
    AppInitService,
    LastUrlService,
    ChangelogService,
    provideLoadingBarConfiguration(),
    GatewayService,
    GatewayTokenService,
    TopbarTitleService,
    SettingsService,
    MatchHistoryListService,
    provideAnimations(),
    provideHttpClient(withFetch(), withInterceptors([appVersionInterceptor])),
    provideCoreServices(),
    provideAuthService(JwtAuthService, {}),
    provideJwtInterceptor(),
    provideDefaultTimezoneResolver(),
    provideTranslateMeta(DefaultTranslateMetaLoader, translateMetaSettings),
    provideDynamicDialog(),
    importProvidersFrom([
      // BrowserModule,
      ApiModule,
      LoadingBarRouterModule,
      LoadingBarHttpClientModule,
      ProgressBarModule
    ]),
    provideRouter(appRoutes, withRouterConfig({ onSameUrlNavigation: 'reload' }))
  ];
}
