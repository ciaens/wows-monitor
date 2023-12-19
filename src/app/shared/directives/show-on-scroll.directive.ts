import { ChangeDetectorRef, DestroyRef, Directive, Input, OnDestroy, OnInit, TemplateRef, ViewContainerRef } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Subscription } from 'rxjs';
import { ScrollService } from '@services/scroll.service';

@Directive({
  selector: '[showOnScroll]'
})
export class ShowOnScrollDirective implements OnInit {

  private scrollTop?: number;

  @Input()
  set showOnScroll(value: number) {
    this.scrollTop = value;
  }

  constructor(
    private templateRef: TemplateRef<any>,
    private viewContainer: ViewContainerRef,
    private scrollService: ScrollService,
    private destroyRef: DestroyRef,
    private cd: ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.scrollService.$onScroll.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(scrollTop => {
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
