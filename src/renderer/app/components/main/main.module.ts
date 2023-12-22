import { AsyncPipe, NgStyle } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { EnumPipesModule } from '@generated/enum-pipes.module';
import { LoadingBarModule } from '@ngx-loading-bar/core';
import { TranslateModule } from '@ngx-translate/core';
import { ExternalLinkDirective } from '@shared/directives/external-link.directive';
import { IsBrowserDirective } from '@shared/directives/is-browser.directive';
import { IsDesktopDirective } from '@shared/directives/is-desktop.directive';
import { IsWindowsDirective } from '@shared/directives/is-windows.directive';
import { ShowMenuEntryDirective } from '@shared/directives/show-menu-entry.directive';
import { GatewayStatusPipe } from '@shared/pipes/gateway-status.pipe';
import { DirectivesModule, PipesModule, ShowOnDirective } from '@stewie/framework';
import { ZXingScannerModule } from '@zxing/ngx-scanner';
import { BlockUIModule } from 'primeng/blockui';
import { ButtonModule } from 'primeng/button';
import { DropdownModule } from 'primeng/dropdown';
import { InputNumberModule } from 'primeng/inputnumber';
import { InputSwitchModule } from 'primeng/inputswitch';
import { InputTextModule } from 'primeng/inputtext';
import { MenuModule } from 'primeng/menu';
import { OverlayPanelModule } from 'primeng/overlaypanel';
import { SidebarModule } from 'primeng/sidebar';
import { ToastModule } from 'primeng/toast';
import { TooltipModule } from 'primeng/tooltip';
import { MainRoutingModule } from './main-routing.module';
import { MainComponent } from './main.component';
import { SetPositionComponent } from './set-position/set-position.component';
import { TitlebarComponent } from './titlebar/titlebar.component';
import { ConnectionComponent } from './topbar/connection/connection.component';
import { QrScanComponent } from './topbar/connection/qr-scan/qr-scan.component';
import { QrComponent } from './topbar/connection/qr/qr.component';
import { MenuComponent } from './topbar/menu/menu.component';
import { QuickSwitchComponent } from './topbar/quick-switch/quick-switch.component';
import { StatusComponent } from './topbar/status/status.component';
import { TopbarComponent } from './topbar/topbar.component';

@NgModule({
  declarations: [
    MainComponent,
    TitlebarComponent,
    TopbarComponent,
    MenuComponent,
    QuickSwitchComponent,
    SetPositionComponent,
    StatusComponent,
    ConnectionComponent,
    QrScanComponent,
    QrComponent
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
    AsyncPipe,
    ShowMenuEntryDirective,
    ButtonModule,
    BlockUIModule,
    MenuModule,
    InputSwitchModule,
    ReactiveFormsModule,
    InputNumberModule,
    EnumPipesModule,
    OverlayPanelModule,
    GatewayStatusPipe,
    ShowOnDirective,
    DropdownModule,
    FormsModule,
    NgStyle,
    ZXingScannerModule,
    InputTextModule,
    ExternalLinkDirective
  ]
})
export class MainModule {
}
