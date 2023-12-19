import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { marker } from '@biesbjerg/ngx-translate-extract-marker';
import { StRoutes } from '@stewie/framework';
import { SettingsComponent } from './settings.component';

const routes: StRoutes = [
  {
    path: '',
    component: SettingsComponent,
    data: {
      translateMeta: {
        title: marker('meta.settings.title')
      }
    }
  },
  {
    path: ':goto',
    component: SettingsComponent,
    data: {
      translateMeta: {
        title: marker('meta.settings.title')
      }
    }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SettingsRoutingModule {
}
