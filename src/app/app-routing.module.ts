import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ConnectComponent } from '@components/connect/connect.component';
import { AppActivator, AppComponent } from './app.component';

const routes: StRoutes = [
  {
    path: '',
    component: AppComponent,
    canActivate: [AppActivator],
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
