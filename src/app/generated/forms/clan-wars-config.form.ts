import { ClanLeague, ClanWarsConfig, Region } from '../models';
import { AbstractControl, AbstractControlOptions, AsyncValidatorFn, ValidatorFn } from '@angular/forms';
import { FormControl, FormGroup, ValidatorGetter } from '@stewie/framework';



export class ClanWarsConfigForm extends FormGroup<ClanWarsConfig> {

  constructor(model: ClanWarsConfig | null | undefined, validatorOrOpts?: ValidatorFn | ValidatorFn[] | AbstractControlOptions | null,
              asyncValidator?: AsyncValidatorFn | AsyncValidatorFn[] | null, validatorGetter?: ValidatorGetter) {
    super(model ?? {} as ClanWarsConfig, {}, validatorOrOpts, asyncValidator, validatorGetter);
  }
  
  protected addControls(model: ClanWarsConfig) {
    this.addControl('favClanIds', new FormControl<number[] | null | undefined>(model?.favClanIds ?? [], null, null));
    this.addControl('onlyShowFavs', new FormControl<boolean | null | undefined>(model?.onlyShowFavs, null, null));
    this.addControl('leagues', new FormControl<ClanLeague[] | null | undefined>(model?.leagues ?? [], null, null));
    this.addControl('divisions', new FormControl<number[] | null | undefined>(model?.divisions ?? [], null, null));
    this.addControl('regions', new FormControl<Region[] | null | undefined>(model?.regions ?? [], null, null));
    this.addControl('season', new FormControl<number | null | undefined>(model?.season, null, null));

    if(this.validatorGetter?.getCustomValidators){
      this.validatorGetter.getCustomValidators(this);
    }
    if(this.validatorGetter?.getCustomAsyncValidators){
      this.validatorGetter.getCustomAsyncValidators(this);
    }
  }

  reset(model?: ClanWarsConfig | null, options?: Parameters<AbstractControl['reset']>[1]) {
      this.favClanIds?.reset(model?.favClanIds ?? [], options);    
      this.onlyShowFavs?.reset(model?.onlyShowFavs, options);    
      this.leagues?.reset(model?.leagues ?? [], options);    
      this.divisions?.reset(model?.divisions ?? [], options);    
      this.regions?.reset(model?.regions ?? [], options);    
      this.season?.reset(model?.season, options);    
    
  }
  
  setValue(model?: ClanWarsConfig | null, options?: Parameters<AbstractControl['setValue']>[1]) {
    this.favClanIds?.setValue(model?.favClanIds ?? [], options);
    this.onlyShowFavs?.setValue(model?.onlyShowFavs, options);
    this.leagues?.setValue(model?.leagues ?? [], options);
    this.divisions?.setValue(model?.divisions ?? [], options);
    this.regions?.setValue(model?.regions ?? [], options);
    this.season?.setValue(model?.season, options);
    
  }


  get favClanIds() {
    return this.controls.favClanIds as FormControl<number[] | null | undefined>;
  }
  get onlyShowFavs() {
    return this.controls.onlyShowFavs as FormControl<boolean | null | undefined>;
  }
  get leagues() {
    return this.controls.leagues as FormControl<ClanLeague[] | null | undefined>;
  }
  get divisions() {
    return this.controls.divisions as FormControl<number[] | null | undefined>;
  }
  get regions() {
    return this.controls.regions as FormControl<Region[] | null | undefined>;
  }
  get season() {
    return this.controls.season as FormControl<number | null | undefined>;
  }

  // @ts-ignore
  set value(value: ClanWarsConfig | null){
    // @ts-ignore
    super['value'] = value;
  }

  // @ts-ignore
  get value(): ClanWarsConfig | null {
    const model = {
      favClanIds: this.favClanIds?.value,
      onlyShowFavs: this.onlyShowFavs?.value,
      leagues: this.leagues?.value,
      divisions: this.divisions?.value,
      regions: this.regions?.value,
      season: this.season?.value,
      
    } as ClanWarsConfig;
    
    return this.originalModel ? { ...this.originalModel, ...model } : { ...model };
  }

  getRawValue(): ClanWarsConfig | null {
    const model = {
      favClanIds: this.favClanIds?.getRawValue(),
      onlyShowFavs: this.onlyShowFavs?.getRawValue(),
      leagues: this.leagues?.getRawValue(),
      divisions: this.divisions?.getRawValue(),
      regions: this.regions?.getRawValue(),
      season: this.season?.getRawValue(),
      
    } as ClanWarsConfig;
    
    return this.originalModel ? { ...this.originalModel, ...model } : { ...model };
  }
}
