import { StRoute } from '@stewie/framework';
import { appCanActivate } from './app.activator';
import { AppComponent } from './app.component';

export default [
  {
    path: '',
    component: AppComponent,
    canActivate: [appCanActivate],
    children: [
      {
        path: '',
        loadChildren: () => import('./components/main/main.routes')
      }
      // {
      //   path: 'connect/:token',
      //   component: ConnectComponent
      // }
    ]
  }

] satisfies StRoute[];
