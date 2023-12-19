import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { marker } from '@biesbjerg/ngx-translate-extract-marker';
import { StRoutes } from '@stewie/framework';
import { AboutComponent } from './about.component';

const routes: StRoutes = [
  {
    path: '',
    component: AboutComponent,
    data: {
      translateMeta: {
        title: marker('meta.about.title')
      }
    }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AboutRoutingModule {
}
