/* tslint:disable */
/* eslint-disable */
import { ClanWarsConfigForm, ConfigtoolConfigForm, LivefeedConfigForm, MonitorConfigForm } from '../forms';
import { AppConfig } from '../models';
import { AbstractControl, AbstractControlOptions, AsyncValidatorFn, ValidatorFn, Validators } from '@angular/forms';
import { DateFormControl, FormControl, FormGroup, ValidatorGetter } from '@stewie/framework';



export interface AppConfigFormControls {
  monitorConfig: MonitorConfigForm;
  analyticsInfoSeen: FormControl<boolean | null | undefined>;
  signalRToken: FormControl<string | null | undefined>;
  selectedDirectory: FormControl<string | null | undefined>;
  mainClient: FormControl<string | null | undefined>;
  seenChangelogs: FormControl<number[]>;
  uuid: FormControl<string | null | undefined>;
  configtoolConfig: ConfigtoolConfigForm;
  livefeedConfig: LivefeedConfigForm;
  clanWarsConfig: ClanWarsConfigForm;
  forcePVP: FormControl<boolean | null | undefined>;
  lastSave: DateFormControl;
}

export class AppConfigForm extends FormGroup<AppConfig> implements AppConfigFormControls {

  monitorConfig!: MonitorConfigForm;
  analyticsInfoSeen!: FormControl<boolean | null | undefined>;
  signalRToken!: FormControl<string | null | undefined>;
  selectedDirectory!: FormControl<string | null | undefined>;
  mainClient!: FormControl<string | null | undefined>;
  seenChangelogs!: FormControl<number[]>;
  uuid!: FormControl<string | null | undefined>;
  configtoolConfig!: ConfigtoolConfigForm;
  livefeedConfig!: LivefeedConfigForm;
  clanWarsConfig!: ClanWarsConfigForm;
  forcePVP!: FormControl<boolean | null | undefined>;
  lastSave!: DateFormControl;

	constructor(model: AppConfig | null | undefined, validatorOrOpts?: ValidatorFn | ValidatorFn[] | AbstractControlOptions | null,
              asyncValidator?: AsyncValidatorFn | AsyncValidatorFn[] | null, validatorGetter?: ValidatorGetter) {
    super(model ?? {} as AppConfig, {}, validatorOrOpts, asyncValidator, validatorGetter);
  }

  protected addControls(model: AppConfig) {
    this.monitorConfig = this.addControl('monitorConfig', new MonitorConfigForm(model?.monitorConfig, null, null, this.validatorGetter));
    this.analyticsInfoSeen = this.addControl('analyticsInfoSeen', new FormControl<boolean | null | undefined>(model.analyticsInfoSeen, null, null));
    this.signalRToken = this.addControl('signalRToken', new FormControl<string | null | undefined>(model.signalRToken, null, null));
    this.selectedDirectory = this.addControl('selectedDirectory', new FormControl<string | null | undefined>(model.selectedDirectory, null, null));
    this.mainClient = this.addControl('mainClient', new FormControl<string | null | undefined>(model.mainClient, null, null));
    this.seenChangelogs = this.addControl('seenChangelogs', new FormControl<number[]>(model.seenChangelogs, null, null));
    this.uuid = this.addControl('uuid', new FormControl<string | null | undefined>(model.uuid, null, null));
    this.configtoolConfig = this.addControl('configtoolConfig', new ConfigtoolConfigForm(model?.configtoolConfig, null, null, this.validatorGetter));
    this.livefeedConfig = this.addControl('livefeedConfig', new LivefeedConfigForm(model?.livefeedConfig, null, null, this.validatorGetter));
    this.clanWarsConfig = this.addControl('clanWarsConfig', new ClanWarsConfigForm(model?.clanWarsConfig, null, null, this.validatorGetter));
    this.forcePVP = this.addControl('forcePVP', new FormControl<boolean | null | undefined>(model.forcePVP, null, null));
    this.lastSave = this.addControl('lastSave', new DateFormControl(model.lastSave, null, null));

    if(this.validatorGetter?.getCustomValidators) {
      this.validatorGetter.getCustomValidators(this);
    }
    if(this.validatorGetter?.getCustomAsyncValidators){
      this.validatorGetter.getCustomAsyncValidators(this);
    }
  }

