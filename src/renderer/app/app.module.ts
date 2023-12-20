import { HttpClientModule } from '@angular/common/http';
import { Inject, Injectable, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ConnectComponent } from '@components/connect/connect.component';
import { ApiModule } from '@generated/api.module';
import { LoggerService, LoggerServiceToken } from '@interfaces/logger.service';
import { LoadingBarHttpClientModule } from '@ngx-loading-bar/http-client';
import { LoadingBarRouterModule } from '@ngx-loading-bar/router';
import { AppInitService, CoreModule, DefaultTranslateMetaLoader, TranslateMetaModule } from '@stewie/framework';
import { ProgressBarModule } from 'primeng/progressbar';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent, AppWrapperComponent } from './app.component';
import { provideLoadingBarConfiguration, translateMetaSettings } from './app.module.extensions';


@Injectable()
export class LoggerServiceDepHolder {
  constructor(@Inject(LoggerServiceToken) public loggerService: LoggerService) {
  }
}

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
    AppRoutingModule,
    ApiModule,
    HttpClientModule,
    LoadingBarRouterModule,
    LoadingBarHttpClientModule,
    // AuthModule.forRoot(JwtAuthService, {}),
    TranslateMetaModule.forRoot(DefaultTranslateMetaLoader, translateMetaSettings()),
    ProgressBarModule
  ],
  providers: [
    AppInitService,
    provideLoadingBarConfiguration()
    // { provide: ErrorHandler, useClass: CommonErrorHandler },
    // GatewayService,
    // { provide: HTTP_INTERCEPTORS, useClass: RegionRequestInterceptor, multi: true },
    // { provide: HTTP_INTERCEPTORS, useClass: JwtInterceptor, multi: true },
    // { provide: HTTP_INTERCEPTORS, useClass: ClientIdHttpInterceptor, multi: true },
    // { provide: HTTP_INTERCEPTORS, useClass: ClientVersionHttpInterceptor, multi: true },
    // ApiService,
    // ResizeService,
    // LoggerServiceDepHolder,
    // MessageService,
    // SettingsService,
    // LivefeedService,
    // ScrollService,
    // CwHistoryListService,
    // GatewayTokenService,
    // TopbarTitleService
  ]
})
export class AppModule {
}
