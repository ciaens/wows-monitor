import { DOCUMENT } from '@angular/common';
import { inject, Injectable } from '@angular/core';
import { interval, Subject } from 'rxjs';
import { debounceTime, first, share, skipWhile } from 'rxjs/operators';

@Injectable()
export class ScrollService {

  private _el?: Element;
  private _$onScroll = new Subject<number>();

  get $onScroll() {
    return this._$onScroll.pipe(debounceTime(200), share());
  }

  document = inject(DOCUMENT);

  constructor() {
    interval(200)
      .pipe(skipWhile(() => this.document.querySelectorAll('main') == null), first())
      .subscribe(() => {
        this._el = this.document.querySelectorAll('main')[0];
        this._el.addEventListener('scroll', this.callback);
      });
  }

  private callback = () => {
    this._$onScroll.next(this._el?.scrollTop!);
  }

  scrollTo(scrollTop: number) {
    interval(200)
      .pipe(skipWhile(() => !this._el), first())
      .subscribe(() => {
        this._el?.scrollTo({ top: scrollTop, behavior: 'smooth' });
      });
  }

  scrollToAnchor(section: string) {
    this.document.getElementsByName(section)?.item(0)?.scrollIntoView({ behavior: 'smooth' });
  }
}