  override setControl<K extends keyof AppConfigFormControls, C extends AppConfigFormControls[K]>(controlName: K, control: C) {
    this[controlName] = control as any;
    this.controls[controlName] = control as any;
    control.setParent(this as any);
  }

  override reset(model?: AppConfig | null, options?: Parameters<AbstractControl['reset']>[1]) {
    model = model ?? {} as AppConfig
    this.monitorConfig?.reset(model?.monitorConfig, options);    
    this.analyticsInfoSeen?.reset(model.analyticsInfoSeen, options);    
    this.signalRToken?.reset(model.signalRToken, options);    
    this.selectedDirectory?.reset(model.selectedDirectory, options);    
    this.mainClient?.reset(model.mainClient, options);    
    this.seenChangelogs?.reset(model.seenChangelogs, options);    
    this.uuid?.reset(model.uuid, options);    
    this.configtoolConfig?.reset(model?.configtoolConfig, options);    
    this.livefeedConfig?.reset(model?.livefeedConfig, options);    
    this.clanWarsConfig?.reset(model?.clanWarsConfig, options);    
    this.forcePVP?.reset(model.forcePVP, options);    
    this.lastSave?.reset(model.lastSave, options);    
  }
  
  override setValue(model?: AppConfig | null, options?: Parameters<AbstractControl['setValue']>[1]) {
    model = model ?? {} as AppConfig
    this.monitorConfig?.setValue(model?.monitorConfig, options);
    this.analyticsInfoSeen?.setValue(model.analyticsInfoSeen, options);
    this.signalRToken?.setValue(model.signalRToken, options);
    this.selectedDirectory?.setValue(model.selectedDirectory, options);
    this.mainClient?.setValue(model.mainClient, options);
    this.seenChangelogs?.setValue(model.seenChangelogs, options);
    this.uuid?.setValue(model.uuid, options);
    this.configtoolConfig?.setValue(model?.configtoolConfig, options);
    this.livefeedConfig?.setValue(model?.livefeedConfig, options);
    this.clanWarsConfig?.setValue(model?.clanWarsConfig, options);
    this.forcePVP?.setValue(model.forcePVP, options);
    this.lastSave?.setValue(model.lastSave, options);
  }

  // @ts-ignore
  set value(value: AppConfig | null){
    // @ts-ignore
    super['value'] = value;
  }

  // @ts-ignore
  get value(): AppConfig {
    const model = {
      monitorConfig: this.monitorConfig.value,
      analyticsInfoSeen: this.analyticsInfoSeen.value,
      signalRToken: this.signalRToken.value,
      selectedDirectory: this.selectedDirectory.value,
      mainClient: this.mainClient.value,
      seenChangelogs: this.seenChangelogs.value,
      uuid: this.uuid.value,
      configtoolConfig: this.configtoolConfig.value,
      livefeedConfig: this.livefeedConfig.value,
      clanWarsConfig: this.clanWarsConfig.value,
      forcePVP: this.forcePVP.value,
      lastSave: this.lastSave.value,
    } as Partial<AppConfig>;
    
    return { ...this.originalModel, ...model };
  }

  override getRawValue(): AppConfig {
    const model = {
      monitorConfig: this.monitorConfig.getRawValue(),
      analyticsInfoSeen: this.analyticsInfoSeen.getRawValue(),
      signalRToken: this.signalRToken.getRawValue(),
      selectedDirectory: this.selectedDirectory.getRawValue(),
      mainClient: this.mainClient.getRawValue(),
      seenChangelogs: this.seenChangelogs.getRawValue(),
      uuid: this.uuid.getRawValue(),
      configtoolConfig: this.configtoolConfig.getRawValue(),
      livefeedConfig: this.livefeedConfig.getRawValue(),
      clanWarsConfig: this.clanWarsConfig.getRawValue(),
      forcePVP: this.forcePVP.getRawValue(),
      lastSave: this.lastSave.getRawValue(),
    } as Partial<AppConfig>;
    
    return { ...this.originalModel, ...model };
  }
}