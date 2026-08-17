import { AfterViewInit, ChangeDetectorRef, DestroyRef, Directive, inject, Input, TemplateRef, ViewContainerRef } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { DeviceType, ResizeService } from '@stewie/framework/common';

/**
 * Ported from @stewie/framework 17.0.20 `*showOn` (removed in 22), on top of the 22 ResizeService.
 * `*showOn="'tablet'"` renders when viewport >= tablet; `lower: true` reverses (<= device).
 */
@Directive({ selector: '[showOn]', standalone: true })
export class ShowOnDirective implements AfterViewInit {

  private deviceType!: DeviceType;
  private reversed = false;
  private elseTemplate: TemplateRef<any> | null = null;

  private readonly templateRef = inject(TemplateRef<any>);
  private readonly viewContainer = inject(ViewContainerRef);
  private readonly resizeService = inject(ResizeService);
  private readonly cd = inject(ChangeDetectorRef);
  private readonly destroyRef = inject(DestroyRef);

  @Input({ required: true })
  set showOn(value: DeviceType) {
    this.deviceType = value;
  }

  @Input()
  set showOnLower(value: boolean) {
    this.reversed = value;
  }

  @Input()
  set showOnElse(templateRef: TemplateRef<any> | null) {
    this.elseTemplate = templateRef;
  }

  ngAfterViewInit() {
    this.resizeService.getMatchesDeviceListener(this.deviceType, this.reversed)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(matches => this.createView(matches));
  }

  private createView(matches: boolean) {
    this.viewContainer.clear();
    if (matches) {
      this.viewContainer.createEmbeddedView(this.templateRef);
    } else if (this.elseTemplate) {
      this.viewContainer.createEmbeddedView(this.elseTemplate);
    }
    this.cd.detectChanges();
  }
}
