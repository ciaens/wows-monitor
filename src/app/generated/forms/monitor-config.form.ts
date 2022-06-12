import { FontSize, LayoutMode, MonitorConfig, PlayerBackgrounds, PlayerBackgroundsMode, StatType, TeamWinrate } from '../models';
import { AbstractControl, AbstractControlOptions, AsyncValidatorFn, ValidatorFn } from '@angular/forms';
import { FormControl, FormGroup, ValidatorGetter } from '@stewie/framework';



export class MonitorConfigForm extends FormGroup<MonitorConfig> {

  constructor(model: MonitorConfig | null | undefined, validatorOrOpts?: ValidatorFn | ValidatorFn[] | AbstractControlOptions | null,
              asyncValidator?: AsyncValidatorFn | AsyncValidatorFn[] | null, validatorGetter?: ValidatorGetter) {
    super(model ?? {} as MonitorConfig, {}, validatorOrOpts, asyncValidator, validatorGetter);
  }
  
  protected addControls(model: MonitorConfig) {
    this.addControl('autoUpdate', new FormControl<boolean | null | undefined>(model?.autoUpdate, null, null));
    this.addControl('anonymIp', new FormControl<boolean | null | undefined>(model?.anonymIp, null, null));
    this.addControl('enableAnalytics', new FormControl<boolean | null | undefined>(model?.enableAnalytics, null, null));
    this.addControl('allowBeta', new FormControl<boolean | null | undefined>(model?.allowBeta, null, null));
    this.addControl('layoutMode', new FormControl<LayoutMode | null | undefined>(model?.layoutMode, null, null));
    this.addControl('layoutModeQuickSwitch', new FormControl<boolean | null | undefined>(model?.layoutModeQuickSwitch, null, null));
    this.addControl('playerBackgrounds', new FormControl<PlayerBackgrounds | null | undefined>(model?.playerBackgrounds, null, null));
    this.addControl('playerBackgroundsQuickSwitch', new FormControl<boolean | null | undefined>(model?.playerBackgroundsQuickSwitch, null, null));
    this.addControl('playerBackgroundsMode', new FormControl<PlayerBackgroundsMode | null | undefined>(model?.playerBackgroundsMode, null, null));
    this.addControl('playerBackgroundsModeQuickSwitch', new FormControl<boolean | null | undefined>(model?.playerBackgroundsModeQuickSwitch, null, null));
    this.addControl('highContrastMode', new FormControl<boolean | null | undefined>(model?.highContrastMode, null, null));
    this.addControl('fontSize', new FormControl<FontSize | null | undefined>(model?.fontSize, null, null));
    this.addControl('coloredValues', new FormControl<boolean | null | undefined>(model?.coloredValues, null, null));
    this.addControl('teamWinrate', new FormControl<TeamWinrate | null | undefined>(model?.teamWinrate, null, null));
    this.addControl('teamWinrateQuickSwitch', new FormControl<boolean | null | undefined>(model?.teamWinrateQuickSwitch, null, null));
    this.addControl('overwriteReplaysDirectory', new FormControl<string | null | undefined>(model?.overwriteReplaysDirectory, null, null));
    this.addControl('closeToTray', new FormControl<boolean | null | undefined>(model?.closeToTray, null, null));
    this.addControl('anonymScreenshot', new FormControl<boolean | null | undefined>(model?.anonymScreenshot, null, null));
    this.addControl('screenshotPath', new FormControl<string | null | undefined>(model?.screenshotPath, null, null));
    this.addControl('soloStats', new FormControl<StatType[] | null | undefined>(model?.soloStats ?? [], null, null));
    this.addControl('showWowsKarma', new FormControl<boolean | null | undefined>(model?.showWowsKarma, null, null));

    if(this.validatorGetter?.getCustomValidators){
      this.validatorGetter.getCustomValidators(this);
    }
    if(this.validatorGetter?.getCustomAsyncValidators){
      this.validatorGetter.getCustomAsyncValidators(this);
    }
  }

