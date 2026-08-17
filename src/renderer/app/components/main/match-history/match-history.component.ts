import { AsyncPipe, JsonPipe, NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ReactiveFormsModule } from '@angular/forms';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faChevronUp, faUserLock } from '@fortawesome/free-solid-svg-icons';
import { MatchGroup, MatchHistoryExportMode, PatreonTier, Region } from '@generated/enums';
import { SelectItem } from '@generated/models/select-item';
import { MatchGroupPipe } from '@generated/pipes/match-group-pipe';
import { RegionPipe } from '@generated/pipes/region-pipe';
import { MatchHistoryApiService } from '@generated/services/match-history-api.service';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { JwtAuthService } from '@services/jwt-auth.service';
import { MatchHistoryListService } from '@services/match-history-list.service';
import { ShowOnScrollDirective } from '@shared/directives/show-on-scroll.directive';
import { AUTH_SERVICE } from '@stewie/framework/common';
import { getEnumSelectItems, getEnumValueSelectItems, ScrollService, StDatePipe } from '@shared/framework-compat';
import { MenuItem } from 'primeng/api';
import { DatePickerModule } from 'primeng/datepicker';
import { RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { SelectModule } from 'primeng/select';
import { MultiSelectModule } from 'primeng/multiselect';
import { PaginatorModule } from 'primeng/paginator';
import { SkeletonModule } from 'primeng/skeleton';
import { SplitButtonModule } from 'primeng/splitbutton';
import { TooltipModule } from 'primeng/tooltip';
import { firstValueFrom } from 'rxjs';
import { getRouteData } from '../../../rxjs-helpers';
import { MatchItemComponent } from '../clanwars/match-item/match-item.component';

@Component({
  templateUrl: './match-history.component.html',
  standalone: true,
  imports: [
    DatePickerModule,
    TranslocoPipe,
    ReactiveFormsModule,
    SelectModule,
    RegionPipe,
    MultiSelectModule,
    AsyncPipe,
    CardModule,
    MatchGroupPipe,
    TooltipModule,
    SplitButtonModule,
    PaginatorModule,
    ShowOnScrollDirective,
    NgTemplateOutlet,
    SkeletonModule,
    ButtonModule,
    RouterLink,
    MatchItemComponent,
    FaIconComponent,
    StDatePipe,
    JsonPipe
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MatchHistoryComponent {

  private readonly authService = inject<JwtAuthService>(AUTH_SERVICE);
  private readonly translate = inject(TranslocoService);
  private readonly matchHistoryApi = inject(MatchHistoryApiService);
  protected readonly listService = inject(MatchHistoryListService);
  protected readonly scrollService = inject(ScrollService);

  protected readonly faLock = faUserLock;
  protected readonly faChevronUp = faChevronUp;

  protected readonly maps = toSignal(this.matchHistoryApi.maps());
  protected readonly ships = toSignal(this.matchHistoryApi.ships());

  protected readonly matchGroups = getEnumValueSelectItems(() => MatchGroup);
  protected readonly regions = getEnumValueSelectItems(() => Region);

  protected readonly canExport = computed(() => this.authService.userInfo()?.patreonTier == PatreonTier.Tier2);
  protected readonly downloading = signal(false);

  protected readonly exportItems: MenuItem[] = [{
    label: this.translate.translate('matchHistory.exportJsonZip'),
    command: () => this.export(MatchHistoryExportMode.JsonSeparate)
  }];

  constructor() {
    this.listService.reload();
  }

  async export(exportMode: MatchHistoryExportMode = MatchHistoryExportMode.JsonCompiled) {
    this.downloading.set(true);

    try {
      const response =
        await firstValueFrom(this.matchHistoryApi.export$Response({ exportMode: exportMode, body: this.listService.form.value }));
      (window as any)['saveAs'](response.body, this.getFileName(response.headers.get('content-disposition')!));
    } catch (e) {
      throw e;
    } finally {
      this.downloading.set(false);
    }
  }

  private getFileName(header: string) {
    let filename = '';
    const filenameRegex = /filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/;
    const matches = filenameRegex.exec(header);
    if (matches != null && matches[1]) {
      filename = matches[1].replace(/['"]/g, '');
    }
    return filename;
  }
}
