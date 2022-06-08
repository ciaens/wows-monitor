import { ConfigtoolConfig } from '../models';
import { AbstractControl, AbstractControlOptions, AsyncValidatorFn, ValidatorFn } from '@angular/forms';
import { FormControl, FormGroup, ValidatorGetter } from '@stewie/framework';



export class ConfigtoolConfigForm extends FormGroup<ConfigtoolConfig> {

  constructor(model: ConfigtoolConfig | null | undefined, validatorOrOpts?: ValidatorFn | ValidatorFn[] | AbstractControlOptions | null,
              asyncValidator?: AsyncValidatorFn | AsyncValidatorFn[] | null, validatorGetter?: ValidatorGetter) {
    super(model ?? {} as ConfigtoolConfig, {}, validatorOrOpts, asyncValidator, validatorGetter);
  }
  
  protected addControls(model: ConfigtoolConfig) {
    this.addControl('clientPaths', new FormControl<string[] | null | undefined>(model?.clientPaths ?? [], null, null));
    this.addControl('maxFrameRate', new FormControl<number | null | undefined>(model?.maxFrameRate, null, null));
    this.addControl('cacheEffectsEnabled', new FormControl<boolean | null | undefined>(model?.cacheEffectsEnabled, null, null));
    this.addControl('cacheEffects', new FormControl<boolean | null | undefined>(model?.cacheEffects, null, null));
    this.addControl('streamCacheSizeKBEnabled', new FormControl<boolean | null | undefined>(model?.streamCacheSizeKBEnabled, null, null));
    this.addControl('streamCacheSizeKB', new FormControl<number | null | undefined>(model?.streamCacheSizeKB, null, null));
    this.addControl('maxReplaysToSaveEnabled', new FormControl<boolean | null | undefined>(model?.maxReplaysToSaveEnabled, null, null));
    this.addControl('maxReplaysToSave', new FormControl<number | null | undefined>(model?.maxReplaysToSave, null, null));
    this.addControl('versionedReplaysEnabled', new FormControl<boolean | null | undefined>(model?.versionedReplaysEnabled, null, null));
    this.addControl('versionedReplays', new FormControl<boolean | null | undefined>(model?.versionedReplays, null, null));

    if(this.validatorGetter?.getCustomValidators){
      this.validatorGetter.getCustomValidators(this);
    }
    if(this.validatorGetter?.getCustomAsyncValidators){
      this.validatorGetter.getCustomAsyncValidators(this);
    }
  }

  reset(model?: ConfigtoolConfig | null, options?: Parameters<AbstractControl['reset']>[1]) {
      this.clientPaths?.reset(model?.clientPaths ?? [], options);    
      this.maxFrameRate?.reset(model?.maxFrameRate, options);    
      this.cacheEffectsEnabled?.reset(model?.cacheEffectsEnabled, options);    
      this.cacheEffects?.reset(model?.cacheEffects, options);    
      this.streamCacheSizeKBEnabled?.reset(model?.streamCacheSizeKBEnabled, options);    
      this.streamCacheSizeKB?.reset(model?.streamCacheSizeKB, options);    
      this.maxReplaysToSaveEnabled?.reset(model?.maxReplaysToSaveEnabled, options);    
      this.maxReplaysToSave?.reset(model?.maxReplaysToSave, options);    
      this.versionedReplaysEnabled?.reset(model?.versionedReplaysEnabled, options);    
      this.versionedReplays?.reset(model?.versionedReplays, options);    
    
  }
  
