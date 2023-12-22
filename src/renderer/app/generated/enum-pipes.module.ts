/* tslint:disable */
/* eslint-disable */
import { FetchingStatusPipe, MatchGroupPipe, RegionPipe } from './pipes';
import { NgModule } from '@angular/core';

@NgModule({
  imports: [],
  exports: [
    RegionPipe,
    FetchingStatusPipe,
    MatchGroupPipe,
  ],
  declarations: [
    RegionPipe,
    FetchingStatusPipe,
    MatchGroupPipe,
  ],
  providers: [
  ],
})
export class EnumPipesModule { }
