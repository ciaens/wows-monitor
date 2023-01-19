/* tslint:disable */
/* eslint-disable */
import { ConfigtoolConfig } from '../models';
import { AbstractControl, AbstractControlOptions, AsyncValidatorFn, ValidatorFn, Validators } from '@angular/forms';
import { FormControl, FormGroup, ValidatorGetter } from '@stewie/framework';



export interface ConfigtoolConfigFormControls {
  clientPaths: FormControl<string[]>;
  maxFrameRate: FormControl<number | null | undefined>;
  cacheEffectsEnabled: FormControl<boolean | null | undefined>;
  cacheEffects: FormControl<boolean | null | undefined>;
  streamCacheSizeKBEnabled: FormControl<boolean | null | undefined>;
  streamCacheSizeKB: FormControl<number | null | undefined>;
  maxReplaysToSaveEnabled: FormControl<boolean | null | undefined>;
  maxReplaysToSave: FormControl<number | null | undefined>;
  versionedReplaysEnabled: FormControl<boolean | null | undefined>;
  versionedReplays: FormControl<boolean | null | undefined>;
}

export class ConfigtoolConfigForm extends FormGroup<ConfigtoolConfig> implements ConfigtoolConfigFormControls {

  clientPaths!: FormControl<string[]>;
  maxFrameRate!: FormControl<number | null | undefined>;
  cacheEffectsEnabled!: FormControl<boolean | null | undefined>;
  cacheEffects!: FormControl<boolean | null | undefined>;
  streamCacheSizeKBEnabled!: FormControl<boolean | null | undefined>;
  streamCacheSizeKB!: FormControl<number | null | undefined>;
  maxReplaysToSaveEnabled!: FormControl<boolean | null | undefined>;
  maxReplaysToSave!: FormControl<number | null | undefined>;
  versionedReplaysEnabled!: FormControl<boolean | null | undefined>;
  versionedReplays!: FormControl<boolean | null | undefined>;

	constructor(model: ConfigtoolConfig | null | undefined, validatorOrOpts?: ValidatorFn | ValidatorFn[] | AbstractControlOptions | null,
              asyncValidator?: AsyncValidatorFn | AsyncValidatorFn[] | null, validatorGetter?: ValidatorGetter) {
    super(model ?? {} as ConfigtoolConfig, {}, validatorOrOpts, asyncValidator, validatorGetter);
  }

  protected addControls(model: ConfigtoolConfig) {
    this.clientPaths = this.addControl('clientPaths', new FormControl<string[]>(model.clientPaths, null, null));
    this.maxFrameRate = this.addControl('maxFrameRate', new FormControl<number | null | undefined>(model.maxFrameRate, null, null));
    this.cacheEffectsEnabled = this.addControl('cacheEffectsEnabled', new FormControl<boolean | null | undefined>(model.cacheEffectsEnabled, null, null));
    this.cacheEffects = this.addControl('cacheEffects', new FormControl<boolean | null | undefined>(model.cacheEffects, null, null));
    this.streamCacheSizeKBEnabled = this.addControl('streamCacheSizeKBEnabled', new FormControl<boolean | null | undefined>(model.streamCacheSizeKBEnabled, null, null));
    this.streamCacheSizeKB = this.addControl('streamCacheSizeKB', new FormControl<number | null | undefined>(model.streamCacheSizeKB, null, null));
    this.maxReplaysToSaveEnabled = this.addControl('maxReplaysToSaveEnabled', new FormControl<boolean | null | undefined>(model.maxReplaysToSaveEnabled, null, null));
    this.maxReplaysToSave = this.addControl('maxReplaysToSave', new FormControl<number | null | undefined>(model.maxReplaysToSave, null, null));
    this.versionedReplaysEnabled = this.addControl('versionedReplaysEnabled', new FormControl<boolean | null | undefined>(model.versionedReplaysEnabled, null, null));
    this.versionedReplays = this.addControl('versionedReplays', new FormControl<boolean | null | undefined>(model.versionedReplays, null, null));

    if(this.validatorGetter?.getCustomValidators) {
      this.validatorGetter.getCustomValidators(this);
    }
    if(this.validatorGetter?.getCustomAsyncValidators){
      this.validatorGetter.getCustomAsyncValidators(this);
    }
  }

