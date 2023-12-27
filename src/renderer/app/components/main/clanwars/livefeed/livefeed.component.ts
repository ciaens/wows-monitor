import { animate, style, transition, trigger } from '@angular/animations';
import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { LivefeedService } from '@services/livefeed.service';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { GeneralFilterComponent } from '../general-filter/general-filter.component';
import { LivefeedFilterComponent } from '../livefeed-filter/livefeed-filter.component';
import { MatchItemComponent } from '../match-item/match-item.component';

@Component({
  selector: 'app-livefeed',
  templateUrl: './livefeed.component.html',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CardModule,
    ButtonModule,
    TranslateModule,
    GeneralFilterComponent,
    AsyncPipe,
    MatchItemComponent,
    LivefeedFilterComponent
  ],
  providers: [LivefeedService],
  animations: [
    // nice stagger effect when showing existing elements
    trigger('items', [
      // cubic-bezier for a tiny bouncing feel
      transition(':enter', [
        style({ transform: 'scale(0.5)', opacity: 0 }),
        animate('1s cubic-bezier(.8,-0.6,0.2,1.5)',
          style({ transform: 'scale(1)', opacity: 1 }))
      ]),
      transition(':leave', [
        style({ transform: 'scale(1)', opacity: 1, height: '*' }),
        animate('1s cubic-bezier(.8,-0.6,0.2,1.5)',
          style({ transform: 'scale(0.5)', opacity: 0, height: '0px', margin: '0px' }))
      ])
    ]),
    trigger('showHideAnimation', [
      transition(':enter', [   // :enter is alias to 'void => *'
        style({ height: '0', opacity: 0 }),
        animate(300, style({ height: '*', opacity: 1 }))
      ]),
      transition(':leave', [   // :leave is alias to '* => void'
        animate(300, style({ height: 0, opacity: 0 }))
      ])
    ])
  ]
})
export class LivefeedComponent {

  protected readonly service = inject(LivefeedService);

}
