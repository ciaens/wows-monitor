import { Directive, inject, OnInit, TemplateRef, ViewContainerRef } from '@angular/core';
import { IS_DESKTOP } from '../../tokens';

@Directive({
  selector: '[isBrowser]',
  standalone: true
})
export class IsBrowserDirective implements OnInit {

  private templateRef = inject(TemplateRef<any>);
  private viewContainerRef = inject(ViewContainerRef);
  private isDesktop = inject(IS_DESKTOP);

  ngOnInit() {
    if (!this.isDesktop) {
      if (this.viewContainerRef.length === 0) {
        this.viewContainerRef.createEmbeddedView(this.templateRef);
      }
    } else {
      this.viewContainerRef.clear();
    }
  }
}
