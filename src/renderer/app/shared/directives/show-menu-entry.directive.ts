import { DestroyRef, Directive, inject, Input, OnInit, TemplateRef, ViewContainerRef } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MenuEntry } from '@interfaces/menu-entry';
import { JwtAuthService } from '@services/jwt-auth.service';
import { AUTH_SERVICE } from '@stewie/framework';
import { IS_DESKTOP } from '../../tokens';

@Directive({
  selector: '[showMenuEntry]',
  standalone: true
})
export class ShowMenuEntryDirective implements OnInit {

  private _entry?: MenuEntry;
  private templateRef = inject(TemplateRef<any>);
  private viewContainer = inject(ViewContainerRef);
  private authService = inject<JwtAuthService>(AUTH_SERVICE);
  private destroyRef = inject(DestroyRef);
  private isDesktop = inject(IS_DESKTOP);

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
      (!this._entry?.requireAuth || (this._entry.requireAuth && isAuth)) &&
      (this._entry?.browser == null && this._entry?.desktop == null) ||
      (this._entry?.browser && !this.isDesktop) ||
      (this._entry?.desktop && this.isDesktop)) {
      if (this.viewContainer.length === 0) {
        this.viewContainer.createEmbeddedView(this.templateRef);
      }
    } else {
      this.viewContainer.clear();
    }
  }
}
