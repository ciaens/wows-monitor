import { Directive, inject, Input } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { injectChangeDetectorRef, injectTemplateRef, injectViewContainerRef } from '@stewie/framework/common';
import { ScrollService } from '@shared/framework-compat';
import { debounceTime } from 'rxjs/operators';

@Directive({
  selector: '[showOnScroll]',
  standalone: true
})
export class ShowOnScrollDirective {

  private readonly scrollService = inject(ScrollService);
  private readonly viewContainer = injectViewContainerRef();
  private readonly templateRef = injectTemplateRef();
  private readonly cd = injectChangeDetectorRef();

  private scrollTop?: number;

  @Input()
  set showOnScroll(value: number) {
    this.scrollTop = value;
  }

  constructor() {
    this.scrollService.scrollListener$.pipe(takeUntilDestroyed(), debounceTime(150)).subscribe(scrollTop => {
      if (scrollTop > this.scrollTop!) {
        if (this.viewContainer.length === 0) {
          this.viewContainer.createEmbeddedView(this.templateRef);
          this.cd.detectChanges();
        }
      } else if (this.viewContainer.length > 0) {
        this.viewContainer.clear();
      }
    });
  }
}
