import { HttpClientModule } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ConnectComponent } from '@components/connect/connect.component';
import { ApiModule } from '@generated/api.module';
import { LoadingBarHttpClientModule } from '@ngx-loading-bar/http-client';
import { LoadingBarRouterModule } from '@ngx-loading-bar/router';
import { GatewayTokenService } from '@services/gateway-token.service';
import { GatewayService } from '@services/gateway.service';
import { JwtAuthService } from '@services/jwt-auth.service';
import { SettingsService } from '@services/settings.service';
import { TopbarTitleService } from '@services/topbar-title.service';
import {
  AppInitService,
  AuthModule,
  CoreModule,
  DefaultTranslateMetaLoader,
  StDynamicDialogModule,
  TranslateMetaModule
} from '@stewie/framework';
import { ProgressBarModule } from 'primeng/progressbar';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent, AppWrapperComponent } from './app.component';
import { provideLoadingBarConfiguration, translateMetaSettings } from './app.module.extensions';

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
    AuthModule.forRoot(JwtAuthService, {}),
    TranslateMetaModule.forRoot(DefaultTranslateMetaLoader, translateMetaSettings()),
    ProgressBarModule,
    StDynamicDialogModule
  ],
  providers: [
    AppInitService,
    provideLoadingBarConfiguration(),
    GatewayService,
    GatewayTokenService,
    TopbarTitleService,
    SettingsService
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
