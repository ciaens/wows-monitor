import { ClanLeague, HistoryListRequest, RatingTeam, Region, SortOrder } from '../models';
import { AbstractControl, AbstractControlOptions, AsyncValidatorFn, ValidatorFn } from '@angular/forms';
import { FormControl, FormGroup, ValidatorGetter } from '@stewie/framework';



export class HistoryListRequestForm extends FormGroup<HistoryListRequest> {

  constructor(model: HistoryListRequest | null | undefined, validatorOrOpts?: ValidatorFn | ValidatorFn[] | AbstractControlOptions | null,
              asyncValidator?: AsyncValidatorFn | AsyncValidatorFn[] | null, validatorGetter?: ValidatorGetter) {
    super(model ?? {} as HistoryListRequest, {}, validatorOrOpts, asyncValidator, validatorGetter);
  }
  
  protected addControls(model: HistoryListRequest) {
    this.addControl('clanId', new FormControl<string | null | undefined>(model?.clanId, null, null));
    this.addControl('clanIdLong', new FormControl<number | null | undefined>(model?.clanIdLong, null, null));
    this.addControl('team', new FormControl<RatingTeam | null | undefined>(model?.team, null, null));
    this.addControl('clanIds', new FormControl<number[] | null | undefined>(model?.clanIds, null, null));
    this.addControl('filterClanIds', new FormControl<boolean | null | undefined>(model?.filterClanIds, null, null));
    this.addControl('regions', new FormControl<Region[] | null | undefined>(model?.regions, null, null));
    this.addControl('leagues', new FormControl<ClanLeague[] | null | undefined>(model?.leagues, null, null));
    this.addControl('divisions', new FormControl<number[] | null | undefined>(model?.divisions, null, null));
    this.addControl('season', new FormControl<number | null | undefined>(model?.season, null, null));
    this.addControl('page', new FormControl<number | null | undefined>(model?.page ?? 1, null, null));
    this.addControl('pageSize', new FormControl<number | null | undefined>(model?.pageSize ?? 10, null, null));
    this.addControl('sortColumn', new FormControl<string | null | undefined>(model?.sortColumn, null, null));
    this.addControl('sortDirection', new FormControl<SortOrder | null | undefined>(model?.sortDirection ?? -1, null, null));

    if(this.validatorGetter?.getCustomValidators){
      this.validatorGetter.getCustomValidators(this);
    }
    if(this.validatorGetter?.getCustomAsyncValidators){
      this.validatorGetter.getCustomAsyncValidators(this);
    }
  }

  reset(model?: HistoryListRequest | null, options?: Parameters<AbstractControl['reset']>[1]) {
      this.clanId?.reset(model?.clanId, options);    
      this.clanIdLong?.reset(model?.clanIdLong, options);    
      this.team?.reset(model?.team, options);    
      this.clanIds?.reset(model?.clanIds, options);    
      this.filterClanIds?.reset(model?.filterClanIds, options);    
      this.regions?.reset(model?.regions, options);    
      this.leagues?.reset(model?.leagues, options);    
      this.divisions?.reset(model?.divisions, options);    
      this.season?.reset(model?.season, options);    
      this.page?.reset(model?.page ?? 1, options);    
      this.pageSize?.reset(model?.pageSize ?? 10, options);    
      this.sortColumn?.reset(model?.sortColumn, options);    
      this.sortDirection?.reset(model?.sortDirection ?? -1, options);    
    
  }
  
  setValue(model?: HistoryListRequest | null, options?: Parameters<AbstractControl['setValue']>[1]) {
    this.clanId?.setValue(model?.clanId, options);
    this.clanIdLong?.setValue(model?.clanIdLong, options);
    this.team?.setValue(model?.team, options);
    this.clanIds?.setValue(model?.clanIds, options);
    this.filterClanIds?.setValue(model?.filterClanIds, options);
    this.regions?.setValue(model?.regions, options);
    this.leagues?.setValue(model?.leagues, options);
    this.divisions?.setValue(model?.divisions, options);
    this.season?.setValue(model?.season, options);
    this.page?.setValue(model?.page ?? 1, options);
    this.pageSize?.setValue(model?.pageSize ?? 10, options);
    this.sortColumn?.setValue(model?.sortColumn, options);
    this.sortDirection?.setValue(model?.sortDirection ?? -1, options);
    
  }


  get clanId() {
    return this.controls.clanId as FormControl<string | null | undefined>;
  }
  get clanIdLong() {
    return this.controls.clanIdLong as FormControl<number | null | undefined>;
  }
  get team() {
    return this.controls.team as FormControl<RatingTeam | null | undefined>;
  }
  get clanIds() {
    return this.controls.clanIds as FormControl<number[] | null | undefined>;
  }
  get filterClanIds() {
    return this.controls.filterClanIds as FormControl<boolean | null | undefined>;
  }
  get regions() {
    return this.controls.regions as FormControl<Region[] | null | undefined>;
  }
  get leagues() {
    return this.controls.leagues as FormControl<ClanLeague[] | null | undefined>;
  }
  get divisions() {
    return this.controls.divisions as FormControl<number[] | null | undefined>;
  }
  get season() {
    return this.controls.season as FormControl<number | null | undefined>;
  }
  get page() {
    return this.controls.page as FormControl<number | null | undefined>;
  }
  get pageSize() {
    return this.controls.pageSize as FormControl<number | null | undefined>;
  }
  get sortColumn() {
    return this.controls.sortColumn as FormControl<string | null | undefined>;
  }
  get sortDirection() {
    return this.controls.sortDirection as FormControl<SortOrder | null | undefined>;
  }

  // @ts-ignore
  set value(value: HistoryListRequest | null){
    // @ts-ignore
    super['value'] = value;
  }

  // @ts-ignore
  get value(): HistoryListRequest | null {
    const model = {
      clanId: this.clanId?.value,
      clanIdLong: this.clanIdLong?.value,
      team: this.team?.value,
      clanIds: this.clanIds?.value,
      filterClanIds: this.filterClanIds?.value,
      regions: this.regions?.value,
      leagues: this.leagues?.value,
      divisions: this.divisions?.value,
      season: this.season?.value,
      page: this.page?.value,
      pageSize: this.pageSize?.value,
      sortColumn: this.sortColumn?.value,
      sortDirection: this.sortDirection?.value,
      
    } as HistoryListRequest;
    
    return this.originalModel ? { ...this.originalModel, ...model } : { ...model };
  }

  getRawValue(): HistoryListRequest | null {
    const model = {
      clanId: this.clanId?.getRawValue(),
      clanIdLong: this.clanIdLong?.getRawValue(),
      team: this.team?.getRawValue(),
      clanIds: this.clanIds?.getRawValue(),
      filterClanIds: this.filterClanIds?.getRawValue(),
      regions: this.regions?.getRawValue(),
      leagues: this.leagues?.getRawValue(),
      divisions: this.divisions?.getRawValue(),
      season: this.season?.getRawValue(),
      page: this.page?.getRawValue(),
      pageSize: this.pageSize?.getRawValue(),
      sortColumn: this.sortColumn?.getRawValue(),
      sortDirection: this.sortDirection?.getRawValue(),
      
    } as HistoryListRequest;
    
    return this.originalModel ? { ...this.originalModel, ...model } : { ...model };
  }
}
