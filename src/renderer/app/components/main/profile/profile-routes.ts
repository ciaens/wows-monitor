import { marker } from '@biesbjerg/ngx-translate-extract-marker';
import { StRoutes } from '@stewie/framework';
import { ProfileComponent } from './profile.component';
import { profileResolver } from './profile.resolver';

export default [{
  path: '',
  component: ProfileComponent,
  resolve: {
    profile: profileResolver
  },
  runGuardsAndResolvers: 'always',
  data: {
    translateMeta: {
      title: marker('meta.profile.title')
    }
  }
}] satisfies StRoutes;
