import { inject, Injectable, Injector, runInInjectionContext } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { AppConfigForm } from '@generated/forms/app-config.form';
import { AppConfig } from '@generated/models/app-config';
import { MonitorConfig } from '@generated/models/monitor-config';
import { ConfigApiService } from '@generated/services/config-api.service';
import { TranslocoService } from '@jsverse/transloco';
import { JwtAuthService } from '@services/jwt-auth.service';
import { AUTH_SERVICE, filterNotNull, MESSAGING } from '@stewie/framework/common';
import { DynamicDialogService, StDatePipe } from '@shared/framework-compat';
import { BehaviorSubject, firstValueFrom, interval, merge, Subject } from 'rxjs';
import { debounceTime, map, shareReplay, skipWhile, startWith, switchMap } from 'rxjs/operators';
import { messagingKeys } from '../messaging-keys';

@Injectable()
export class SettingsService {

  private _form?: AppConfigForm;

  get form() {
    return this._form!;
  }

  private initialized = false;

  private readonly formSubject = new BehaviorSubject<AppConfigForm | null>(null);
  private readonly quickSwitchEnabledSubject = new BehaviorSubject<boolean>(false);
  private readonly settingsSavedSubject = new Subject<void>();
  private readonly settingsUpdatedFromGatewaySubject = new Subject<AppConfig>();

  readonly form$ = this.formSubject.asObservable();
  readonly quickSwitchEnabled$ = this.quickSwitchEnabledSubject.asObservable();
  readonly settingsSaved$ = this.settingsSavedSubject.asObservable();
  private readonly monitorConfig$ = this.form$.pipe(filterNotNull(), switchMap(f => f.monitorConfig.$.value));
  readonly monitorConfig = toSignal(merge(this.settingsUpdatedFromGatewaySubject.pipe(map(c => c.monitorConfig)), this.monitorConfig$)
    .pipe(
      map((config) => {
        return { ...config } as MonitorConfig;
      }),
      shareReplay(1)
    )
  );

  private readonly messaging = inject(MESSAGING);
  private readonly configApi = inject(ConfigApiService);
  private readonly authService = inject<JwtAuthService>(AUTH_SERVICE);
  private readonly dynamicDialog = inject(DynamicDialogService);
  private readonly translate = inject(TranslocoService);
  private readonly injector = inject(Injector);
  private readonly datePipe = new StDatePipe();

  async loadConfig() {
    let localConfig: AppConfig | undefined;
    let remoteConfig: AppConfig | undefined;
    let useConfig: AppConfig;
    let differs = false;

    const configItem = localStorage.getItem('config');
    if (!configItem) {
      throw new Error('No config found');
    }
    localConfig = JSON.parse(configItem) as AppConfig;

    if (this.authService.userInfo()?.syncSettings && this.authService.isAuthenticated()) {
      remoteConfig = await firstValueFrom(this.configApi.get());
    }

    if (remoteConfig?.lastSave != null && new Date(remoteConfig.lastSave).getTime() != new Date(localConfig.lastSave!).getTime()) {
      // lastSave difference
      const dialogResult = await this.dynamicDialog.open({
        config: {
          header: this.translate.translate('settings.remoteConfig.header'),
          closable: false,
          modal: true
        },
        content: this.translate.translate('settings.remoteConfig.content'),
        buttons: [
          {
            id: 'local',
            icon: 'pi pi-desktop',
            class: 'mr-2',
            label: (await firstValueFrom(this.datePipe.transform(new Date(localConfig.lastSave!), 'medium-s')!))!
          },
          {
            id: 'remote',
            icon: 'pi pi-cloud',
            label: (await firstValueFrom(this.datePipe.transform(new Date(remoteConfig.lastSave), 'medium-s')!))!
          }
        ]
      }).toPromise();
      differs = true;
      useConfig = dialogResult === 'local' ? localConfig : remoteConfig;
    } else {
      useConfig = localConfig;
    }

    return { useConfig, differs };
  }

  async initialize(): Promise<boolean> {

    try {
      const { useConfig, differs } = await this.loadConfig();
      this.initForm(useConfig);
      if (differs) {
        await this.save();
      }
      this.initialized = true;
      return true;
    } catch {
      const config = await firstValueFrom(this.configApi.default());
      this.initForm(config);
      this.initialized = true;
      return true;
    }
  }

  private initForm(config: AppConfig) {
    this._form = runInInjectionContext(this.injector, () => new AppConfigForm(config));
    this.formSubject.next(this._form);

    this._form.monitorConfig.valueChanges.pipe(debounceTime(300)).subscribe(() => {
      this.messaging.success(messagingKeys.settingsSaved);
    });

    this._form.valueChanges.pipe(debounceTime(300),
      switchMap(() => this.save()))
      .subscribe();

    this._form.monitorConfig.valueChanges.pipe(startWith(this._form.monitorConfig.value), debounceTime(300)).subscribe(value => {
      if (value.playerBackgroundsModeQuickSwitch || value.playerBackgroundsQuickSwitch
        || value.teamWinrateQuickSwitch || value.layoutModeQuickSwitch)
        this.quickSwitchEnabledSubject.next(true);
      else
        this.quickSwitchEnabledSubject.next(false);
    });
  }

  async save(fromGateway: boolean = false, fromAuth = false): Promise<any> {
    if(!this._form)
      return;

    if(!fromGateway) {
      if (this.authService.isAuthenticated()) {
        const lastSave = await firstValueFrom(this.configApi.save({ body: this._form.getRawValue()! }));
        this._form.lastSave.setValue(new Date(lastSave), { emitEvent: false });
      } else {
        this._form.lastSave.setValue(new Date().toJSON(), { emitEvent: false });
      }
    }


    localStorage.setItem('config', JSON.stringify(this._form.getRawValue()));

    if (fromGateway) {
      this.settingsUpdatedFromGatewaySubject.next(this._form.getRawValue());
    }

    if (!fromGateway && !fromAuth) {
      this.settingsSavedSubject.next();
    }
  }

  async waitForInitialized() {
    if (this.initialized) {
      return true;
    }
    await firstValueFrom(interval(300).pipe(
      skipWhile(() => !this.initialized)));
    return true;
  }

  async reset() {
    const config = await firstValueFrom(this.configApi.default());
    this.form.reset(config);
  }
}
