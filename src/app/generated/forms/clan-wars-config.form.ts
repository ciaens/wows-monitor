/* tslint:disable */
/* eslint-disable */
import { ClanLeague, Region } from '../enums';
import { ClanWarsConfig } from '../models';
import { AbstractControl, AbstractControlOptions, AsyncValidatorFn, ValidatorFn, Validators } from '@angular/forms';
import { FormControl, FormGroup, ValidatorGetter } from '@stewie/framework';



export interface ClanWarsConfigFormControls {
  favClanIds: FormControl<number[]>;
  onlyShowFavs: FormControl<boolean | null | undefined>;
  leagues: FormControl<ClanLeague[]>;
  divisions: FormControl<number[]>;
  regions: FormControl<Region[]>;
  season: FormControl<number | null | undefined>;
}

export class ClanWarsConfigForm extends FormGroup<ClanWarsConfig> implements ClanWarsConfigFormControls {

  favClanIds!: FormControl<number[]>;
  onlyShowFavs!: FormControl<boolean | null | undefined>;
  leagues!: FormControl<ClanLeague[]>;
  divisions!: FormControl<number[]>;
  regions!: FormControl<Region[]>;
  season!: FormControl<number | null | undefined>;

	constructor(model: ClanWarsConfig | null | undefined, validatorOrOpts?: ValidatorFn | ValidatorFn[] | AbstractControlOptions | null,
              asyncValidator?: AsyncValidatorFn | AsyncValidatorFn[] | null, validatorGetter?: ValidatorGetter) {
    super(model ?? {} as ClanWarsConfig, {}, validatorOrOpts, asyncValidator, validatorGetter);
  }

  protected addControls(model: ClanWarsConfig) {
    this.favClanIds = this.addControl('favClanIds', new FormControl<number[]>(model.favClanIds, null, null));
    this.onlyShowFavs = this.addControl('onlyShowFavs', new FormControl<boolean | null | undefined>(model.onlyShowFavs, null, null));
    this.leagues = this.addControl('leagues', new FormControl<ClanLeague[]>(model.leagues, null, null));
    this.divisions = this.addControl('divisions', new FormControl<number[]>(model.divisions, null, null));
    this.regions = this.addControl('regions', new FormControl<Region[]>(model.regions, null, null));
    this.season = this.addControl('season', new FormControl<number | null | undefined>(model.season, null, null));

    if(this.validatorGetter?.getCustomValidators) {
      this.validatorGetter.getCustomValidators(this);
    }
    if(this.validatorGetter?.getCustomAsyncValidators){
      this.validatorGetter.getCustomAsyncValidators(this);
    }
  }

  override setControl<K extends keyof ClanWarsConfigFormControls, C extends ClanWarsConfigFormControls[K]>(controlName: K, control: C) {
    this[controlName] = control as any;
    this.controls[controlName] = control as any;
    control.setParent(this as any);
  }

  override reset(model?: ClanWarsConfig | null, options?: Parameters<AbstractControl['reset']>[1]) {
    model = model ?? {} as ClanWarsConfig
    this.favClanIds?.reset(model.favClanIds, options);    
    this.onlyShowFavs?.reset(model.onlyShowFavs, options);    
    this.leagues?.reset(model.leagues, options);    
    this.divisions?.reset(model.divisions, options);    
    this.regions?.reset(model.regions, options);    
    this.season?.reset(model.season, options);    
  }
  
  override setValue(model?: ClanWarsConfig | null, options?: Parameters<AbstractControl['setValue']>[1]) {
    model = model ?? {} as ClanWarsConfig
    this.favClanIds?.setValue(model.favClanIds, options);
    this.onlyShowFavs?.setValue(model.onlyShowFavs, options);
    this.leagues?.setValue(model.leagues, options);
    this.divisions?.setValue(model.divisions, options);
    this.regions?.setValue(model.regions, options);
    this.season?.setValue(model.season, options);
  }

  // @ts-ignore
  set value(value: ClanWarsConfig | null){
    // @ts-ignore
    super['value'] = value;
  }

  // @ts-ignore
  get value(): ClanWarsConfig {
    const model = {
      favClanIds: this.favClanIds.value,
      onlyShowFavs: this.onlyShowFavs.value,
      leagues: this.leagues.value,
      divisions: this.divisions.value,
      regions: this.regions.value,
      season: this.season.value,
    } as Partial<ClanWarsConfig>;
    
    return { ...this.originalModel, ...model };
  }

  override getRawValue(): ClanWarsConfig {
    const model = {
      favClanIds: this.favClanIds.getRawValue(),
      onlyShowFavs: this.onlyShowFavs.getRawValue(),
      leagues: this.leagues.getRawValue(),
      divisions: this.divisions.getRawValue(),
      regions: this.regions.getRawValue(),
      season: this.season.getRawValue(),
    } as Partial<ClanWarsConfig>;
    
    return { ...this.originalModel, ...model };
  }
}