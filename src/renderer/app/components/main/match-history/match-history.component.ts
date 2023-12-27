import { Component, computed, Inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { faChevronUp, faUserLock } from '@fortawesome/free-solid-svg-icons';
import { MatchGroup, MatchHistoryExportMode, PatreonTier, Region } from '@generated/enums';
import { SelectItem } from '@generated/models/select-item';
import { MatchHistoryApiService } from '@generated/services/match-history-api.service';
import { TranslateService } from '@ngx-translate/core';
import { JwtAuthService } from '@services/jwt-auth.service';
import { MatchHistoryListService } from '@services/match-history-list.service';
import { ScrollService } from '@services/scroll.service';
import { AUTH_SERVICE, getEnumSelectItems } from '@stewie/framework';
import { MenuItem } from 'primeng/api';
import { map } from 'rxjs/operators';

@Component({
  templateUrl: './match-history.component.html'
})
export class MatchHistoryComponent {

  faLock = faUserLock;
  faChevronUp = faChevronUp;

  maps = this.route.data.pipe(map(d => d['maps'] as SelectItem[]));
  ships = this.route.data.pipe(map(d => d['ships'] as SelectItem[]));

  // TODO
  matchGroups = getEnumSelectItems(() => MatchGroup);
  regions = getEnumSelectItems(() => Region);

  protected readonly canExport = computed(() => this.authService.userInfo()?.patreonTier == PatreonTier.Tier2);
  downloading = signal(false);

  constructor(private route: ActivatedRoute, public listService: MatchHistoryListService,
              @Inject(AUTH_SERVICE) private authService: JwtAuthService,
              private matchHistoryService: MatchHistoryApiService,
              private translate: TranslateService,
              public scrollService: ScrollService) {
  }

  exportItems: MenuItem[] = [{
    label: this.translate.instant('matchHistory.exportJsonZip'),
    command: () => this.export(MatchHistoryExportMode.JsonSeparate)
  }];

  export(exportMode: MatchHistoryExportMode = MatchHistoryExportMode.JsonCompiled) {
    this.downloading = true;
    this.matchHistoryService.export$Response({ exportMode: exportMode, body: this.listService.form.value })
      .subscribe(x => {
        (window as any)['saveAs'](x.body, this.getFileName(x.headers.get('content-disposition')!));
      }, error => {
      }, () => this.downloading = false);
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
