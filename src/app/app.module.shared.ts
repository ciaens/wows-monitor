import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { ErrorHandler, Inject, Injectable, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ConnectComponent } from '@components/connect/connect.component';
import { environment } from '@environments/environment';
import { staticValues } from '@environments/static-values';
import { ApiModule } from '@generated/api.module';
import { LoggerService, LoggerServiceToken } from '@interfaces/logger.service';
import { LoadingBarHttpClientModule } from '@ngx-loading-bar/http-client';
import { LoadingBarRouterModule } from '@ngx-loading-bar/router';
import { ApiService } from '@services/api.service';
import { AppInitService } from '@services/app-init.service';
import { ClientIdHttpInterceptor } from '@services/client-id.http-interceptor';
import { ClientVersionHttpInterceptor } from '@services/client-version.http-interceptor';
import { CommonErrorHandler } from '@services/common-error.handler';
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
  CoreModule,
  DefaultTranslateMetaLoader,
  DefaultTranslateModule,
  SsrTranslateLoader,
  StDynamicDialogModule,
  TranslateMetaModule,
  TranslateMetaSettings
} from '@stewie/framework';
import { MessageService } from 'primeng/api';
import { ProgressBarModule } from 'primeng/progressbar';
import { AppRoutingModule } from './app-routing.module';
import { AppActivator, AppComponent, AppWrapperComponent } from './app.component';


@Injectable()
export class LoggerServiceDepHolder {
  constructor(@Inject(LoggerServiceToken) public loggerService: LoggerService) {
  }
}

export const translateMetaSettings: () => TranslateMetaSettings = () => {
  return {
    applicationName: staticValues.applicationName,
    pageTitleSeparator: '|',
    enableTracing: false,
    descriptionMaxLength: 170
  };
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
    ApiModule,
    AuthModule.forRoot(JwtAuthService, {}),
    AppRoutingModule,
    DefaultTranslateModule.forRoot({
      useDefaultLang: true,
      defaultLanguage: 'en',
      loader: SsrTranslateLoader
    }),
    TranslateMetaModule.forRoot(DefaultTranslateMetaLoader, translateMetaSettings()),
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
    TopbarTitleService
  ]
})
export class AppSharedModule {
}
