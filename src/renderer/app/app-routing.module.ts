import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { StRoutes } from '@stewie/framework';
import { appCanActivate } from './app.activator';
import { AppComponent } from './app.component';

const routes: StRoutes = [
  {
    path: '',
    component: AppComponent,
    canActivate: [appCanActivate],
    children: [
      {
        path: '',
        loadChildren: () => import('./components/main/main.module').then(m => m.MainModule)
      },
      // {
      //   path: 'connect/:token',
      //   component: ConnectComponent
      // }
    ]
  }

];

@NgModule({
  imports: [RouterModule.forRoot(routes, { onSameUrlNavigation: 'reload', enableTracing: false })],
  exports: [RouterModule]
})
export class AppRoutingModule {
}
