import { AppConfig, ClanWarsConfig, ConfigtoolConfig, LivefeedConfig, MonitorConfig } from '../models';
import { ClanWarsConfigForm } from './clan-wars-config.form';
import { ConfigtoolConfigForm } from './configtool-config.form';
import { LivefeedConfigForm } from './livefeed-config.form';
import { MonitorConfigForm } from './monitor-config.form';
import { AbstractControl, AbstractControlOptions, AsyncValidatorFn, ValidatorFn } from '@angular/forms';
import { DateFormControl, FormControl, FormGroup, ValidatorGetter } from '@stewie/framework';



export class AppConfigForm extends FormGroup<AppConfig> {

  constructor(model: AppConfig | null | undefined, validatorOrOpts?: ValidatorFn | ValidatorFn[] | AbstractControlOptions | null,
              asyncValidator?: AsyncValidatorFn | AsyncValidatorFn[] | null, validatorGetter?: ValidatorGetter) {
    super(model ?? {} as AppConfig, {}, validatorOrOpts, asyncValidator, validatorGetter);
  }
  
  protected addControls(model: AppConfig) {
    this.addControl('monitorConfig', new MonitorConfigForm(model?.monitorConfig, null, null, this.validatorGetter));
    this.addControl('analyticsInfoSeen', new FormControl<boolean | null | undefined>(model?.analyticsInfoSeen, null, null));
    this.addControl('signalRToken', new FormControl<string | null | undefined>(model?.signalRToken, null, null));
    this.addControl('selectedDirectory', new FormControl<string | null | undefined>(model?.selectedDirectory, null, null));
    this.addControl('mainClient', new FormControl<string | null | undefined>(model?.mainClient, null, null));
    this.addControl('seenChangelogs', new FormControl<number[] | null | undefined>(model?.seenChangelogs ?? [], null, null));
    this.addControl('uuid', new FormControl<string | null | undefined>(model?.uuid, null, null));
    this.addControl('configtoolConfig', new ConfigtoolConfigForm(model?.configtoolConfig, null, null, this.validatorGetter));
    this.addControl('livefeedConfig', new LivefeedConfigForm(model?.livefeedConfig, null, null, this.validatorGetter));
    this.addControl('clanWarsConfig', new ClanWarsConfigForm(model?.clanWarsConfig, null, null, this.validatorGetter));
    this.addControl('forcePVP', new FormControl<boolean | null | undefined>(model?.forcePVP, null, null));
    this.addControl('lastSave', new DateFormControl(model?.lastSave, null, null));

    if(this.validatorGetter?.getCustomValidators){
      this.validatorGetter.getCustomValidators(this);
    }
    if(this.validatorGetter?.getCustomAsyncValidators){
      this.validatorGetter.getCustomAsyncValidators(this);
    }
  }

  reset(model?: AppConfig | null, options?: Parameters<AbstractControl['reset']>[1]) {
      this.monitorConfig?.reset(model?.monitorConfig, options);    
      this.analyticsInfoSeen?.reset(model?.analyticsInfoSeen, options);    
      this.signalRToken?.reset(model?.signalRToken, options);    
      this.selectedDirectory?.reset(model?.selectedDirectory, options);    
      this.mainClient?.reset(model?.mainClient, options);    
      this.seenChangelogs?.reset(model?.seenChangelogs ?? [], options);    
      this.uuid?.reset(model?.uuid, options);    
      this.configtoolConfig?.reset(model?.configtoolConfig, options);    
      this.livefeedConfig?.reset(model?.livefeedConfig, options);    
      this.clanWarsConfig?.reset(model?.clanWarsConfig, options);    
      this.forcePVP?.reset(model?.forcePVP, options);    
      this.lastSave?.reset(model?.lastSave, options);    
    
  }
  
