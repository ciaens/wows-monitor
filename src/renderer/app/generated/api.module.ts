/* tslint:disable */
/* eslint-disable */
import { ChangelogApiService, ClansApiService, ConfigApiService, GameVersionApiService, IdentityApiService, MatchHistoryApiService, ProfileApiService, StatsApiService, WebConnectApiService } from './services';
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
    GameVersionApiService,
    IdentityApiService,
    MatchHistoryApiService,
    ProfileApiService,
    StatsApiService,
    WebConnectApiService,
  ],
})
export class ApiModule { }
