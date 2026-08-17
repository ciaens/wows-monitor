import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input, OnInit, signal } from '@angular/core';
import { ResolveClansPipe } from '@shared/pipes/resolve-clans.pipe';
import { FormControl } from '@stewie/framework/common';
import { ChipModule } from 'primeng/chip';
import { ClanSearchComponent } from '../../clan-search/clan-search.component';

@Component({
  selector: 'app-favorite-input',
  templateUrl: './favorite-input.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ClanSearchComponent,
    ResolveClansPipe,
    AsyncPipe,
    ChipModule
  ],
  standalone: true
})
export class FavoriteInputComponent implements OnInit {

  @Input({ required: true })
  control!: FormControl<number[] | undefined | null>;

  array = signal<number[]>([]);

  ngOnInit() {
    this.array.set(this.control.value ?? []);
  }

  clanSelected(id: number) {
    let array = this.array();
    if (!array.includes(id)) {
      array.push(id);
      this.control.setValue([...array], { emitEvent: true });
      this.array.set([...array]);
    }
  }

  clanRemoved(id: number) {
    let array = this.array();
    if (array.includes(id)) {
      const index = array.indexOf(id);
      array.splice(index, 1);
      this.control.setValue([...array], { emitEvent: true });
      this.array.set([...array]);
    }
  }
}