  setValue(model?: AppConfig | null, options?: Parameters<AbstractControl['setValue']>[1]) {
    this.monitorConfig?.setValue(model?.monitorConfig, options);
    this.analyticsInfoSeen?.setValue(model?.analyticsInfoSeen, options);
    this.signalRToken?.setValue(model?.signalRToken, options);
    this.selectedDirectory?.setValue(model?.selectedDirectory, options);
    this.mainClient?.setValue(model?.mainClient, options);
    this.seenChangelogs?.setValue(model?.seenChangelogs ?? [], options);
    this.uuid?.setValue(model?.uuid, options);
    this.configtoolConfig?.setValue(model?.configtoolConfig, options);
    this.livefeedConfig?.setValue(model?.livefeedConfig, options);
    this.clanWarsConfig?.setValue(model?.clanWarsConfig, options);
    this.forcePVP?.setValue(model?.forcePVP, options);
    this.lastSave?.setValue(model?.lastSave, options);
    
  }


  get monitorConfig() {
    return this.controls.monitorConfig as MonitorConfigForm;
  }
  get analyticsInfoSeen() {
    return this.controls.analyticsInfoSeen as FormControl<boolean | null | undefined>;
  }
  get signalRToken() {
    return this.controls.signalRToken as FormControl<string | null | undefined>;
  }
  get selectedDirectory() {
    return this.controls.selectedDirectory as FormControl<string | null | undefined>;
  }
  get mainClient() {
    return this.controls.mainClient as FormControl<string | null | undefined>;
  }
  get seenChangelogs() {
    return this.controls.seenChangelogs as FormControl<number[] | null | undefined>;
  }
  get uuid() {
    return this.controls.uuid as FormControl<string | null | undefined>;
  }
  get configtoolConfig() {
    return this.controls.configtoolConfig as ConfigtoolConfigForm;
  }
  get livefeedConfig() {
    return this.controls.livefeedConfig as LivefeedConfigForm;
  }
  get clanWarsConfig() {
    return this.controls.clanWarsConfig as ClanWarsConfigForm;
  }
  get forcePVP() {
    return this.controls.forcePVP as FormControl<boolean | null | undefined>;
  }
  get lastSave() {
    return this.controls.lastSave as DateFormControl;
  }

  // @ts-ignore
  set value(value: AppConfig | null){
    // @ts-ignore
    super['value'] = value;
  }

  // @ts-ignore
  get value(): AppConfig | null {
    const model = {
      monitorConfig: this.monitorConfig.value,
      analyticsInfoSeen: this.analyticsInfoSeen?.value,
      signalRToken: this.signalRToken?.value,
      selectedDirectory: this.selectedDirectory?.value,
      mainClient: this.mainClient?.value,
      seenChangelogs: this.seenChangelogs?.value,
      uuid: this.uuid?.value,
      configtoolConfig: this.configtoolConfig.value,
      livefeedConfig: this.livefeedConfig.value,
      clanWarsConfig: this.clanWarsConfig.value,
      forcePVP: this.forcePVP?.value,
      lastSave: this.lastSave?.value,
      
    } as AppConfig;
    
    return this.originalModel ? { ...this.originalModel, ...model } : { ...model };
  }

  getRawValue(): AppConfig | null {
    const model = {
      monitorConfig: this.monitorConfig.getRawValue(),
      analyticsInfoSeen: this.analyticsInfoSeen?.getRawValue(),
      signalRToken: this.signalRToken?.getRawValue(),
      selectedDirectory: this.selectedDirectory?.getRawValue(),
      mainClient: this.mainClient?.getRawValue(),
      seenChangelogs: this.seenChangelogs?.getRawValue(),
      uuid: this.uuid?.getRawValue(),
      configtoolConfig: this.configtoolConfig.getRawValue(),
      livefeedConfig: this.livefeedConfig.getRawValue(),
      clanWarsConfig: this.clanWarsConfig.getRawValue(),
      forcePVP: this.forcePVP?.getRawValue(),
      lastSave: this.lastSave?.getRawValue(),
      
    } as AppConfig;
    
    return this.originalModel ? { ...this.originalModel, ...model } : { ...model };
  }
}
