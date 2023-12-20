import { NgModule } from '@angular/core';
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
    AppModule
  ],
  bootstrap: [AppWrapperComponent]
})
export class AppDesktopModule {
}
