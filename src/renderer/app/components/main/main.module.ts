import { AsyncPipe, CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { LoadingBarModule } from '@ngx-loading-bar/core';
import { TranslateModule } from '@ngx-translate/core';
import { IsBrowserDirective } from '@shared/directives/is-browser.directive';
import { IsDesktopDirective } from '@shared/directives/is-desktop.directive';
import { IsWindowsDirective } from '@shared/directives/is-windows.directive';
import { ShowMenuEntryDirective } from '@shared/directives/show-menu-entry.directive';
import { MatchGroupEqualsPipe } from '@shared/pipes/match-group-equals.pipe';
import { MatchGroupPipe } from '@shared/pipes/match-group.pipe';
import { DirectivesModule, PipesModule } from '@stewie/framework';
import { BlockUIModule } from 'primeng/blockui';
import { ButtonModule } from 'primeng/button';
import { InputNumberModule } from 'primeng/inputnumber';
import { InputSwitchModule } from 'primeng/inputswitch';
import { MenuModule } from 'primeng/menu';
import { SidebarModule } from 'primeng/sidebar';
import { ToastModule } from 'primeng/toast';
import { TooltipModule } from 'primeng/tooltip';
import { MainRoutingModule } from './main-routing.module';
import { MainComponent } from './main.component';
import { SetPositionComponent } from './set-position/set-position.component';
import { TitlebarComponent } from './titlebar/titlebar.component';
import { MenuComponent } from './topbar/menu/menu.component';
import { QuickSwitchComponent } from './topbar/quick-switch/quick-switch.component';
import { TopbarComponent } from './topbar/topbar.component';

@NgModule({
  declarations: [
    MainComponent,
    TitlebarComponent,
    TopbarComponent,
    MenuComponent,
    QuickSwitchComponent,
    SetPositionComponent
    // PathPickerComponent,
    // ConnectionComponent,
    // StatusComponent,
    // QrComponent,
    // QrScanComponent,
    // PathPickerDialogComponent,
    // AnalyticsInfoComponent,
  ],
  imports: [
    PipesModule,
    MainRoutingModule,
    TranslateModule,
    IsDesktopDirective,
    IsWindowsDirective,
    IsBrowserDirective,
    FontAwesomeModule,
    LoadingBarModule,
    ToastModule,
    SidebarModule,
    TooltipModule,
    DirectivesModule,
    MatchGroupPipe,
    MatchGroupEqualsPipe,
    AsyncPipe,
    ShowMenuEntryDirective,
    ButtonModule,
    BlockUIModule,
    MenuModule,
    InputSwitchModule,
    ReactiveFormsModule,
    InputNumberModule
  ]
})
export class MainModule {
}
