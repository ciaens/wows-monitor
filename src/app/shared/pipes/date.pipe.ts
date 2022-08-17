import { DatePipe } from '@angular/common';
import { Pipe, PipeTransform } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators';

export function mediumS(str: string){
  return str.replace(AppDatePipe.replaceSecondsRegex, '$1');
}

export function mediumSY(str: string){
  return str
    .replace(AppDatePipe.replaceSecondsRegex, '$1')
    .replace(AppDatePipe.replaceYearRegex, '');
}

@Pipe({
  name: 'appDate'
})
export class AppDatePipe implements PipeTransform {

  public static replaceSecondsRegex = new RegExp('(\\d{1,2}\\:\\d{2})(\\:\\d{2})', 'g');
  public static replaceYearRegex = new RegExp('((\\,*\\s)*|\\.*)(\\d{4})', 'g');

  private static formatMap: { [key: string]: { format: string, transform?: ((str: string) => string) } } = {
    'medium-s': {
      format: 'medium',
      transform: mediumS
    },
    'medium-s-24': {
      format: 'MMM d yyyy, HH:mm'
    },
    'medium-sy': {
      format: 'medium',
      transform: mediumSY
    },
    'medium-sy-24': {
      format: 'MMM d, HH:mm'
    },
    'short-24': {
      format: 'dd.MM.yyyy HH:mm:ss'
    },
    'short-s-24': {
      format: 'dd.MM.yyyy HH:mm'
    }
  };

  private oldValue: Date | string | number | undefined;
  private newValue: string | null | undefined;
  private datePipe = new DatePipe('');

  constructor(private translate: TranslateService) {
  }

  transform(value: any, format?: string, timezone?: string): null | Observable<string | null | undefined> {
    if (!value) {
      return null;
    }
    let transform: ((str: string) => string) | undefined;
    if (format && AppDatePipe.formatMap[format]) {
      transform = AppDatePipe.formatMap[format].transform;
      format = AppDatePipe.formatMap[format].format;
    }

    if (value !== this.oldValue) {
      this.oldValue = value;
      return this.translate.onLangChange
        .pipe(startWith(this.translate.currentLang), map(() => {
          try {
            this.newValue = this.datePipe.transform(value, format, timezone, this.translate.currentLang ?? this.translate.defaultLang ?? 'en');
          } catch (err: any) {
            if (err?.message.includes('NG02100')) {
              this.newValue = this.datePipe.transform(value, format, timezone, this.translate.defaultLang);
            } else {
              throw err;
            }
          }
          return transform && this.newValue ? transform(this.newValue) : this.newValue;
        }));
    } else {
      return this.translate.onLangChange
        .pipe(startWith(this.translate.currentLang), map(() => this.newValue));
    }
  }
}
