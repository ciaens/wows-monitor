import { Provider } from '@angular/core';
import { LOADING_BAR_CONFIG } from '@ngx-loading-bar/core';
import { TranslateMetaSettings } from '@stewie/framework';

export const provideLoadingBarConfiguration: () => Provider = () => ({ provide: LOADING_BAR_CONFIG, useValue: { latencyThreshold: 100 } });

export const translateMetaSettings: () => TranslateMetaSettings = () => {
  return {
    applicationName: 'WoWs Monitor',
    pageTitleSeparator: '|',
    enableTracing: false,
    descriptionMaxLength: 170
  };
};
