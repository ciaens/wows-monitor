import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { marker } from '@biesbjerg/ngx-translate-extract-marker';
import { StRoutes } from '@stewie/framework';
import { ChangelogsResolver } from './changelogs-resolver';
import { ChangelogsComponent } from './changelogs.component';

const routes: StRoutes = [
  {
    path: '',
    component: ChangelogsComponent,
    resolve: {
      changelogs: ChangelogsResolver
    },
    data: {
      translateMeta: {
        title: marker('meta.changelogs.title')
      }
    }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ChangelogsRoutingModule {
}
