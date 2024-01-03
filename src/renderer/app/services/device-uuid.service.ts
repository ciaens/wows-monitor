import { ClassProvider, InjectionToken, Type } from '@angular/core';

export const DEVICE_UUID_SERVICE = new InjectionToken<DeviceUuidService>('DEVICE_UUID_SERVICE');

export function provideDeviceUuidService(type: Type<DeviceUuidService>): ClassProvider {
  return { provide: DEVICE_UUID_SERVICE, useClass: type };
}

export interface DeviceUuidService {
  getUuid(): Promise<string>;
}
