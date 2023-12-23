import { Directive, ElementRef, inject, OnDestroy, OnInit, Renderer2 } from '@angular/core';
import { ELECTRON_API } from '@services/interfaces/electron-api.interface';
import { IS_DESKTOP } from '../../tokens';

@Directive({
  selector: '[externalLink]',
  standalone: true
})
export class ExternalLinkDirective implements OnInit, OnDestroy {

  private readonly isDesktop = inject(IS_DESKTOP);
  private readonly elementRef = inject(ElementRef);
  private readonly renderer = inject(Renderer2);
  private readonly electronApi = inject(ELECTRON_API, { optional: true });

  private desktopListen?: () => void;
  private browserListen?: () => void;


  ngOnInit() {
    if (this.isDesktop) {
      if (this.desktopListen) {
        this.desktopListen();
      }
      this.desktopListen = this.renderer.listen(this.elementRef.nativeElement, 'click', (event: MouseEvent) => {
        event.preventDefault();
        let target = event.target as HTMLElement;
        if (target.tagName !== 'A' && target.parentElement?.tagName === 'A') {
          target = target.parentElement;
        }
        const href = target.getAttribute('href');
        if (href) {
          this.electronApi?.actions.openExternalLink(href);
        }
      });
    } else {
      if (this.browserListen) {
        this.browserListen();
      }
      this.browserListen = this.renderer.listen(this.elementRef.nativeElement, 'click', (event: MouseEvent) => {
        const target = event.target as HTMLElement;
        target.setAttribute('target', '_blank');
      });
    }
  }

  ngOnDestroy() {
    if (this.desktopListen) {
      this.desktopListen();
    }
    if (this.browserListen) {
      this.browserListen();
    }
  }
}
