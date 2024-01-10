import { inject } from '@angular/core';
import { DeviceUuidService } from '@services/device-uuid.service';
import { ELECTRON_API } from '../interfaces/electron-api.interface';

export class ElectronDeviceUuidService implements DeviceUuidService {

  private readonly electronApi = inject(ELECTRON_API);
  private uuid?: string;

  async getUuid() {
    return this.uuid ??= await this.electronApi.invoke('getDeviceId');
  }
}
