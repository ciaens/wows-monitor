import { Directive, inject, OnInit, TemplateRef, ViewContainerRef } from '@angular/core';
import { IS_WINDOWS } from '../../tokens';

@Directive({
  selector: '[isWindows]',
  standalone: true
})
export class IsWindowsDirective implements OnInit {

  private templateRef = inject(TemplateRef<any>);
  private viewContainerRef = inject(ViewContainerRef);
  private isWindows = inject(IS_WINDOWS, { optional: true });

  ngOnInit() {
    if (this.isWindows) {
      if (this.viewContainerRef.length === 0) {
        this.viewContainerRef.createEmbeddedView(this.templateRef);
      }
    } else {
      this.viewContainerRef.clear();
    }
  }
}
