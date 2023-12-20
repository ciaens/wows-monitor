import { NgModule } from '@angular/core';
import { ElectronApiService } from '@services/desktop/electron-api.service';
import { ElectronTranslateLoader } from '@services/desktop/electron-translate.loader';
import { DefaultTranslateModule } from '@stewie/framework';
import { AppWrapperComponent } from './app.component';
import { AppModule } from './app.module';

// const analyticsServiceFactory = (settingsService: SettingsService, electronService: ElectronService, ) => {
//   return new DesktopGoogleAnalyticsService(settingsService, electronService);
// };


// @NgModule({
//   providers: [
//     // { provide: DirectoryServiceToken, useClass: FsDirectoryService },
//     // { provide: UpdateServiceToken, useClass: ElectronUpdateService, deps: [ElectronServiceToken, SettingsService, LoggerServiceToken] },
//     // { provide: LoggerServiceToken, useClass: ElectronLoggerService },
//     // { provide: AnalyticsServiceToken, useClass: DesktopGoogleAnalyticsService },
//     // { provide: ElectronServiceToken, useClass: DesktopElectronService },
//     // { provide: DeviceUuidServiceToken, useClass: DesktopDeviceUuidService },
//     // ElectronService,
//     // ScreenshotService
//   ]
// })
// export class AppProvidersModule {
// }

@NgModule({
  declarations: [],
  imports: [
    AppModule,
    DefaultTranslateModule.forRoot({
      useDefaultLang: true,
      defaultLanguage: 'en',
      loader: ElectronTranslateLoader
    })
  ],
  bootstrap: [AppWrapperComponent],
  providers: [
    ElectronApiService
  ]
})
export class AppDesktopModule {
}