  reset(model?: MonitorConfig | null, options?: Parameters<AbstractControl['reset']>[1]) {
      this.autoUpdate?.reset(model?.autoUpdate, options);    
      this.anonymIp?.reset(model?.anonymIp, options);    
      this.enableAnalytics?.reset(model?.enableAnalytics, options);    
      this.allowBeta?.reset(model?.allowBeta, options);    
      this.layoutMode?.reset(model?.layoutMode, options);    
      this.layoutModeQuickSwitch?.reset(model?.layoutModeQuickSwitch, options);    
      this.playerBackgrounds?.reset(model?.playerBackgrounds, options);    
      this.playerBackgroundsQuickSwitch?.reset(model?.playerBackgroundsQuickSwitch, options);    
      this.playerBackgroundsMode?.reset(model?.playerBackgroundsMode, options);    
      this.playerBackgroundsModeQuickSwitch?.reset(model?.playerBackgroundsModeQuickSwitch, options);    
      this.highContrastMode?.reset(model?.highContrastMode, options);    
      this.fontSize?.reset(model?.fontSize, options);    
      this.coloredValues?.reset(model?.coloredValues, options);    
      this.teamWinrate?.reset(model?.teamWinrate, options);    
      this.teamWinrateQuickSwitch?.reset(model?.teamWinrateQuickSwitch, options);    
      this.overwriteReplaysDirectory?.reset(model?.overwriteReplaysDirectory, options);    
      this.closeToTray?.reset(model?.closeToTray, options);    
      this.anonymScreenshot?.reset(model?.anonymScreenshot, options);    
      this.screenshotPath?.reset(model?.screenshotPath, options);    
      this.soloStats?.reset(model?.soloStats ?? [], options);    
      this.showWowsKarma?.reset(model?.showWowsKarma, options);    
    
  }
  
  setValue(model?: MonitorConfig | null, options?: Parameters<AbstractControl['setValue']>[1]) {
    this.autoUpdate?.setValue(model?.autoUpdate, options);
    this.anonymIp?.setValue(model?.anonymIp, options);
    this.enableAnalytics?.setValue(model?.enableAnalytics, options);
    this.allowBeta?.setValue(model?.allowBeta, options);
    this.layoutMode?.setValue(model?.layoutMode, options);
    this.layoutModeQuickSwitch?.setValue(model?.layoutModeQuickSwitch, options);
    this.playerBackgrounds?.setValue(model?.playerBackgrounds, options);
    this.playerBackgroundsQuickSwitch?.setValue(model?.playerBackgroundsQuickSwitch, options);
    this.playerBackgroundsMode?.setValue(model?.playerBackgroundsMode, options);
    this.playerBackgroundsModeQuickSwitch?.setValue(model?.playerBackgroundsModeQuickSwitch, options);
    this.highContrastMode?.setValue(model?.highContrastMode, options);
    this.fontSize?.setValue(model?.fontSize, options);
    this.coloredValues?.setValue(model?.coloredValues, options);
    this.teamWinrate?.setValue(model?.teamWinrate, options);
    this.teamWinrateQuickSwitch?.setValue(model?.teamWinrateQuickSwitch, options);
    this.overwriteReplaysDirectory?.setValue(model?.overwriteReplaysDirectory, options);
    this.closeToTray?.setValue(model?.closeToTray, options);
    this.anonymScreenshot?.setValue(model?.anonymScreenshot, options);
    this.screenshotPath?.setValue(model?.screenshotPath, options);
    this.soloStats?.setValue(model?.soloStats ?? [], options);
    this.showWowsKarma?.setValue(model?.showWowsKarma, options);
    
  }


  get autoUpdate() {
    return this.controls.autoUpdate as FormControl<boolean | null | undefined>;
  }
  get anonymIp() {
    return this.controls.anonymIp as FormControl<boolean | null | undefined>;
  }
  get enableAnalytics() {
    return this.controls.enableAnalytics as FormControl<boolean | null | undefined>;
  }
  get allowBeta() {
    return this.controls.allowBeta as FormControl<boolean | null | undefined>;
  }
  get layoutMode() {
    return this.controls.layoutMode as FormControl<LayoutMode | null | undefined>;
  }
  get layoutModeQuickSwitch() {
    return this.controls.layoutModeQuickSwitch as FormControl<boolean | null | undefined>;
  }
  get playerBackgrounds() {
    return this.controls.playerBackgrounds as FormControl<PlayerBackgrounds | null | undefined>;
  }
  get playerBackgroundsQuickSwitch() {
    return this.controls.playerBackgroundsQuickSwitch as FormControl<boolean | null | undefined>;
  }
  get playerBackgroundsMode() {
    return this.controls.playerBackgroundsMode as FormControl<PlayerBackgroundsMode | null | undefined>;
  }
  get playerBackgroundsModeQuickSwitch() {
    return this.controls.playerBackgroundsModeQuickSwitch as FormControl<boolean | null | undefined>;
  }
  get highContrastMode() {
    return this.controls.highContrastMode as FormControl<boolean | null | undefined>;
  }
  get fontSize() {
    return this.controls.fontSize as FormControl<FontSize | null | undefined>;
  }
  get coloredValues() {
    return this.controls.coloredValues as FormControl<boolean | null | undefined>;
  }
  get teamWinrate() {
    return this.controls.teamWinrate as FormControl<TeamWinrate | null | undefined>;
  }
  get teamWinrateQuickSwitch() {
    return this.controls.teamWinrateQuickSwitch as FormControl<boolean | null | undefined>;
  }
  get overwriteReplaysDirectory() {
    return this.controls.overwriteReplaysDirectory as FormControl<string | null | undefined>;
  }
  get closeToTray() {
    return this.controls.closeToTray as FormControl<boolean | null | undefined>;
  }
  get anonymScreenshot() {
    return this.controls.anonymScreenshot as FormControl<boolean | null | undefined>;
  }
  get screenshotPath() {
    return this.controls.screenshotPath as FormControl<string | null | undefined>;
  }
  get soloStats() {
    return this.controls.soloStats as FormControl<StatType[] | null | undefined>;
  }
  get showWowsKarma() {
    return this.controls.showWowsKarma as FormControl<boolean | null | undefined>;
  }

