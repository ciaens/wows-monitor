import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ConfigtoolComponent } from './configtool.component';

const routes: Routes = [
  {
    path: '',
    component: ConfigtoolComponent,
    data: {
      meta: {
        title: 'meta.configtool.title'
      }
    }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ConfigtoolRoutingModule {
}
