/* tslint:disable */
import { NgModule } from '@angular/core';
/* eslint-disable */
import {
  ChangelogApiService,
  ClansApiService,
  ConfigApiService,
  GameVersionApiService,
  IdentityApiService,
  MatchHistoryApiService,
  ProfileApiService,
  StatsApiService,
  WebConnectApiService
} from './services';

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
