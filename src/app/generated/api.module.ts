/* tslint:disable */
/* eslint-disable */
import { ChangelogApiService, ClansApiService, ConfigApiService, DownloadsApiService, GameVersionApiService, IdentityApiService, MatchHistoryApiService, ProfileApiService, SignalRApiService, StatsApiService, WebConnectApiService } from './services';
import { API_URL } from './api-url.token';
import { ModuleWithProviders, NgModule } from '@angular/core';

@NgModule({
  imports: [],
  exports: [
  ],
  declarations: [
  ],
  providers: [
    ChangelogApiService,
    ClansApiService,
    ConfigApiService,
    DownloadsApiService,
    GameVersionApiService,
    IdentityApiService,
    MatchHistoryApiService,
    ProfileApiService,
    SignalRApiService,
    StatsApiService,
    WebConnectApiService,
  ],
})
export class ApiModule {
  static forRoot(apiUrl: string): ModuleWithProviders<ApiModule> {
    return {
      ngModule: ApiModule,
      providers: [
        { provide: API_URL, useValue: apiUrl }
      ]
    };
  }
}
