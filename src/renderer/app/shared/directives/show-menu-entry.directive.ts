import { DestroyRef, Directive, Inject, Input, OnDestroy, OnInit, TemplateRef, ViewContainerRef } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { environment } from '@environments/environment';
import { MenuEntry } from '@interfaces/menu-entry';
import { JwtAuthService } from '@services/jwt-auth.service';
import { AUTH_SERVICE } from '@stewie/framework';
import { Subscription } from 'rxjs';

@Directive({
  selector: '[showMenuEntry]'
})
export class ShowMenuEntryDirective implements OnInit {

  private _entry?: MenuEntry;

  constructor(
    private templateRef: TemplateRef<any>,
    private viewContainer: ViewContainerRef,
    @Inject(AUTH_SERVICE) private authService: JwtAuthService,
    private destroyRef: DestroyRef
  ) {
  }

  ngOnInit() {
    this.authService.isAuthenticated$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => {
      if (this._entry) {
        this.checkDisplay();
      }
    });
  }

  @Input()
  set showMenuEntry(value: MenuEntry) {
    this._entry = value;
    this.checkDisplay();
  }

  private checkDisplay() {
    const isAuth = this.authService.userInfo?.isAuthenticated;
    if (
      //(!this._entry.requireAuth || (this._entry.requireAuth && isAuth)) &&
      (this._entry?.browser == null && this._entry?.desktop == null) ||
      (this._entry?.browser && environment.browser) ||
      (this._entry?.desktop && environment.desktop)) {
      if (this.viewContainer.length === 0) {
        this.viewContainer.createEmbeddedView(this.templateRef);
      }
    } else {
      this.viewContainer.clear();
    }
  }
}
