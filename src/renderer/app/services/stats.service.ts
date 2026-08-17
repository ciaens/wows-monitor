import { inject, Injectable } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatchGroup } from '@generated/enums/match-group';
import { Relation } from '@generated/enums/relation';
import { ArenaInfo } from '@generated/models/arena-info';
import { GatewayStatus } from '@models/gateway-status';
import { GatewayService } from '@services/gateway.service';
import { SettingsService } from '@services/settings.service';
import { filterNotNull } from '@stewie/framework/common';
import { BehaviorSubject, firstValueFrom, interval, pairwise, Subject, Subscription } from 'rxjs';
import { debounceTime, map } from 'rxjs/operators';
import { StatsApiService } from '../generated/services';
import { GatewayTokenService } from './gateway-token.service';
import { ELECTRON_API } from './interfaces/electron-api.interface';
import { injectLogger } from './interfaces/logger';

@Injectable()
export class StatsService {

  private readonly gateway = inject(GatewayService);
  private readonly settingsService = inject(SettingsService);
  private readonly gatewayTokenService = inject(GatewayTokenService);
  private readonly statsApi = inject(StatsApiService);
  private readonly electronApi = inject(ELECTRON_API);
  private readonly logger = injectLogger('StatsService');

  private lastInfo?: ArenaInfo;
  private lastHash?: string;
  private readonly refreshTimeoutSubject = new BehaviorSubject(31);
  private refreshSubscription?: Subscription;
  private readonly resendStateThrottleSubject = new Subject<any>();
  private readonly sendStatsThrottleSubject = new Subject<{ info: ArenaInfo, force: boolean }>();

  readonly refreshTimeout$ = this.refreshTimeoutSubject.pipe(map(x => x > 30 ? -1 : 30 - x));

  constructor() {
    this.resendStateThrottleSubject.pipe(debounceTime(1000))
      .subscribe(() => this.resendStateInternal());

    this.sendStatsThrottleSubject.pipe(debounceTime(300))
      .subscribe(({ info, force }) => this.sendStatsInternal(info, force));

    this.gateway.gatewayStatus$.pipe(pairwise()).subscribe(async ([prev, next]) => {
      if ((prev === GatewayStatus.Reconnecting || prev === GatewayStatus.Disconnected)
        && next === GatewayStatus.Connected) {
        const info = await firstValueFrom(this.gateway.match$);
        if (!info) {
          this.resendState();
        }
      }
    });

    this.settingsService.form.forcePVP.valueChanges.pipe(takeUntilDestroyed())
      .subscribe(() => this.resendState());

    this.electronApi.events.infoFileUpdated.subscribe(info => {
      this.logger.trace({ gatewayStatus: this.gateway.gatewayStatus() }, 'New temp file event triggered');
      if (this.gateway.gatewayStatus() !== GatewayStatus.Connected)
        return;

      this.sendStats(info);
    });
  }

  async refreshStats() {
    if (this.refreshSubscription && this.refreshTimeoutSubject.value < 30)
      return;

    this.refreshSubscription?.unsubscribe();
    this.refreshSubscription = interval(1000).subscribe(x => this.refreshTimeoutSubject.next(x));

    const match = await firstValueFrom(this.gateway.match$.pipe(filterNotNull()));
    const name = match.friendly.find(v => v.relation === Relation.Self)?.name;
    const token = await this.gatewayTokenService.getToken();
    await firstValueFrom(this.statsApi.refreshStats({
      matchId: match.id,
      token: token,
      accountName: name!
    }));
  }

  async resendState() {
    this.resendStateThrottleSubject.next(null);
  }

  private async resendStateInternal() {
    if (!this.lastInfo)
      return;

    this.sendStats(this.lastInfo, true);
  }

  private sendStats(info: ArenaInfo, force = false) {
    this.sendStatsThrottleSubject.next({ info, force });
  }

  private async sendStatsInternal(info: ArenaInfo, force = false): Promise<any> {
    this.lastInfo = { ...info };

    const hash = this.createHash(info);

    this.logger.trace({ lastHash: this.lastHash, hash, force }, 'Triggered sending stats to api');

    if (!force && hash === this.lastHash) {
      return;
    }

    this.lastHash = hash;
    if (this.settingsService.form.forcePVP.value) {
      info.useMatchGroup = MatchGroup.Pvp;
    }

    info.token = await this.gatewayTokenService.getToken();

    await firstValueFrom(this.statsApi.sendStats({ body: info }));
  }

  private createHash(info: ArenaInfo): string {
    return info.vehicles
      .filter(v => v.relation !== Relation.Self)
      .map(v => v.name)
      .sort().join();
  }
}
