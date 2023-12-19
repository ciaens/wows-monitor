/* tslint:disable */
/* eslint-disable */
import { ChangelogApiService, ClansApiService, ConfigApiService, GameVersionApiService, IdentityApiService, MatchHistoryApiService, ProfileApiService } from './services';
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
  ],
})
export class ApiModule { }
