import { MatchGroup, MatchListRequest, Region, SortOrder } from '../models';
import { AbstractControl, AbstractControlOptions, AsyncValidatorFn, ValidatorFn } from '@angular/forms';
import { DateFormControl, FormControl, FormGroup, ValidatorGetter } from '@stewie/framework';



export class MatchListRequestForm extends FormGroup<MatchListRequest> {

  constructor(model: MatchListRequest | null | undefined, validatorOrOpts?: ValidatorFn | ValidatorFn[] | AbstractControlOptions | null,
              asyncValidator?: AsyncValidatorFn | AsyncValidatorFn[] | null, validatorGetter?: ValidatorGetter) {
    super(model ?? {} as MatchListRequest, {}, validatorOrOpts, asyncValidator, validatorGetter);
  }
  
  protected addControls(model: MatchListRequest) {
    this.addControl('start', new DateFormControl(model?.start, null, null));
    this.addControl('end', new DateFormControl(model?.end, null, null));
    this.addControl('mapIds', new FormControl<number[] | null | undefined>(model?.mapIds, null, null));
    this.addControl('matchGroups', new FormControl<MatchGroup[] | null | undefined>(model?.matchGroups, null, null));
    this.addControl('shipIds', new FormControl<number[] | null | undefined>(model?.shipIds, null, null));
    this.addControl('region', new FormControl<Region | null | undefined>(model?.region, null, null));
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

  reset(model?: MatchListRequest | null, options?: Parameters<AbstractControl['reset']>[1]) {
      this.start?.reset(model?.start, options);    
      this.end?.reset(model?.end, options);    
      this.mapIds?.reset(model?.mapIds, options);    
      this.matchGroups?.reset(model?.matchGroups, options);    
      this.shipIds?.reset(model?.shipIds, options);    
      this.region?.reset(model?.region, options);    
      this.page?.reset(model?.page ?? 1, options);    
      this.pageSize?.reset(model?.pageSize ?? 10, options);    
      this.sortColumn?.reset(model?.sortColumn, options);    
      this.sortDirection?.reset(model?.sortDirection ?? -1, options);    
    
  }
  
  setValue(model?: MatchListRequest | null, options?: Parameters<AbstractControl['setValue']>[1]) {
    this.start?.setValue(model?.start, options);
    this.end?.setValue(model?.end, options);
    this.mapIds?.setValue(model?.mapIds, options);
    this.matchGroups?.setValue(model?.matchGroups, options);
    this.shipIds?.setValue(model?.shipIds, options);
    this.region?.setValue(model?.region, options);
    this.page?.setValue(model?.page ?? 1, options);
    this.pageSize?.setValue(model?.pageSize ?? 10, options);
    this.sortColumn?.setValue(model?.sortColumn, options);
    this.sortDirection?.setValue(model?.sortDirection ?? -1, options);
    
  }


  get start() {
    return this.controls.start as DateFormControl;
  }
  get end() {
    return this.controls.end as DateFormControl;
  }
  get mapIds() {
    return this.controls.mapIds as FormControl<number[] | null | undefined>;
  }
  get matchGroups() {
    return this.controls.matchGroups as FormControl<MatchGroup[] | null | undefined>;
  }
  get shipIds() {
    return this.controls.shipIds as FormControl<number[] | null | undefined>;
  }
  get region() {
    return this.controls.region as FormControl<Region | null | undefined>;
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
  set value(value: MatchListRequest | null){
    // @ts-ignore
    super['value'] = value;
  }

  // @ts-ignore
  get value(): MatchListRequest | null {
    const model = {
      start: this.start?.value,
      end: this.end?.value,
      mapIds: this.mapIds?.value,
      matchGroups: this.matchGroups?.value,
      shipIds: this.shipIds?.value,
      region: this.region?.value,
      page: this.page?.value,
      pageSize: this.pageSize?.value,
      sortColumn: this.sortColumn?.value,
      sortDirection: this.sortDirection?.value,
      
    } as MatchListRequest;
    
    return this.originalModel ? { ...this.originalModel, ...model } : { ...model };
  }

  getRawValue(): MatchListRequest | null {
    const model = {
      start: this.start?.getRawValue(),
      end: this.end?.getRawValue(),
      mapIds: this.mapIds?.getRawValue(),
      matchGroups: this.matchGroups?.getRawValue(),
      shipIds: this.shipIds?.getRawValue(),
      region: this.region?.getRawValue(),
      page: this.page?.getRawValue(),
      pageSize: this.pageSize?.getRawValue(),
      sortColumn: this.sortColumn?.getRawValue(),
      sortDirection: this.sortDirection?.getRawValue(),
      
    } as MatchListRequest;
    
    return this.originalModel ? { ...this.originalModel, ...model } : { ...model };
  }
}
