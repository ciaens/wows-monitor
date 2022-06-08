import { LivefeedConfig } from '../models';
import { AbstractControl, AbstractControlOptions, AsyncValidatorFn, ValidatorFn } from '@angular/forms';
import { FormControl, FormGroup, ValidatorGetter } from '@stewie/framework';



export class LivefeedConfigForm extends FormGroup<LivefeedConfig> {

  constructor(model: LivefeedConfig | null | undefined, validatorOrOpts?: ValidatorFn | ValidatorFn[] | AbstractControlOptions | null,
              asyncValidator?: AsyncValidatorFn | AsyncValidatorFn[] | null, validatorGetter?: ValidatorGetter) {
    super(model ?? {} as LivefeedConfig, {}, validatorOrOpts, asyncValidator, validatorGetter);
  }
  
  protected addControls(model: LivefeedConfig) {
    this.addControl('liveUpdate', new FormControl<boolean | null | undefined>(model?.liveUpdate, null, null));
    this.addControl('notification', new FormControl<boolean | null | undefined>(model?.notification, null, null));
    this.addControl('notificationFavsOnly', new FormControl<boolean | null | undefined>(model?.notificationFavsOnly, null, null));
    this.addControl('entries', new FormControl<number | null | undefined>(model?.entries, null, null));
    this.addControl('showFilters', new FormControl<boolean | null | undefined>(model?.showFilters, null, null));

    if(this.validatorGetter?.getCustomValidators){
      this.validatorGetter.getCustomValidators(this);
    }
    if(this.validatorGetter?.getCustomAsyncValidators){
      this.validatorGetter.getCustomAsyncValidators(this);
    }
  }

  reset(model?: LivefeedConfig | null, options?: Parameters<AbstractControl['reset']>[1]) {
      this.liveUpdate?.reset(model?.liveUpdate, options);    
      this.notification?.reset(model?.notification, options);    
      this.notificationFavsOnly?.reset(model?.notificationFavsOnly, options);    
      this.entries?.reset(model?.entries, options);    
      this.showFilters?.reset(model?.showFilters, options);    
    
  }
  
  setValue(model?: LivefeedConfig | null, options?: Parameters<AbstractControl['setValue']>[1]) {
    this.liveUpdate?.setValue(model?.liveUpdate, options);
    this.notification?.setValue(model?.notification, options);
    this.notificationFavsOnly?.setValue(model?.notificationFavsOnly, options);
    this.entries?.setValue(model?.entries, options);
    this.showFilters?.setValue(model?.showFilters, options);
    
  }


  get liveUpdate() {
    return this.controls.liveUpdate as FormControl<boolean | null | undefined>;
  }
  get notification() {
    return this.controls.notification as FormControl<boolean | null | undefined>;
  }
  get notificationFavsOnly() {
    return this.controls.notificationFavsOnly as FormControl<boolean | null | undefined>;
  }
  get entries() {
    return this.controls.entries as FormControl<number | null | undefined>;
  }
  get showFilters() {
    return this.controls.showFilters as FormControl<boolean | null | undefined>;
  }

  // @ts-ignore
  set value(value: LivefeedConfig | null){
    // @ts-ignore
    super['value'] = value;
  }

  // @ts-ignore
  get value(): LivefeedConfig | null {
    const model = {
      liveUpdate: this.liveUpdate?.value,
      notification: this.notification?.value,
      notificationFavsOnly: this.notificationFavsOnly?.value,
      entries: this.entries?.value,
      showFilters: this.showFilters?.value,
      
    } as LivefeedConfig;
    
    return this.originalModel ? { ...this.originalModel, ...model } : { ...model };
  }

  getRawValue(): LivefeedConfig | null {
    const model = {
      liveUpdate: this.liveUpdate?.getRawValue(),
      notification: this.notification?.getRawValue(),
      notificationFavsOnly: this.notificationFavsOnly?.getRawValue(),
      entries: this.entries?.getRawValue(),
      showFilters: this.showFilters?.getRawValue(),
      
    } as LivefeedConfig;
    
    return this.originalModel ? { ...this.originalModel, ...model } : { ...model };
  }
}
