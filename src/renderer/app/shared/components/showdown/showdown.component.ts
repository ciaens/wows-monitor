import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { filterNotNull, shareReplayRefCount } from '@stewie/framework/common';
import { InputObservable } from '@shared/framework-compat';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { getShowdownConverter } from './showdown-converter';

@Component({
  selector: 'app-showdown',
  templateUrl: './showdown.component.html',
  standalone: true,
  imports: [
    AsyncPipe
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ShowdownComponent {

  private readonly converter = getShowdownConverter();

  @Input({required: true})
  @InputObservable()
  markdown!: string;
  markdown$!: Observable<string>;

  readonly html$ = this.markdown$.pipe(
    filterNotNull(),
    map(markdown => this.converter.makeHtml(markdown)),
    shareReplayRefCount(1)
  )

  markdownClick(event: MouseEvent) {
    if ((<HTMLLinkElement>event.target).tagName === 'A') {
      (<HTMLLinkElement>event.target).setAttribute('target', '_blank');
    }
  }
}
