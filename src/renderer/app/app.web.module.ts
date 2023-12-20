import { isDevMode, NgModule } from '@angular/core';
import { ServiceWorkerModule } from '@angular/service-worker';
import { DefaultTranslateModule, SsrTranslateLoader } from '@stewie/framework';
import { AppWrapperComponent } from './app.component';
import { AppModule } from './app.module';

//
// const updateServiceFactory = (swUpdate?: SwUpdate, logger?: LoggerService) => {
//   return !isDevMode()
//     ? new ServiceWorkerUpdateService(swUpdate!, logger!)
//     : new DummyUpdateService();
// };


@NgModule({
  declarations: [],
  imports: [
    AppModule,
    DefaultTranslateModule.forRoot({
      useDefaultLang: true,
      defaultLanguage: 'en',
      loader: SsrTranslateLoader
    }),
    ServiceWorkerModule.register('/ngsw-worker.js', { enabled: !isDevMode() })
  ],
  providers: [
    // { provide: LoggerServiceToken, useClass: ConsoleLoggerService },
    // { provide: UpdateServiceToken, useFactory: updateServiceFactory, deps: [SwUpdate, LoggerServiceToken] },
    // { provide: ElectronServiceToken, useClass: BrowserElectronService },
    // { provide: DeviceUuidServiceToken, useClass: BrowserDeviceUuidService }
  ],
  bootstrap: [AppWrapperComponent]
})
export class AppWebModule {
}
