import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ConnectComponent } from '@components/connect/connect.component';
import { MetaGuard } from '@stewie/meta';
import { AppActivator, AppComponent } from './app.component';

const routes: Routes = [
  {
    path: '',
    component: AppComponent,
    canActivate: [AppActivator],
    canActivateChild: [MetaGuard],
    children: [
      {
        path: '',
        loadChildren: () => import('./components/main/main.module').then(m => m.MainModule)
      },
      {
        path: 'connect/:token',
        component: ConnectComponent
      }
    ]
  }

];

@NgModule({
  imports: [RouterModule.forRoot(routes, { onSameUrlNavigation: 'reload', enableTracing: false })],
  exports: [RouterModule]
})
export class AppRoutingModule {
}
