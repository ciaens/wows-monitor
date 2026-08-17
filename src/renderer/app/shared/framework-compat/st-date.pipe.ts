import { DatePipe } from '@angular/common';
import { DestroyRef, inject, Pipe, PipeTransform } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { TranslocoService } from '@jsverse/transloco';
import { TIMEZONE_RESOLVER } from '@stewie/framework/timezone';
import { Observable } from 'rxjs';
import { map, shareReplay, startWith } from 'rxjs/operators';

/** Ported from @stewie/framework 17.0.20 `StDatePipe` (removed in 22), rewired to transloco. */
const replaceSecondsRegex = /(\d{1,2}:\d{2})(:\d{2})/g;
const replaceYearRegex = /((,*\s)*|\.*)(\d{4})/g;

const formatMap: { [key: string]: { format: string, transform?: (s: string) => string } } = {
  'medium-s': { format: 'medium', transform: s => s.replace(replaceSecondsRegex, '$1') },
  'medium-s-24': { format: 'MMM d yyyy, HH:mm' },
  'medium-sy': { format: 'medium', transform: s => s.replace(replaceSecondsRegex, '$1').replace(replaceYearRegex, '') },
  'medium-sy-24': { format: 'MMM d, HH:mm' },
  'short-24': { format: 'dd.MM.yyyy HH:mm:ss' },
  'short-s-24': { format: 'dd.MM.yyyy HH:mm' },
  'short-ymd': { format: 'dd.MM.yyyy' }
};

@Pipe({ name: 'stDate', standalone: true, pure: false })
export class StDatePipe implements PipeTransform {

  private readonly translate = inject(TranslocoService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly timezoneResolver = inject(TIMEZONE_RESOLVER);
  private static readonly datePipe = new DatePipe('en');

  private oldValue?: any;
  private returnObs?: Observable<string | null>;

  transform(value: any, format?: string, timezone?: string): Observable<string | null> | null {
    if (!value)
      return null;

    timezone ??= this.timezoneResolver.resolve(value);
    let transform: ((s: string) => string) | undefined;
    format = format ?? 'medium';
    if (format && formatMap[format]) {
      transform = formatMap[format].transform;
      format = formatMap[format].format;
    }

    if (value !== this.oldValue || !this.returnObs) {
      this.oldValue = value;
      this.returnObs = this.translate.langChanges$.pipe(
        takeUntilDestroyed(this.destroyRef),
        startWith(this.translate.getActiveLang()),
        map(() => {
          let result: string | null;
          try {
            result = StDatePipe.datePipe.transform(value, format, timezone, this.translate.getActiveLang() ?? this.translate.getDefaultLang() ?? 'en');
          } catch (err: any) {
            if (err?.message?.includes('NG02100')) {
              result = StDatePipe.datePipe.transform(value, format, timezone, this.translate.getDefaultLang());
            } else {
              throw err;
            }
          }
          return transform && result ? transform(result) : result;
        }),
        shareReplay(1)
      );
    }
    return this.returnObs;
  }
}
