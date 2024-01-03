/* tslint:disable */
/* eslint-disable */
import { FontSize, LayoutMode, PlayerBackgrounds, PlayerBackgroundsMode, StatType, TeamWinrate } from '../enums';
import { MonitorConfig } from '../models';
import { AbstractControl, AbstractControlOptions, AsyncValidatorFn, ValidatorFn, Validators } from '@angular/forms';
import { FormControl, FormGroup, ValidatorGetter } from '@stewie/framework';



export interface MonitorConfigFormControls {
  autoUpdate: FormControl<boolean | null | undefined>;
  anonymIp: FormControl<boolean | null | undefined>;
  enableAnalytics: FormControl<boolean | null | undefined>;
  allowBeta: FormControl<boolean | null | undefined>;
  layoutMode: FormControl<LayoutMode | null | undefined>;
  layoutModeQuickSwitch: FormControl<boolean | null | undefined>;
  playerBackgrounds: FormControl<PlayerBackgrounds | null | undefined>;
  playerBackgroundsQuickSwitch: FormControl<boolean | null | undefined>;
  playerBackgroundsMode: FormControl<PlayerBackgroundsMode | null | undefined>;
  playerBackgroundsModeQuickSwitch: FormControl<boolean | null | undefined>;
  highContrastMode: FormControl<boolean | null | undefined>;
  fontSize: FormControl<FontSize | null | undefined>;
  coloredValues: FormControl<boolean | null | undefined>;
  teamWinrate: FormControl<TeamWinrate | null | undefined>;
  teamWinrateQuickSwitch: FormControl<boolean | null | undefined>;
  overwriteReplaysDirectory: FormControl<string | null | undefined>;
  closeToTray: FormControl<boolean | null | undefined>;
  anonymScreenshot: FormControl<boolean | null | undefined>;
  screenshotPath: FormControl<string | null | undefined>;
  soloStats: FormControl<StatType[]>;
  showWowsKarma: FormControl<boolean | null | undefined>;
}

export class MonitorConfigForm extends FormGroup<MonitorConfig> implements MonitorConfigFormControls {

  autoUpdate!: FormControl<boolean | null | undefined>;
  anonymIp!: FormControl<boolean | null | undefined>;
  enableAnalytics!: FormControl<boolean | null | undefined>;
  allowBeta!: FormControl<boolean | null | undefined>;
  layoutMode!: FormControl<LayoutMode | null | undefined>;
  layoutModeQuickSwitch!: FormControl<boolean | null | undefined>;
  playerBackgrounds!: FormControl<PlayerBackgrounds | null | undefined>;
  playerBackgroundsQuickSwitch!: FormControl<boolean | null | undefined>;
  playerBackgroundsMode!: FormControl<PlayerBackgroundsMode | null | undefined>;
  playerBackgroundsModeQuickSwitch!: FormControl<boolean | null | undefined>;
  highContrastMode!: FormControl<boolean | null | undefined>;
  fontSize!: FormControl<FontSize | null | undefined>;
  coloredValues!: FormControl<boolean | null | undefined>;
  teamWinrate!: FormControl<TeamWinrate | null | undefined>;
  teamWinrateQuickSwitch!: FormControl<boolean | null | undefined>;
  overwriteReplaysDirectory!: FormControl<string | null | undefined>;
  closeToTray!: FormControl<boolean | null | undefined>;
  anonymScreenshot!: FormControl<boolean | null | undefined>;
  screenshotPath!: FormControl<string | null | undefined>;
  soloStats!: FormControl<StatType[]>;
  showWowsKarma!: FormControl<boolean | null | undefined>;

	constructor(model: MonitorConfig | null | undefined, validatorOrOpts?: ValidatorFn | ValidatorFn[] | AbstractControlOptions | null,
              asyncValidator?: AsyncValidatorFn | AsyncValidatorFn[] | null, validatorGetter?: ValidatorGetter) {
    super(model ?? {} as MonitorConfig, {}, validatorOrOpts, asyncValidator, validatorGetter);
  }

