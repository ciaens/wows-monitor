import { Component, Inject, Input, NgZone, OnInit, Optional } from '@angular/core';
import { UntypedFormControl } from '@angular/forms';
import { ElectronService, ElectronServiceToken } from '@interfaces/electron.service';

@Component({
  selector: 'app-file-picker',
  templateUrl: './file-picker.component.html'
})
export class FilePickerComponent implements OnInit {

  @Input()
  control?: UntypedFormControl;

  @Input()
  defaultPath?: string;

  constructor(@Inject(ElectronServiceToken) @Optional() private electronService: ElectronService,
              private ngZone: NgZone) {

  }

  ngOnInit(): void {
  }

  public async selectPath() {
    const odr = await this.electronService.showOpenDialog({
      defaultPath: this.control?.value ?? this.defaultPath ?? '',
      properties: ['openDirectory']
    });
    if (odr && odr.filePaths && odr.filePaths.length > 0) {
      this.ngZone.run(() => this.control?.setValue(odr.filePaths[0]));
    }
  }
}
