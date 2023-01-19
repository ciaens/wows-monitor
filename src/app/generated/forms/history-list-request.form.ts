/* tslint:disable */
/* eslint-disable */
import { ClanLeague, RatingTeam, Region } from '../enums';
import { HistoryListRequest } from '../models';
import { AbstractControl, AbstractControlOptions, AsyncValidatorFn, ValidatorFn, Validators } from '@angular/forms';
import { FormControl, FormGroup, SortOrder, ValidatorGetter } from '@stewie/framework';



export interface HistoryListRequestFormControls {
  clanId: FormControl<string | null | undefined>;
  clanIdLong: FormControl<number | null | undefined>;
  team: FormControl<RatingTeam | null | undefined>;
  clanIds: FormControl<number[] | null | undefined>;
  filterClanIds: FormControl<boolean>;
  regions: FormControl<Region[] | null | undefined>;
  leagues: FormControl<ClanLeague[] | null | undefined>;
  divisions: FormControl<number[] | null | undefined>;
  season: FormControl<number | null | undefined>;
  page: FormControl<number>;
  pageSize: FormControl<number>;
  sortColumn: FormControl<string | null | undefined>;
  sortDirection: FormControl<SortOrder>;
}

export class HistoryListRequestForm extends FormGroup<HistoryListRequest> implements HistoryListRequestFormControls {

  clanId!: FormControl<string | null | undefined>;
  clanIdLong!: FormControl<number | null | undefined>;
  team!: FormControl<RatingTeam | null | undefined>;
  clanIds!: FormControl<number[] | null | undefined>;
  filterClanIds!: FormControl<boolean>;
  regions!: FormControl<Region[] | null | undefined>;
  leagues!: FormControl<ClanLeague[] | null | undefined>;
  divisions!: FormControl<number[] | null | undefined>;
  season!: FormControl<number | null | undefined>;
  page!: FormControl<number>;
  pageSize!: FormControl<number>;
  sortColumn!: FormControl<string | null | undefined>;
  sortDirection!: FormControl<SortOrder>;

	constructor(model: HistoryListRequest | null | undefined, validatorOrOpts?: ValidatorFn | ValidatorFn[] | AbstractControlOptions | null,
              asyncValidator?: AsyncValidatorFn | AsyncValidatorFn[] | null, validatorGetter?: ValidatorGetter) {
    super(model ?? {} as HistoryListRequest, {}, validatorOrOpts, asyncValidator, validatorGetter);
  }

  protected addControls(model: HistoryListRequest) {
    this.clanId = this.addControl('clanId', new FormControl<string | null | undefined>(model.clanId, null, null));
    this.clanIdLong = this.addControl('clanIdLong', new FormControl<number | null | undefined>(model.clanIdLong, null, null));
    this.team = this.addControl('team', new FormControl<RatingTeam | null | undefined>(model.team, null, null));
    this.clanIds = this.addControl('clanIds', new FormControl<number[] | null | undefined>(model.clanIds, null, null));
    this.filterClanIds = this.addControl('filterClanIds', new FormControl<boolean>(model.filterClanIds, null, null));
    this.regions = this.addControl('regions', new FormControl<Region[] | null | undefined>(model.regions, null, null));
    this.leagues = this.addControl('leagues', new FormControl<ClanLeague[] | null | undefined>(model.leagues, null, null));
    this.divisions = this.addControl('divisions', new FormControl<number[] | null | undefined>(model.divisions, null, null));
    this.season = this.addControl('season', new FormControl<number | null | undefined>(model.season, null, null));
    this.page = this.addControl('page', new FormControl<number>(model.page, Validators.compose([Validators.required]), null));
    this.pageSize = this.addControl('pageSize', new FormControl<number>(model.pageSize, Validators.compose([Validators.required]), null));
    this.sortColumn = this.addControl('sortColumn', new FormControl<string | null | undefined>(model.sortColumn, null, null));
    this.sortDirection = this.addControl('sortDirection', new FormControl<SortOrder>(model.sortDirection, null, null));

    if(this.validatorGetter?.getCustomValidators) {
      this.validatorGetter.getCustomValidators(this);
    }
    if(this.validatorGetter?.getCustomAsyncValidators){
      this.validatorGetter.getCustomAsyncValidators(this);
    }
  }

