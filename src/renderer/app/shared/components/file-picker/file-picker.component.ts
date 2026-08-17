import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, Input } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ELECTRON_API } from '@services/interfaces/electron-api.interface';
import { FormControl } from '@stewie/framework/common';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'app-file-picker',
  templateUrl: './file-picker.component.html',
  standalone: true,
  imports: [
    InputTextModule,
    ReactiveFormsModule,
    ButtonModule,
    AsyncPipe
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FilePickerComponent {

  private readonly electronApi = inject(ELECTRON_API);

  @Input({ required: true })
  control!: FormControl<string | undefined | null>;

  @Input()
  defaultPath?: string | null;


  protected async selectPath() {
    const odr = await this.electronApi.invoke('openFileDialog', {
      defaultPath: this.control.value ?? this.defaultPath ?? '',
      properties: ['openDirectory']
    });

    this.control.setValue(odr.filePaths[0]);
  }
}
