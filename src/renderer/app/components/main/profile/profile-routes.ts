import { marker } from '@jsverse/transloco-keys-manager/marker';
import { StRoutes } from '@stewie/framework/common';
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