  setValue(model?: ConfigtoolConfig | null, options?: Parameters<AbstractControl['setValue']>[1]) {
    this.clientPaths?.setValue(model?.clientPaths ?? [], options);
    this.maxFrameRate?.setValue(model?.maxFrameRate, options);
    this.cacheEffectsEnabled?.setValue(model?.cacheEffectsEnabled, options);
    this.cacheEffects?.setValue(model?.cacheEffects, options);
    this.streamCacheSizeKBEnabled?.setValue(model?.streamCacheSizeKBEnabled, options);
    this.streamCacheSizeKB?.setValue(model?.streamCacheSizeKB, options);
    this.maxReplaysToSaveEnabled?.setValue(model?.maxReplaysToSaveEnabled, options);
    this.maxReplaysToSave?.setValue(model?.maxReplaysToSave, options);
    this.versionedReplaysEnabled?.setValue(model?.versionedReplaysEnabled, options);
    this.versionedReplays?.setValue(model?.versionedReplays, options);
    
  }


  get clientPaths() {
    return this.controls.clientPaths as FormControl<string[] | null | undefined>;
  }
  get maxFrameRate() {
    return this.controls.maxFrameRate as FormControl<number | null | undefined>;
  }
  get cacheEffectsEnabled() {
    return this.controls.cacheEffectsEnabled as FormControl<boolean | null | undefined>;
  }
  get cacheEffects() {
    return this.controls.cacheEffects as FormControl<boolean | null | undefined>;
  }
  get streamCacheSizeKBEnabled() {
    return this.controls.streamCacheSizeKBEnabled as FormControl<boolean | null | undefined>;
  }
  get streamCacheSizeKB() {
    return this.controls.streamCacheSizeKB as FormControl<number | null | undefined>;
  }
  get maxReplaysToSaveEnabled() {
    return this.controls.maxReplaysToSaveEnabled as FormControl<boolean | null | undefined>;
  }
  get maxReplaysToSave() {
    return this.controls.maxReplaysToSave as FormControl<number | null | undefined>;
  }
  get versionedReplaysEnabled() {
    return this.controls.versionedReplaysEnabled as FormControl<boolean | null | undefined>;
  }
  get versionedReplays() {
    return this.controls.versionedReplays as FormControl<boolean | null | undefined>;
  }

  // @ts-ignore
  set value(value: ConfigtoolConfig | null){
    // @ts-ignore
    super['value'] = value;
  }

  // @ts-ignore
  get value(): ConfigtoolConfig | null {
    const model = {
      clientPaths: this.clientPaths?.value,
      maxFrameRate: this.maxFrameRate?.value,
      cacheEffectsEnabled: this.cacheEffectsEnabled?.value,
      cacheEffects: this.cacheEffects?.value,
      streamCacheSizeKBEnabled: this.streamCacheSizeKBEnabled?.value,
      streamCacheSizeKB: this.streamCacheSizeKB?.value,
      maxReplaysToSaveEnabled: this.maxReplaysToSaveEnabled?.value,
      maxReplaysToSave: this.maxReplaysToSave?.value,
      versionedReplaysEnabled: this.versionedReplaysEnabled?.value,
      versionedReplays: this.versionedReplays?.value,
      
    } as ConfigtoolConfig;
    
    return this.originalModel ? { ...this.originalModel, ...model } : { ...model };
  }

  getRawValue(): ConfigtoolConfig | null {
    const model = {
      clientPaths: this.clientPaths?.getRawValue(),
      maxFrameRate: this.maxFrameRate?.getRawValue(),
      cacheEffectsEnabled: this.cacheEffectsEnabled?.getRawValue(),
      cacheEffects: this.cacheEffects?.getRawValue(),
      streamCacheSizeKBEnabled: this.streamCacheSizeKBEnabled?.getRawValue(),
      streamCacheSizeKB: this.streamCacheSizeKB?.getRawValue(),
      maxReplaysToSaveEnabled: this.maxReplaysToSaveEnabled?.getRawValue(),
      maxReplaysToSave: this.maxReplaysToSave?.getRawValue(),
      versionedReplaysEnabled: this.versionedReplaysEnabled?.getRawValue(),
      versionedReplays: this.versionedReplays?.getRawValue(),
      
    } as ConfigtoolConfig;
    
    return this.originalModel ? { ...this.originalModel, ...model } : { ...model };
  }
}
