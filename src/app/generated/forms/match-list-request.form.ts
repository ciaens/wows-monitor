/* tslint:disable */
/* eslint-disable */
import { MatchGroup, Region } from '../enums';
import { MatchListRequest } from '../models';
import { AbstractControl, AbstractControlOptions, AsyncValidatorFn, ValidatorFn, Validators } from '@angular/forms';
import { DateFormControl, FormControl, FormGroup, SortOrder, ValidatorGetter } from '@stewie/framework';



export interface MatchListRequestFormControls {
  start: DateFormControl;
  end: DateFormControl;
  mapIds: FormControl<number[]>;
  matchGroups: FormControl<MatchGroup[]>;
  shipIds: FormControl<number[]>;
  region: FormControl<Region | null | undefined>;
  page: FormControl<number>;
  pageSize: FormControl<number>;
  sortColumn: FormControl<string | null | undefined>;
  sortDirection: FormControl<SortOrder>;
}

export class MatchListRequestForm extends FormGroup<MatchListRequest> implements MatchListRequestFormControls {

  start!: DateFormControl;
  end!: DateFormControl;
  mapIds!: FormControl<number[]>;
  matchGroups!: FormControl<MatchGroup[]>;
  shipIds!: FormControl<number[]>;
  region!: FormControl<Region | null | undefined>;
  page!: FormControl<number>;
  pageSize!: FormControl<number>;
  sortColumn!: FormControl<string | null | undefined>;
  sortDirection!: FormControl<SortOrder>;

	constructor(model: MatchListRequest | null | undefined, validatorOrOpts?: ValidatorFn | ValidatorFn[] | AbstractControlOptions | null,
              asyncValidator?: AsyncValidatorFn | AsyncValidatorFn[] | null, validatorGetter?: ValidatorGetter) {
    super(model ?? {} as MatchListRequest, {}, validatorOrOpts, asyncValidator, validatorGetter);
  }

  protected addControls(model: MatchListRequest) {
    this.start = this.addControl('start', new DateFormControl(model.start, null, null));
    this.end = this.addControl('end', new DateFormControl(model.end, null, null));
    this.mapIds = this.addControl('mapIds', new FormControl<number[]>(model.mapIds, null, null));
    this.matchGroups = this.addControl('matchGroups', new FormControl<MatchGroup[]>(model.matchGroups, null, null));
    this.shipIds = this.addControl('shipIds', new FormControl<number[]>(model.shipIds, null, null));
    this.region = this.addControl('region', new FormControl<Region | null | undefined>(model.region, null, null));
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

  override setControl<K extends keyof MatchListRequestFormControls, C extends MatchListRequestFormControls[K]>(controlName: K, control: C) {
    this[controlName] = control as any;
    this.controls[controlName] = control as any;
    control.setParent(this as any);
  }

  override reset(model?: MatchListRequest | null, options?: Parameters<AbstractControl['reset']>[1]) {
    model = model ?? {} as MatchListRequest
    this.start?.reset(model.start, options);    
    this.end?.reset(model.end, options);    
    this.mapIds?.reset(model.mapIds, options);    
    this.matchGroups?.reset(model.matchGroups, options);    
    this.shipIds?.reset(model.shipIds, options);    
    this.region?.reset(model.region, options);    
    this.page?.reset(model.page, options);    
    this.pageSize?.reset(model.pageSize, options);    
    this.sortColumn?.reset(model.sortColumn, options);    
    this.sortDirection?.reset(model.sortDirection, options);    
  }
  
  override setValue(model?: MatchListRequest | null, options?: Parameters<AbstractControl['setValue']>[1]) {
    model = model ?? {} as MatchListRequest
    this.start?.setValue(model.start, options);
    this.end?.setValue(model.end, options);
    this.mapIds?.setValue(model.mapIds, options);
    this.matchGroups?.setValue(model.matchGroups, options);
    this.shipIds?.setValue(model.shipIds, options);
    this.region?.setValue(model.region, options);
    this.page?.setValue(model.page, options);
    this.pageSize?.setValue(model.pageSize, options);
    this.sortColumn?.setValue(model.sortColumn, options);
    this.sortDirection?.setValue(model.sortDirection, options);
  }

  // @ts-ignore
  set value(value: MatchListRequest | null){
    // @ts-ignore
    super['value'] = value;
  }

  // @ts-ignore
  get value(): MatchListRequest {
    const model = {
      start: this.start.value,
      end: this.end.value,
      mapIds: this.mapIds.value,
      matchGroups: this.matchGroups.value,
      shipIds: this.shipIds.value,
      region: this.region.value,
      page: this.page.value,
      pageSize: this.pageSize.value,
      sortColumn: this.sortColumn.value,
      sortDirection: this.sortDirection.value,
    } as Partial<MatchListRequest>;
    
    return { ...this.originalModel, ...model };
  }

  override getRawValue(): MatchListRequest {
    const model = {
      start: this.start.getRawValue(),
      end: this.end.getRawValue(),
      mapIds: this.mapIds.getRawValue(),
      matchGroups: this.matchGroups.getRawValue(),
      shipIds: this.shipIds.getRawValue(),
      region: this.region.getRawValue(),
      page: this.page.getRawValue(),
      pageSize: this.pageSize.getRawValue(),
      sortColumn: this.sortColumn.getRawValue(),
      sortDirection: this.sortDirection.getRawValue(),
    } as Partial<MatchListRequest>;
    
    return { ...this.originalModel, ...model };
  }
}