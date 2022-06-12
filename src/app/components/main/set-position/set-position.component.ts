import { Component, Inject, OnInit } from '@angular/core';
import { AbstractControlOptions, AsyncValidatorFn, ValidatorFn } from '@angular/forms';
import { ElectronService, ElectronServiceToken } from '@interfaces/electron.service';
import { BaseService, FormControl, FormGroup, ValidatorGetter } from '@stewie/framework';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

export interface WindowState {
  x: number;
  y: number;
  width: number;
  height: number;
  maximized: boolean;
}

export class WindowStateFormGroup extends FormGroup<WindowState> {

  constructor(model: WindowState | null | undefined, validatorOrOpts?: ValidatorFn | ValidatorFn[] | AbstractControlOptions | null,
              asyncValidator?: AsyncValidatorFn | AsyncValidatorFn[] | null, validatorGetter?: ValidatorGetter) {
    super(model ?? {} as WindowState, {}, validatorOrOpts, asyncValidator, validatorGetter);
    if (model.maximized) {
      this.disable();
    }
  }

  protected addControls(model: WindowState): void {
    this.addControl('x', new FormControl<number>(model.x));
    this.addControl('y', new FormControl<number>(model.y));
    this.addControl('width', new FormControl<number>(model.width));
    this.addControl('height', new FormControl<number>(model.height));
  }

  get x() {
    return this.controls.x as FormControl<number | null | undefined>;
  }

  get y() {
    return this.controls.y as FormControl<number | null | undefined>;
  }

  get width() {
    return this.controls.width as FormControl<number | null | undefined>;
  }

  get height() {
    return this.controls.height as FormControl<number | null | undefined>;
  }
}

@Component({
  templateUrl: './set-position.component.html',
  providers: [BaseService]
})
export class SetPositionComponent implements OnInit {

  form!: WindowStateFormGroup;

  constructor(public ref: DynamicDialogRef,
              private config: DynamicDialogConfig,
              private base: BaseService,
              @Inject(ElectronServiceToken) private electronService: ElectronService) {
    this.form = new WindowStateFormGroup(config.data as WindowState);
    this.form.valueChanges.pipe(this.base.untilDestroy(), debounceTime(150), distinctUntilChanged()).subscribe(state => {
      this.electronService.ipcRenderer.send('setPosition', state);
    });
  }

  ngOnInit(): void {
  }

}
