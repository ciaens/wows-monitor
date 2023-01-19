import { ChangeDetectionStrategy, ChangeDetectorRef, Component, Input, OnInit } from '@angular/core';
import { UntypedFormControl } from '@angular/forms';

@Component({
  selector: 'app-favorite-input',
  templateUrl: './favorite-input.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FavoriteInputComponent implements OnInit {

  @Input()
  control: UntypedFormControl;

  array = [];

  constructor(public cd: ChangeDetectorRef) {
  }

  ngOnInit() {
    this.array = this.control.value;
  }

  clanSelected(id: number) {
    if (!this.array.includes(id)) {
      this.array.push(id);
      this.control.setValue([...this.array], { emitEvent: true });
      this.array = [...this.array];
      this.cd.markForCheck();
    }
  }

  clanRemoved(id: number) {
    if (this.array.includes(id)) {
      const index = this.array.indexOf(id);
      this.array.splice(index, 1);
      this.control.setValue([...this.array], { emitEvent: true });
      this.array = [...this.array];
      this.cd.markForCheck();
    }
  }
}
