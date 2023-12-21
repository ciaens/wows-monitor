/* tslint:disable */
import { NgModule } from '@angular/core';
/* eslint-disable */
import { MatchGroupPipe, RegionPipe } from './pipes';

@NgModule({
  imports: [],
  exports: [
    RegionPipe,
    MatchGroupPipe,
  ],
  declarations: [
    RegionPipe,
    MatchGroupPipe,
  ],
  providers: [
  ],
})
export class EnumPipesModule { }
