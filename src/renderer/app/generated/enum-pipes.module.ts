/* tslint:disable */
/* eslint-disable */
import { MatchGroupPipe, RegionPipe } from './pipes';
import { NgModule } from '@angular/core';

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
