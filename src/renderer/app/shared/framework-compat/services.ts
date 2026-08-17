/**
 * Small services ported from @stewie/framework 17.0.20 that no longer exist in 22:
 * LastUrlService, APP_STABLE_SERVICE/AppStableService, ScrollService (17 semantics), MessageWrapperService (Messaging on PrimeNG).
 */
import { ApplicationRef, inject, Injectable, InjectionToken, NgZone, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { isBrowser, Messaging, MessagingKeys } from '@stewie/framework/common';
import { MessageService } from 'primeng/api';
import { BehaviorSubject, firstValueFrom, fromEvent, Observable, of } from 'rxjs';
import { first, map, shareReplay, switchMap } from 'rxjs/operators';

@Injectable()
export class LastUrlService {
  private readonly router = inject(Router);
  readonly lastUrl = signal<string | null>(null);

  constructor() {
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd)
        this.lastUrl.set(event.url);
    });
  }
}

export interface AppStable {
  readonly isStable$: Observable<boolean>;
}

export const APP_STABLE_SERVICE = new InjectionToken<AppStable>('APP_STABLE_SERVICE');

@Injectable()
export class AppStableService implements AppStable {
  private readonly appRef = inject(ApplicationRef);
  private readonly zone = inject(NgZone);
  private readonly isStableSubject = new BehaviorSubject(false);
  readonly isStable$ = this.isStableSubject.asObservable();

  constructor() {
    this.appRef.isStable.pipe(first(s => s), takeUntilDestroyed())
      .subscribe(() => this.zone.run(() => this.isStableSubject.next(true)));
  }
}

/** 17-style app-wide scroll service: one scrollable host element registered via listen(). */
@Injectable()
export class ScrollService {
  private readonly isBrowser = isBrowser();
  private readonly elementSubject = new BehaviorSubject<HTMLElement | null>(null);

  readonly scrollListener$: Observable<number> = this.isBrowser && typeof window !== 'undefined' && window.innerWidth
    ? this.elementSubject.pipe(
      switchMap(el => el ? fromEvent(el, 'scroll').pipe(map(() => el.scrollTop)) : of(0)),
      shareReplay(1))
    : of(0);

  listen(element: HTMLElement) {
    this.elementSubject.next(element);
  }

  async scroll(options?: ScrollToOptions) {
    const el = await firstValueFrom(this.elementSubject);
    el?.scroll(options);
  }
}

@Injectable()
export class MessageWrapperService implements Messaging {
  private readonly messageService = inject(MessageService);

  private add(severity: string, keys: MessagingKeys, life?: number, key?: string, translateParams?: any) {
    this.messageService.add({
      closable: false,
      severity,
      summary: keys.summary,
      detail: keys.detail,
      life: life ?? undefined,
      key: key ?? undefined,
      data: translateParams ? { translateParams } : undefined
    });
  }

  success(keys: MessagingKeys, life?: number, key?: string, translateParams?: any) { this.add('success', keys, life, key, translateParams); }
  warn(keys: MessagingKeys, life?: number, key?: string, translateParams?: any) { this.add('warn', keys, life, key, translateParams); }
  error(keys: MessagingKeys, life?: number, key?: string, translateParams?: any) { this.add('error', keys, life, key, translateParams); }
  info(keys: MessagingKeys, life?: number, key?: string, translateParams?: any) { this.add('info', keys, life, key, translateParams); }
}