  protected addControls(model: MonitorConfig) {
    this.autoUpdate = this.addControl('autoUpdate', new FormControl<boolean | null | undefined>(model.autoUpdate, null, null));
    this.anonymIp = this.addControl('anonymIp', new FormControl<boolean | null | undefined>(model.anonymIp, null, null));
    this.enableAnalytics = this.addControl('enableAnalytics', new FormControl<boolean | null | undefined>(model.enableAnalytics, null, null));
    this.allowBeta = this.addControl('allowBeta', new FormControl<boolean | null | undefined>(model.allowBeta, null, null));
    this.layoutMode = this.addControl('layoutMode', new FormControl<LayoutMode | null | undefined>(model.layoutMode, null, null));
    this.layoutModeQuickSwitch = this.addControl('layoutModeQuickSwitch', new FormControl<boolean | null | undefined>(model.layoutModeQuickSwitch, null, null));
    this.playerBackgrounds = this.addControl('playerBackgrounds', new FormControl<PlayerBackgrounds | null | undefined>(model.playerBackgrounds, null, null));
    this.playerBackgroundsQuickSwitch = this.addControl('playerBackgroundsQuickSwitch', new FormControl<boolean | null | undefined>(model.playerBackgroundsQuickSwitch, null, null));
    this.playerBackgroundsMode = this.addControl('playerBackgroundsMode', new FormControl<PlayerBackgroundsMode | null | undefined>(model.playerBackgroundsMode, null, null));
    this.playerBackgroundsModeQuickSwitch = this.addControl('playerBackgroundsModeQuickSwitch', new FormControl<boolean | null | undefined>(model.playerBackgroundsModeQuickSwitch, null, null));
    this.highContrastMode = this.addControl('highContrastMode', new FormControl<boolean | null | undefined>(model.highContrastMode, null, null));
    this.fontSize = this.addControl('fontSize', new FormControl<FontSize | null | undefined>(model.fontSize, null, null));
    this.coloredValues = this.addControl('coloredValues', new FormControl<boolean | null | undefined>(model.coloredValues, null, null));
    this.teamWinrate = this.addControl('teamWinrate', new FormControl<TeamWinrate | null | undefined>(model.teamWinrate, null, null));
    this.teamWinrateQuickSwitch = this.addControl('teamWinrateQuickSwitch', new FormControl<boolean | null | undefined>(model.teamWinrateQuickSwitch, null, null));
    this.overwriteReplaysDirectory = this.addControl('overwriteReplaysDirectory', new FormControl<string | null | undefined>(model.overwriteReplaysDirectory, null, null));
    this.closeToTray = this.addControl('closeToTray', new FormControl<boolean | null | undefined>(model.closeToTray, null, null));
    this.anonymScreenshot = this.addControl('anonymScreenshot', new FormControl<boolean | null | undefined>(model.anonymScreenshot, null, null));
    this.screenshotPath = this.addControl('screenshotPath', new FormControl<string | null | undefined>(model.screenshotPath, null, null));
    this.soloStats = this.addControl('soloStats', new FormControl<StatType[]>(model.soloStats, null, null));
    this.showWowsKarma = this.addControl('showWowsKarma', new FormControl<boolean | null | undefined>(model.showWowsKarma, null, null));

    if(this.validatorGetter?.getCustomValidators) {
      this.validatorGetter.getCustomValidators(this);
    }
    if(this.validatorGetter?.getCustomAsyncValidators){
      this.validatorGetter.getCustomAsyncValidators(this);
    }
  }

  override setControl<K extends keyof MonitorConfigFormControls, C extends MonitorConfigFormControls[K]>(controlName: K, control: C) {
    this[controlName] = control as any;
    this.controls[controlName] = control as any;
    control.setParent(this as any);
  }

  override reset(model?: MonitorConfig | null, options?: Parameters<AbstractControl['reset']>[1]) {
    model = model ?? {} as MonitorConfig
    this.autoUpdate?.reset(model.autoUpdate, options);    
    this.anonymIp?.reset(model.anonymIp, options);    
    this.enableAnalytics?.reset(model.enableAnalytics, options);    
    this.allowBeta?.reset(model.allowBeta, options);    
    this.layoutMode?.reset(model.layoutMode, options);    
    this.layoutModeQuickSwitch?.reset(model.layoutModeQuickSwitch, options);    
    this.playerBackgrounds?.reset(model.playerBackgrounds, options);    
    this.playerBackgroundsQuickSwitch?.reset(model.playerBackgroundsQuickSwitch, options);    
    this.playerBackgroundsMode?.reset(model.playerBackgroundsMode, options);    
    this.playerBackgroundsModeQuickSwitch?.reset(model.playerBackgroundsModeQuickSwitch, options);    
    this.highContrastMode?.reset(model.highContrastMode, options);    
    this.fontSize?.reset(model.fontSize, options);    
    this.coloredValues?.reset(model.coloredValues, options);    
    this.teamWinrate?.reset(model.teamWinrate, options);    
    this.teamWinrateQuickSwitch?.reset(model.teamWinrateQuickSwitch, options);    
    this.overwriteReplaysDirectory?.reset(model.overwriteReplaysDirectory, options);    
    this.closeToTray?.reset(model.closeToTray, options);    
    this.anonymScreenshot?.reset(model.anonymScreenshot, options);    
    this.screenshotPath?.reset(model.screenshotPath, options);    
    this.soloStats?.reset(model.soloStats, options);    
    this.showWowsKarma?.reset(model.showWowsKarma, options);    
  }
  