  override setControl<K extends keyof HistoryListRequestFormControls, C extends HistoryListRequestFormControls[K]>(controlName: K, control: C) {
    this[controlName] = control as any;
    this.controls[controlName] = control as any;
    control.setParent(this as any);
  }

  override reset(model?: HistoryListRequest | null, options?: Parameters<AbstractControl['reset']>[1]) {
    model = model ?? {} as HistoryListRequest
    this.clanId?.reset(model.clanId, options);    
    this.clanIdLong?.reset(model.clanIdLong, options);    
    this.team?.reset(model.team, options);    
    this.clanIds?.reset(model.clanIds, options);    
    this.filterClanIds?.reset(model.filterClanIds, options);    
    this.regions?.reset(model.regions, options);    
    this.leagues?.reset(model.leagues, options);    
    this.divisions?.reset(model.divisions, options);    
    this.season?.reset(model.season, options);    
    this.page?.reset(model.page, options);    
    this.pageSize?.reset(model.pageSize, options);    
    this.sortColumn?.reset(model.sortColumn, options);    
    this.sortDirection?.reset(model.sortDirection, options);    
  }
  
  override setValue(model?: HistoryListRequest | null, options?: Parameters<AbstractControl['setValue']>[1]) {
    model = model ?? {} as HistoryListRequest
    this.clanId?.setValue(model.clanId, options);
    this.clanIdLong?.setValue(model.clanIdLong, options);
    this.team?.setValue(model.team, options);
    this.clanIds?.setValue(model.clanIds, options);
    this.filterClanIds?.setValue(model.filterClanIds, options);
    this.regions?.setValue(model.regions, options);
    this.leagues?.setValue(model.leagues, options);
    this.divisions?.setValue(model.divisions, options);
    this.season?.setValue(model.season, options);
    this.page?.setValue(model.page, options);
    this.pageSize?.setValue(model.pageSize, options);
    this.sortColumn?.setValue(model.sortColumn, options);
    this.sortDirection?.setValue(model.sortDirection, options);
  }

  // @ts-ignore
  set value(value: HistoryListRequest | null){
    // @ts-ignore
    super['value'] = value;
  }

  // @ts-ignore
  get value(): HistoryListRequest {
    const model = {
      clanId: this.clanId.value,
      clanIdLong: this.clanIdLong.value,
      team: this.team.value,
      clanIds: this.clanIds.value,
      filterClanIds: this.filterClanIds.value,
      regions: this.regions.value,
      leagues: this.leagues.value,
      divisions: this.divisions.value,
      season: this.season.value,
      page: this.page.value,
      pageSize: this.pageSize.value,
      sortColumn: this.sortColumn.value,
      sortDirection: this.sortDirection.value,
    } as Partial<HistoryListRequest>;
    
    return { ...this.originalModel, ...model };
  }

  override getRawValue(): HistoryListRequest {
    const model = {
      clanId: this.clanId.getRawValue(),
      clanIdLong: this.clanIdLong.getRawValue(),
      team: this.team.getRawValue(),
      clanIds: this.clanIds.getRawValue(),
      filterClanIds: this.filterClanIds.getRawValue(),
      regions: this.regions.getRawValue(),
      leagues: this.leagues.getRawValue(),
      divisions: this.divisions.getRawValue(),
      season: this.season.getRawValue(),
      page: this.page.getRawValue(),
      pageSize: this.pageSize.getRawValue(),
      sortColumn: this.sortColumn.getRawValue(),
      sortDirection: this.sortDirection.getRawValue(),
    } as Partial<HistoryListRequest>;
    
    return { ...this.originalModel, ...model };
  }
}