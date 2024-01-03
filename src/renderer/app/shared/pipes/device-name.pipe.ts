import { Pipe, PipeTransform } from '@angular/core';
import { DeviceUUID } from 'device-uuid';

@Pipe({
  name: 'deviceName',
  standalone: true
})
export class DeviceNamePipe implements PipeTransform {

  private static uuid = new DeviceUUID();

  transform(value: string) {
    const ua = DeviceNamePipe.uuid.parse(value);
    if (ua.source.includes('Electron')) {
      return 'Desktop App';
    }
    return `${ua.browser} ${ua.version}`;
  }

}
