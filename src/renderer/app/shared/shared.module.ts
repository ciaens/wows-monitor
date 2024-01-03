import { NgModule } from '@angular/core';
import { ShowdownComponent } from '@shared/components/showdown/showdown.component';
import { DeviceNamePipe } from '@shared/pipes/device-name.pipe';
import { FilePickerComponent } from './components/file-picker/file-picker.component';
import { ExternalLinkDirective } from './directives/external-link.directive';
import { IsBrowserDirective } from './directives/is-browser.directive';
import { IsDesktopDirective } from './directives/is-desktop.directive';
import { IsWindowsDirective } from './directives/is-windows.directive';
import { ShowMenuEntryDirective } from './directives/show-menu-entry.directive';
import { ShowOnScrollDirective } from './directives/show-on-scroll.directive';
import { AddPlusPipe } from './pipes/add-plus.pipe';
import { JoinPipe } from './pipes/join.pipe';
import { ReplaceWhitespacePipe } from './pipes/replace-whitespaces.pipe';
import { ResolveClansPipe } from './pipes/resolve-clans.pipe';
import { RomanPipe } from './pipes/roman.pipe';
import { SanitizeCssPipe } from './pipes/sanitize-css.pipe';
import { SanitizeHtmlPipe } from './pipes/sanitize-html.pipe';
import { WowsKarmaPipe } from './pipes/wows-karma.pipe';
import { WowsNumbersPipe } from './pipes/wows-numbers.pipe';

export function declarations() {
  return [
    IsDesktopDirective,
    IsBrowserDirective,
    IsWindowsDirective,
    ShowMenuEntryDirective,
    ExternalLinkDirective,
    ShowOnScrollDirective,
    JoinPipe,
    SanitizeCssPipe,
    SanitizeHtmlPipe,
    ReplaceWhitespacePipe,
    RomanPipe,
    WowsNumbersPipe,
    WowsKarmaPipe,
    AddPlusPipe,
    ResolveClansPipe,
    ShowdownComponent,
    FilePickerComponent,
    DeviceNamePipe
  ]
}

@NgModule({
  // declarations: [...declarations()],
  // exports: [...declarations()],
  imports: [
    // CommonModule,
    // PipesModule,
    // ReactiveFormsModule,
    // InputTextModule,
    // ButtonModule,
  ],
  providers: []
})
export class SharedModule {
}
