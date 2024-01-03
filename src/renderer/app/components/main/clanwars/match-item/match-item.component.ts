import { DatePipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  HostBinding,
  Input,
  Signal,
  signal as _signal,
  WritableSignal
} from '@angular/core';
import { CWMatchAppModel } from '@generated/models';
import { TranslateModule } from '@ngx-translate/core';
import { MatchItemTeamComponent } from './match-item-team/match-item-team.component';

export function InputSignal() {
  return function (target: any, key: string) {
    const signals = new WeakMap<object, WritableSignal<any>>();
    const backingFields = new WeakMap<object, any>();

    Object.defineProperty(target, key, {
      configurable: false,
      get() {
        return backingFields.get(this);
      },
      set(value) {
        backingFields.set(this, value);
        signals.get(this)?.set(value);
      }
    });

    Object.defineProperty(target, key + '_', {
      configurable: false,
      get() {
        let signal = signals.get(this);
        if (!signal) {
          signal = _signal<any>(backingFields.get(this));
          signals.set(this, signal);
        }
        return signal.asReadonly();
      }
    });
  };
}

//TODO: Signal component
@Component({
  selector: 'app-match-item',
  templateUrl: './match-item.component.html',
  standalone: true,
  imports: [
    MatchItemTeamComponent,
    DatePipe,
    TranslateModule
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MatchItemComponent {

  @Input({ required: true })
  @InputSignal()
  match!: CWMatchAppModel;
  match_!: Signal<CWMatchAppModel>;

  @Input()
  @InputSignal()
  clanId?: string;
  clanId_!: Signal<string>;

  normal_ = computed(() => {
    if (this.clanId_()) {
      if (parseInt(this.clanId_(), 0) === this.match_().looserId) {
        return false;
      }
    }
    return true;
  })

  @HostBinding('class.normal')
  get normal() {
    return this.normal_();
  }

  @HostBinding('class.inverted')
  get inverted() {
    return !this.normal_();
  }
}
