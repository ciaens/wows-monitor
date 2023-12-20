import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { MainRoutingModule } from './main-routing.module';
import { MainComponent } from './main.component';

@NgModule({
    declarations: [
        MainComponent,
        // TopbarComponent,
        // MenuComponent,
        // PathPickerComponent,
        // ConnectionComponent,
        // StatusComponent,
        // TitlebarComponent,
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
    TranslateModule
  ],
    providers: [
    ]
})
export class MainModule {
}
