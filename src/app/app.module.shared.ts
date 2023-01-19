import { HTTP_INTERCEPTORS, HttpClient, HttpClientModule } from '@angular/common/http';
import { ErrorHandler, Inject, Injectable, Injector, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ConnectComponent } from '@components/connect/connect.component';
import { environment } from '@environments/environment';
import { staticValues } from '@environments/static-values';
import { API_URL } from '@generated/api-url.token';
import { ApiModule } from '@generated/api.module';
import { LoggerService, LoggerServiceToken } from '@interfaces/logger.service';
import { LoadingBarHttpClientModule } from '@ngx-loading-bar/http-client';
import { LoadingBarRouterModule } from '@ngx-loading-bar/router';
import { MissingTranslationHandler, TranslateLoader, TranslateService } from '@ngx-translate/core';
import { ApiService } from '@services/api.service';
import { AppInitService } from '@services/app-init.service';
import { ClientIdHttpInterceptor } from '@services/client-id.http-interceptor';
import { ClientVersionHttpInterceptor } from '@services/client-version.http-interceptor';
import { CommonErrorHandler } from '@services/common-error.handler';
import { CustomMissingTranslationHandler } from '@services/custom-missing-translation.handler';
import { CwHistoryListService } from '@services/cw-history-list.service';
import { GatewayTokenService } from '@services/gateway-token.service';
import { GatewayService } from '@services/gateway.service';
import { JwtAuthService } from '@services/jwt-auth.service';
import { JwtInterceptor } from '@services/jwt.interceptor';
import { LivefeedService } from '@services/livefeed.service';
import { RegionRequestInterceptor } from '@services/region-request.interceptor';
import { ResizeService } from '@services/resize.service';
import { ScrollService } from '@services/scroll.service';
import { SettingsService } from '@services/settings.service';
import { TopbarTitleService } from '@services/topbar-title.service';
import {
  AuthModule,
  BaseService,
  CoreModule,
  CustomDefaultTranslateHttpLoader,
  DefaultTranslateModule,
  ErrorModule,
  LocatorService,
  StDynamicDialogModule
} from '@stewie/framework';
import { MetaLoader, MetaModule, MetaStaticLoader, PageTitlePositioning } from '@stewie/meta';
import { MessageService } from 'primeng/api';
import { ProgressBarModule } from 'primeng/progressbar';
import { of } from 'rxjs';
import { AppRoutingModule } from './app-routing.module';
import { AppActivator, AppComponent, AppWrapperComponent } from './app.component';

const translateHttpLoader = (http: HttpClient) => {
  return new CustomDefaultTranslateHttpLoader(http, './assets/i18n/', '.json');
};

const missingTranslationHandler = (loggerServiceDepHolder: LoggerServiceDepHolder) => {
  return new CustomMissingTranslationHandler(loggerServiceDepHolder.loggerService);
};

@Injectable()
export class LoggerServiceDepHolder {
  constructor(@Inject(LoggerServiceToken) public loggerService: LoggerService) {
  }
}

const metaFactory = (translate: TranslateService) => {
  return new MetaStaticLoader({
    callback: (key: string) => {
      if (key.startsWith('/')) {
        return of(key);
      }
      return translate.get(key);
    },
    pageTitlePositioning: PageTitlePositioning.PrependPageTitle,
    pageTitleSeparator: ' - ',
    applicationName: staticValues.defaultTitle,
    defaults: {
      title: staticValues.defaultTitle
    }
  });
};

@NgModule({
  declarations: [
    AppWrapperComponent,
    AppComponent,
    ConnectComponent
  ],
  exports: [
    AppComponent,
    ConnectComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    CoreModule,
    HttpClientModule,
    LoadingBarRouterModule,
    LoadingBarHttpClientModule,
    StDynamicDialogModule,
    ApiModule.forRoot(environment.apiUrl),
    AuthModule.forRoot(JwtAuthService, {}),
    AppRoutingModule,
    ErrorModule.withConfig({ customErrorCodes: [] }),
    DefaultTranslateModule.forRoot({
      useDefaultLang: true,
      defaultLanguage: 'en',
      loader: {
        provide: TranslateLoader,
        useFactory: (translateHttpLoader),
        deps: [HttpClient]
      },
      missingTranslationHandler: {
        provide: MissingTranslationHandler,
        useFactory: (missingTranslationHandler),
        deps: [LoggerServiceDepHolder]
      }
    }),
    MetaModule.forRoot({
      provide: MetaLoader,
      useFactory: (metaFactory),
      deps: [TranslateService]
    }),
    ProgressBarModule
  ],
  providers: [
    AppInitService,
    AppActivator,
    { provide: ErrorHandler, useClass: CommonErrorHandler },
    GatewayService,
    { provide: HTTP_INTERCEPTORS, useClass: RegionRequestInterceptor, multi: true },
    { provide: HTTP_INTERCEPTORS, useClass: JwtInterceptor, multi: true },
    { provide: HTTP_INTERCEPTORS, useClass: ClientIdHttpInterceptor, multi: true },
    { provide: HTTP_INTERCEPTORS, useClass: ClientVersionHttpInterceptor, multi: true },
    ApiService,
    ResizeService,
    LoggerServiceDepHolder,
    MessageService,
    SettingsService,
    LivefeedService,
    ScrollService,
    CwHistoryListService,
    GatewayTokenService,
    TopbarTitleService,
    BaseService,
    {provide: API_URL, useValue: environment.apiUrl }
  ]
})
export class AppSharedModule {
  constructor(injector: Injector) {
    LocatorService.Injector = injector;
  }
}
