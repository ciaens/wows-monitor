import { ChangeDetectionStrategy, Component, inject, Injectable } from '@angular/core';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { BypassHtmlPipe } from '@stewie/framework/common';
import { ButtonModule } from 'primeng/button';
import { DialogService, DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { Observable, Subject } from 'rxjs';
import { first } from 'rxjs/operators';

/**
 * Ported from @stewie/framework 17.0.20 `DynamicDialogService` + `DynamicDialogTemplateComponent`
 * (22 replaced them by DIALOG_SERVICE/StDialog without a PrimeNG button implementation).
 * Opens a PrimeNG dynamic dialog with text content and a row of buttons; resolves with the clicked button id.
 */
export interface DynamicDialogButton<TId extends string = string> {
  id: TId;
  label?: string | null;
  icon?: string | null;
  class?: string | null;
  iconPos?: 'left' | 'right' | 'top' | 'bottom' | null;
  severity?: 'success' | 'info' | 'warn' | 'danger' | 'help' | 'primary' | 'secondary' | 'contrast' | null;
  rounded?: boolean | null;
  raised?: boolean | null;
  outlined?: boolean | null;
  plain?: boolean | null;
  text?: boolean | null;
}

export interface DynamicDialog<TId extends string = string> {
  config: DynamicDialogConfig;
  content?: string | null;
  contentHtml?: string | null;
  translate?: boolean;
  contentInterpolationParams?: any;
  headerInterpolationParams?: any;
  buttons?: DynamicDialogButton<TId>[];
}

@Component({
  standalone: true,
  imports: [TranslocoPipe, BypassHtmlPipe, ButtonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (data.contentHtml) {
      <div [innerHTML]="(data.translate ? (data.contentHtml | transloco) : data.contentHtml) | bypassHtml"></div>
    } @else {
      @if (data.translate) {
        <p>{{ data.content! | transloco:data.contentInterpolationParams }}</p>
      } @else {
        <p>{{ data.content }}</p>
      }
    }
    @if (data.buttons) {
      <div class="flex justify-content-end">
        @for (button of data.buttons; track button.id) {
          <p-button
            [rounded]="button.rounded!"
            [raised]="button.raised!"
            [outlined]="button.outlined!"
            [severity]="button.severity!"
            [plain]="button.plain!"
            [text]="button.text!"
            [styleClass]="button.class!"
            [icon]="button.icon!"
            [iconPos]="button.iconPos ?? 'left'"
            (click)="click(button.id)"
            [label]="data.translate ? (button.label! | transloco) : button.label!"></p-button>
        }
      </div>
    }
  `
})
export class DynamicDialogTemplateComponent {
  private readonly ref = inject(DynamicDialogRef);
  protected readonly data: DynamicDialog & { subject?: Subject<string | null> } = inject(DynamicDialogConfig).data;
  private buttonClicked = false;

  constructor() {
    this.ref.onClose.subscribe(() => {
      if (!this.buttonClicked)
        this.data.subject?.next(null);
    });
  }

  click(id: string) {
    this.buttonClicked = true;
    this.data.subject?.next(id);
    this.ref.close();
  }
}

@Injectable()
export class DynamicDialogService {
  private readonly translate = inject(TranslocoService);
  private readonly dialogService = inject(DialogService);

  open<TId extends string = string>(dialog: DynamicDialog<TId>): Observable<TId | null> {
    const dialogSubject = new Subject<TId | null>();
    dialog.config.data = { ...dialog, subject: dialogSubject };
    if (!dialog.config.showHeader) {
      dialog.config.styleClass = dialog.config.styleClass ? dialog.config.styleClass + ' p-dialog-without-header' : 'p-dialog-without-header';
    } else if (dialog.translate && dialog.config.header) {
      dialog.config.header = this.translate.translate(dialog.config.header, dialog.headerInterpolationParams);
    }
    this.dialogService.open(DynamicDialogTemplateComponent, dialog.config);
    return dialogSubject.pipe(first());
  }
}