  // @ts-ignore
  set value(value: MonitorConfig | null){
    // @ts-ignore
    super['value'] = value;
  }

  // @ts-ignore
  get value(): MonitorConfig | null {
    const model = {
      autoUpdate: this.autoUpdate?.value,
      anonymIp: this.anonymIp?.value,
      enableAnalytics: this.enableAnalytics?.value,
      allowBeta: this.allowBeta?.value,
      layoutMode: this.layoutMode?.value,
      layoutModeQuickSwitch: this.layoutModeQuickSwitch?.value,
      playerBackgrounds: this.playerBackgrounds?.value,
      playerBackgroundsQuickSwitch: this.playerBackgroundsQuickSwitch?.value,
      playerBackgroundsMode: this.playerBackgroundsMode?.value,
      playerBackgroundsModeQuickSwitch: this.playerBackgroundsModeQuickSwitch?.value,
      highContrastMode: this.highContrastMode?.value,
      fontSize: this.fontSize?.value,
      coloredValues: this.coloredValues?.value,
      teamWinrate: this.teamWinrate?.value,
      teamWinrateQuickSwitch: this.teamWinrateQuickSwitch?.value,
      overwriteReplaysDirectory: this.overwriteReplaysDirectory?.value,
      closeToTray: this.closeToTray?.value,
      anonymScreenshot: this.anonymScreenshot?.value,
      screenshotPath: this.screenshotPath?.value,
      soloStats: this.soloStats?.value,
      showWowsKarma: this.showWowsKarma?.value,
      
    } as MonitorConfig;
    
    return this.originalModel ? { ...this.originalModel, ...model } : { ...model };
  }

  getRawValue(): MonitorConfig | null {
    const model = {
      autoUpdate: this.autoUpdate?.getRawValue(),
      anonymIp: this.anonymIp?.getRawValue(),
      enableAnalytics: this.enableAnalytics?.getRawValue(),
      allowBeta: this.allowBeta?.getRawValue(),
      layoutMode: this.layoutMode?.getRawValue(),
      layoutModeQuickSwitch: this.layoutModeQuickSwitch?.getRawValue(),
      playerBackgrounds: this.playerBackgrounds?.getRawValue(),
      playerBackgroundsQuickSwitch: this.playerBackgroundsQuickSwitch?.getRawValue(),
      playerBackgroundsMode: this.playerBackgroundsMode?.getRawValue(),
      playerBackgroundsModeQuickSwitch: this.playerBackgroundsModeQuickSwitch?.getRawValue(),
      highContrastMode: this.highContrastMode?.getRawValue(),
      fontSize: this.fontSize?.getRawValue(),
      coloredValues: this.coloredValues?.getRawValue(),
      teamWinrate: this.teamWinrate?.getRawValue(),
      teamWinrateQuickSwitch: this.teamWinrateQuickSwitch?.getRawValue(),
      overwriteReplaysDirectory: this.overwriteReplaysDirectory?.getRawValue(),
      closeToTray: this.closeToTray?.getRawValue(),
      anonymScreenshot: this.anonymScreenshot?.getRawValue(),
      screenshotPath: this.screenshotPath?.getRawValue(),
      soloStats: this.soloStats?.getRawValue(),
      showWowsKarma: this.showWowsKarma?.getRawValue(),
      
    } as MonitorConfig;
    
    return this.originalModel ? { ...this.originalModel, ...model } : { ...model };
  }
}