  override setValue(model?: MonitorConfig | null, options?: Parameters<AbstractControl['setValue']>[1]) {
    model = model ?? {} as MonitorConfig
    this.autoUpdate?.setValue(model.autoUpdate, options);
    this.anonymIp?.setValue(model.anonymIp, options);
    this.enableAnalytics?.setValue(model.enableAnalytics, options);
    this.allowBeta?.setValue(model.allowBeta, options);
    this.layoutMode?.setValue(model.layoutMode, options);
    this.layoutModeQuickSwitch?.setValue(model.layoutModeQuickSwitch, options);
    this.playerBackgrounds?.setValue(model.playerBackgrounds, options);
    this.playerBackgroundsQuickSwitch?.setValue(model.playerBackgroundsQuickSwitch, options);
    this.playerBackgroundsMode?.setValue(model.playerBackgroundsMode, options);
    this.playerBackgroundsModeQuickSwitch?.setValue(model.playerBackgroundsModeQuickSwitch, options);
    this.highContrastMode?.setValue(model.highContrastMode, options);
    this.fontSize?.setValue(model.fontSize, options);
    this.coloredValues?.setValue(model.coloredValues, options);
    this.teamWinrate?.setValue(model.teamWinrate, options);
    this.teamWinrateQuickSwitch?.setValue(model.teamWinrateQuickSwitch, options);
    this.overwriteReplaysDirectory?.setValue(model.overwriteReplaysDirectory, options);
    this.closeToTray?.setValue(model.closeToTray, options);
    this.anonymScreenshot?.setValue(model.anonymScreenshot, options);
    this.screenshotPath?.setValue(model.screenshotPath, options);
    this.soloStats?.setValue(model.soloStats, options);
    this.showWowsKarma?.setValue(model.showWowsKarma, options);
  }

  // @ts-ignore
  set value(value: MonitorConfig | null){
    // @ts-ignore
    super['value'] = value;
  }

  // @ts-ignore
  get value(): MonitorConfig {
    const model = {
      autoUpdate: this.autoUpdate.value,
      anonymIp: this.anonymIp.value,
      enableAnalytics: this.enableAnalytics.value,
      allowBeta: this.allowBeta.value,
      layoutMode: this.layoutMode.value,
      layoutModeQuickSwitch: this.layoutModeQuickSwitch.value,
      playerBackgrounds: this.playerBackgrounds.value,
      playerBackgroundsQuickSwitch: this.playerBackgroundsQuickSwitch.value,
      playerBackgroundsMode: this.playerBackgroundsMode.value,
      playerBackgroundsModeQuickSwitch: this.playerBackgroundsModeQuickSwitch.value,
      highContrastMode: this.highContrastMode.value,
      fontSize: this.fontSize.value,
      coloredValues: this.coloredValues.value,
      teamWinrate: this.teamWinrate.value,
      teamWinrateQuickSwitch: this.teamWinrateQuickSwitch.value,
      overwriteReplaysDirectory: this.overwriteReplaysDirectory.value,
      closeToTray: this.closeToTray.value,
      anonymScreenshot: this.anonymScreenshot.value,
      screenshotPath: this.screenshotPath.value,
      soloStats: this.soloStats.value,
      showWowsKarma: this.showWowsKarma.value,
    } as Partial<MonitorConfig>;
    
    return { ...this.originalModel, ...model };
  }

  override getRawValue(): MonitorConfig {
    const model = {
      autoUpdate: this.autoUpdate.getRawValue(),
      anonymIp: this.anonymIp.getRawValue(),
      enableAnalytics: this.enableAnalytics.getRawValue(),
      allowBeta: this.allowBeta.getRawValue(),
      layoutMode: this.layoutMode.getRawValue(),
      layoutModeQuickSwitch: this.layoutModeQuickSwitch.getRawValue(),
      playerBackgrounds: this.playerBackgrounds.getRawValue(),
      playerBackgroundsQuickSwitch: this.playerBackgroundsQuickSwitch.getRawValue(),
      playerBackgroundsMode: this.playerBackgroundsMode.getRawValue(),
      playerBackgroundsModeQuickSwitch: this.playerBackgroundsModeQuickSwitch.getRawValue(),
      highContrastMode: this.highContrastMode.getRawValue(),
      fontSize: this.fontSize.getRawValue(),
      coloredValues: this.coloredValues.getRawValue(),
      teamWinrate: this.teamWinrate.getRawValue(),
      teamWinrateQuickSwitch: this.teamWinrateQuickSwitch.getRawValue(),
      overwriteReplaysDirectory: this.overwriteReplaysDirectory.getRawValue(),
      closeToTray: this.closeToTray.getRawValue(),
      anonymScreenshot: this.anonymScreenshot.getRawValue(),
      screenshotPath: this.screenshotPath.getRawValue(),
      soloStats: this.soloStats.getRawValue(),
      showWowsKarma: this.showWowsKarma.getRawValue(),
    } as Partial<MonitorConfig>;
    
    return { ...this.originalModel, ...model };
  }
}