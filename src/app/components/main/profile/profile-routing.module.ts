import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { marker } from '@biesbjerg/ngx-translate-extract-marker';
import { ProfileResolver } from '@components/main/profile/profile.resolver';
import { StRoutes } from '@stewie/framework';
import { ProfileComponent } from './profile.component';

const routes: StRoutes = [{
  path: '',
  component: ProfileComponent,
  resolve: {
    profile: ProfileResolver
  },
  runGuardsAndResolvers: 'always',
  data: {
    translateMeta: {
      title: marker('meta.profile.title')
    }
  }
}];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProfileRoutingModule {
}
