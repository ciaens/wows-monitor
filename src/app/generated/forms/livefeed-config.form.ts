/* tslint:disable */
/* eslint-disable */
import { LivefeedConfig } from '../models';
import { AbstractControl, AbstractControlOptions, AsyncValidatorFn, ValidatorFn, Validators } from '@angular/forms';
import { FormControl, FormGroup, ValidatorGetter } from '@stewie/framework';



export interface LivefeedConfigFormControls {
  liveUpdate: FormControl<boolean | null | undefined>;
  notification: FormControl<boolean | null | undefined>;
  notificationFavsOnly: FormControl<boolean | null | undefined>;
  entries: FormControl<number | null | undefined>;
  showFilters: FormControl<boolean | null | undefined>;
}

export class LivefeedConfigForm extends FormGroup<LivefeedConfig> implements LivefeedConfigFormControls {

  liveUpdate!: FormControl<boolean | null | undefined>;
  notification!: FormControl<boolean | null | undefined>;
  notificationFavsOnly!: FormControl<boolean | null | undefined>;
  entries!: FormControl<number | null | undefined>;
  showFilters!: FormControl<boolean | null | undefined>;

	constructor(model: LivefeedConfig | null | undefined, validatorOrOpts?: ValidatorFn | ValidatorFn[] | AbstractControlOptions | null,
              asyncValidator?: AsyncValidatorFn | AsyncValidatorFn[] | null, validatorGetter?: ValidatorGetter) {
    super(model ?? {} as LivefeedConfig, {}, validatorOrOpts, asyncValidator, validatorGetter);
  }

  protected addControls(model: LivefeedConfig) {
    this.liveUpdate = this.addControl('liveUpdate', new FormControl<boolean | null | undefined>(model.liveUpdate, null, null));
    this.notification = this.addControl('notification', new FormControl<boolean | null | undefined>(model.notification, null, null));
    this.notificationFavsOnly = this.addControl('notificationFavsOnly', new FormControl<boolean | null | undefined>(model.notificationFavsOnly, null, null));
    this.entries = this.addControl('entries', new FormControl<number | null | undefined>(model.entries, null, null));
    this.showFilters = this.addControl('showFilters', new FormControl<boolean | null | undefined>(model.showFilters, null, null));

    if(this.validatorGetter?.getCustomValidators) {
      this.validatorGetter.getCustomValidators(this);
    }
    if(this.validatorGetter?.getCustomAsyncValidators){
      this.validatorGetter.getCustomAsyncValidators(this);
    }
  }

  override setControl<K extends keyof LivefeedConfigFormControls, C extends LivefeedConfigFormControls[K]>(controlName: K, control: C) {
    this[controlName] = control as any;
    this.controls[controlName] = control as any;
    control.setParent(this as any);
  }

  override reset(model?: LivefeedConfig | null, options?: Parameters<AbstractControl['reset']>[1]) {
    model = model ?? {} as LivefeedConfig
    this.liveUpdate?.reset(model.liveUpdate, options);    
    this.notification?.reset(model.notification, options);    
    this.notificationFavsOnly?.reset(model.notificationFavsOnly, options);    
    this.entries?.reset(model.entries, options);    
    this.showFilters?.reset(model.showFilters, options);    
  }
  
  override setValue(model?: LivefeedConfig | null, options?: Parameters<AbstractControl['setValue']>[1]) {
    model = model ?? {} as LivefeedConfig
    this.liveUpdate?.setValue(model.liveUpdate, options);
    this.notification?.setValue(model.notification, options);
    this.notificationFavsOnly?.setValue(model.notificationFavsOnly, options);
    this.entries?.setValue(model.entries, options);
    this.showFilters?.setValue(model.showFilters, options);
  }

  // @ts-ignore
  set value(value: LivefeedConfig | null){
    // @ts-ignore
    super['value'] = value;
  }

  // @ts-ignore
  get value(): LivefeedConfig {
    const model = {
      liveUpdate: this.liveUpdate.value,
      notification: this.notification.value,
      notificationFavsOnly: this.notificationFavsOnly.value,
      entries: this.entries.value,
      showFilters: this.showFilters.value,
    } as Partial<LivefeedConfig>;
    
    return { ...this.originalModel, ...model };
  }

  override getRawValue(): LivefeedConfig {
    const model = {
      liveUpdate: this.liveUpdate.getRawValue(),
      notification: this.notification.getRawValue(),
      notificationFavsOnly: this.notificationFavsOnly.getRawValue(),
      entries: this.entries.getRawValue(),
      showFilters: this.showFilters.getRawValue(),
    } as Partial<LivefeedConfig>;
    
    return { ...this.originalModel, ...model };
  }
}