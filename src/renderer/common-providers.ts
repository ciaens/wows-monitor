import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { APP_ID, APP_INITIALIZER, EnvironmentProviders, ErrorHandler, importProvidersFrom, InjectionToken, Provider } from '@angular/core';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideRouter, withRouterConfig } from '@angular/router';
import { ApiModule } from '@generated/api.module';
import { LOADING_BAR_CONFIG } from '@ngx-loading-bar/core';
import { LoadingBarHttpClientModule } from '@ngx-loading-bar/http-client';
import { LoadingBarRouterModule } from '@ngx-loading-bar/router';
import { definePreset } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';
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
import { APP_STABLE_SERVICE, AppStableService, DynamicDialogService, LastUrlService, MessageWrapperService, ScrollService } from '@shared/framework-compat';
import { provideAuthService } from '@stewie/framework/auth';
import { provideAppInitService, provideMessaging, provideResizeService } from '@stewie/framework/common';
import { provideDefaultTimezoneResolver } from '@stewie/framework/timezone';
import { DefaultTranslateMetaLoader, provideTranslateMeta, TranslateMetaSettings } from '@stewie/framework/translate-meta';
import { MessageService } from 'primeng/api';
import { providePrimeNG } from 'primeng/config';
import { DialogService } from 'primeng/dynamicdialog';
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

/**
 * PrimeNG 18+ design-token theme replacing the hand-rolled SASS theme (styles/theme/primeng-base, removed).
 * Colours carried over from styles/theme/_variables.scss: primary #F15A22 on dark surfaces #262626/#353535/#444444.
 */
const WowsMonitorPreset = definePreset(Aura, {
  semantic: {
    primary: {
      50: '#fdece5', 100: '#fbd3c2', 200: '#f8b18f', 300: '#f58f5c', 400: '#f3743a',
      500: '#F15A22', 600: '#e5501a', 700: '#cf4514', 800: '#b53a10', 900: '#8f2d0c', 950: '#5c1c07'
    },
    colorScheme: {
      dark: {
        surface: {
          0: '#ffffff', 50: '#f4f4f4', 100: '#e0e0e0', 200: '#c6c6c6', 300: '#a8a8a8', 400: '#8d8d8d',
          500: '#6f6f6f', 600: '#525252', 700: '#444444', 800: '#353535', 900: '#262626', 950: '#1b1b1b'
        },
        primary: { color: '{primary.500}', contrastColor: '#ffffff', hoverColor: '{primary.400}', activeColor: '{primary.600}' },
        highlight: { background: '{primary.500}', focusBackground: '{primary.600}', color: '#ffffff', focusColor: '#ffffff' }
      }
    }
  }
});

export function provideCommonProviders(): (Provider | EnvironmentProviders)[] {
  return [
    { provide: APP_ID, useValue: 'wows-monitor' },
    { provide: APP_VERSION, useValue: '1.3.4' },
    { provide: ErrorHandler, useClass: CustomErrorHandler },
    provideAppInitService(),
    LastUrlService,
    ChangelogService,
    provideLoadingBarConfiguration(),
    GatewayService,
    GatewayTokenService,
    TopbarTitleService,
    SettingsService,
    MatchHistoryListService,
    provideAnimationsAsync(),
    provideHttpClient(withFetch(), withInterceptors([appVersionInterceptor])),
    // formerly provideCoreServices() of @stewie/framework 17
    MessageService,
    provideMessaging(MessageWrapperService),
    { provide: APP_STABLE_SERVICE, useClass: AppStableService },
    { provide: APP_INITIALIZER, multi: true, deps: [APP_STABLE_SERVICE], useFactory: () => () => {} },
    provideResizeService(),
    ScrollService,
    providePrimeNG({
      ripple: false,
      theme: {
        preset: WowsMonitorPreset,
        options: {
          darkModeSelector: '.app-dark',
          cssLayer: { name: 'primeng', order: 'normalize, theme, primeng' }
        }
      }
    }),
    provideAuthService(JwtAuthService, {}),
    provideJwtInterceptor(),
    provideDefaultTimezoneResolver(),
    provideTranslateMeta(DefaultTranslateMetaLoader, translateMetaSettings),
    // formerly provideDynamicDialog() of @stewie/framework 17
    DialogService,
    DynamicDialogService,
    importProvidersFrom([
      ApiModule,
      LoadingBarRouterModule,
      LoadingBarHttpClientModule,
      ProgressBarModule
    ]),
    provideRouter(appRoutes, withRouterConfig({ onSameUrlNavigation: 'reload' }))
  ];
}
