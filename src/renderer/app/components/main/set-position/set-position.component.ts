import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AbstractControlOptions, AsyncValidatorFn, ReactiveFormsModule, ValidatorFn } from '@angular/forms';
import { ELECTRON_API } from '@services/interfaces/electron-api.interface';
import { FormControl, FormGroup, ValidatorGetter } from '@stewie/framework/common';
import { DynamicDialogConfig } from 'primeng/dynamicdialog';
import { InputNumberModule } from 'primeng/inputnumber';
import { debounceTime, skip } from 'rxjs/operators';
import { type WindowState } from '../../../../../preload/models/window-state';

class WindowStateFormGroup extends FormGroup<WindowState> {

  constructor(model: WindowState | null | undefined, validatorOrOpts?: ValidatorFn | ValidatorFn[] | AbstractControlOptions | null,
              asyncValidator?: AsyncValidatorFn | AsyncValidatorFn[] | null, validatorGetter?: ValidatorGetter) {
    super(model ?? {} as WindowState, {}, validatorOrOpts, asyncValidator, validatorGetter);
    if (model?.maximized) {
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
    return this.controls['x'] as FormControl<number | null | undefined>;
  }

  get y() {
    return this.controls['y'] as FormControl<number | null | undefined>;
  }

  get width() {
    return this.controls['width'] as FormControl<number | null | undefined>;
  }

  get height() {
    return this.controls['height'] as FormControl<number | null | undefined>;
  }
}

@Component({
  templateUrl: './set-position.component.html',
  standalone: true,
  imports: [
    AsyncPipe,
    InputNumberModule,
    ReactiveFormsModule
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SetPositionComponent {

  protected config = inject(DynamicDialogConfig);
  protected electronApi = inject(ELECTRON_API);

  protected form!: WindowStateFormGroup;

  constructor() {
    this.form = new WindowStateFormGroup(this.config.data as WindowState);
    this.form.$.value.pipe(skip(1), takeUntilDestroyed(), debounceTime(150))
      .subscribe(state => {
        this.electronApi.actions.setPosition({
          x: state.x ?? 0,
          y: state.y ?? 0,
          height: state.height ?? 0,
          width: state.width ?? 0,
          maximized: false
        });
      });
  }
}
