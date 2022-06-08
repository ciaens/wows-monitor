import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ChangelogsResolver } from './changelogs-resolver';
import { ChangelogsComponent } from './changelogs.component';

const routes: Routes = [
  {
    path: '',
    component: ChangelogsComponent,
    resolve: {
      changelogs: ChangelogsResolver
    },
    data: {
      meta: {
        title: 'meta.changelogs.title'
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