  override setControl<K extends keyof ConfigtoolConfigFormControls, C extends ConfigtoolConfigFormControls[K]>(controlName: K, control: C) {
    this[controlName] = control as any;
    this.controls[controlName] = control as any;
    control.setParent(this as any);
  }

  override reset(model?: ConfigtoolConfig | null, options?: Parameters<AbstractControl['reset']>[1]) {
    model = model ?? {} as ConfigtoolConfig
    this.clientPaths?.reset(model.clientPaths, options);    
    this.maxFrameRate?.reset(model.maxFrameRate, options);    
    this.cacheEffectsEnabled?.reset(model.cacheEffectsEnabled, options);    
    this.cacheEffects?.reset(model.cacheEffects, options);    
    this.streamCacheSizeKBEnabled?.reset(model.streamCacheSizeKBEnabled, options);    
    this.streamCacheSizeKB?.reset(model.streamCacheSizeKB, options);    
    this.maxReplaysToSaveEnabled?.reset(model.maxReplaysToSaveEnabled, options);    
    this.maxReplaysToSave?.reset(model.maxReplaysToSave, options);    
    this.versionedReplaysEnabled?.reset(model.versionedReplaysEnabled, options);    
    this.versionedReplays?.reset(model.versionedReplays, options);    
  }
  
  override setValue(model?: ConfigtoolConfig | null, options?: Parameters<AbstractControl['setValue']>[1]) {
    model = model ?? {} as ConfigtoolConfig
    this.clientPaths?.setValue(model.clientPaths, options);
    this.maxFrameRate?.setValue(model.maxFrameRate, options);
    this.cacheEffectsEnabled?.setValue(model.cacheEffectsEnabled, options);
    this.cacheEffects?.setValue(model.cacheEffects, options);
    this.streamCacheSizeKBEnabled?.setValue(model.streamCacheSizeKBEnabled, options);
    this.streamCacheSizeKB?.setValue(model.streamCacheSizeKB, options);
    this.maxReplaysToSaveEnabled?.setValue(model.maxReplaysToSaveEnabled, options);
    this.maxReplaysToSave?.setValue(model.maxReplaysToSave, options);
    this.versionedReplaysEnabled?.setValue(model.versionedReplaysEnabled, options);
    this.versionedReplays?.setValue(model.versionedReplays, options);
  }

  // @ts-ignore
  set value(value: ConfigtoolConfig | null){
    // @ts-ignore
    super['value'] = value;
  }

  // @ts-ignore
  get value(): ConfigtoolConfig {
    const model = {
      clientPaths: this.clientPaths.value,
      maxFrameRate: this.maxFrameRate.value,
      cacheEffectsEnabled: this.cacheEffectsEnabled.value,
      cacheEffects: this.cacheEffects.value,
      streamCacheSizeKBEnabled: this.streamCacheSizeKBEnabled.value,
      streamCacheSizeKB: this.streamCacheSizeKB.value,
      maxReplaysToSaveEnabled: this.maxReplaysToSaveEnabled.value,
      maxReplaysToSave: this.maxReplaysToSave.value,
      versionedReplaysEnabled: this.versionedReplaysEnabled.value,
      versionedReplays: this.versionedReplays.value,
    } as Partial<ConfigtoolConfig>;
    
    return { ...this.originalModel, ...model };
  }

  override getRawValue(): ConfigtoolConfig {
    const model = {
      clientPaths: this.clientPaths.getRawValue(),
      maxFrameRate: this.maxFrameRate.getRawValue(),
      cacheEffectsEnabled: this.cacheEffectsEnabled.getRawValue(),
      cacheEffects: this.cacheEffects.getRawValue(),
      streamCacheSizeKBEnabled: this.streamCacheSizeKBEnabled.getRawValue(),
      streamCacheSizeKB: this.streamCacheSizeKB.getRawValue(),
      maxReplaysToSaveEnabled: this.maxReplaysToSaveEnabled.getRawValue(),
      maxReplaysToSave: this.maxReplaysToSave.getRawValue(),
      versionedReplaysEnabled: this.versionedReplaysEnabled.getRawValue(),
      versionedReplays: this.versionedReplays.getRawValue(),
    } as Partial<ConfigtoolConfig>;
    
    return { ...this.originalModel, ...model };
  }
}