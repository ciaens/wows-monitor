import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { TranslateModule } from '@ngx-translate/core';
import { IsDesktopDirective } from '@shared/directives/is-desktop.directive';
import { IsWindowsDirective } from '@shared/directives/is-windows.directive';
import { MainRoutingModule } from './main-routing.module';
import { MainComponent } from './main.component';
import { TitlebarComponent } from './titlebar/titlebar.component';

@NgModule({
    declarations: [
        MainComponent,
        TitlebarComponent,
        // TopbarComponent,
        // MenuComponent,
        // PathPickerComponent,
        // ConnectionComponent,
        // StatusComponent,
        // QrComponent,
        // QrScanComponent,
        // PathPickerDialogComponent,
        // AnalyticsInfoComponent,
        // QuickSwitchComponent,
        // SetPositionComponent
    ],
  imports: [
    CommonModule,
    MainRoutingModule,
    TranslateModule,
    IsDesktopDirective,
    IsWindowsDirective,
    FontAwesomeModule
  ]
})
export class MainModule {
}
