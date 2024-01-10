import { DeviceUuidService } from '@services/device-uuid.service';
import * as deviceUuid from 'device-uuid';

export class BrowserDeviceUuidService implements DeviceUuidService {

  private static readonly uuidAgent = new deviceUuid.DeviceUUID().parse();
  private uuid?: string;
  async getUuid() {
    if(this.uuid)
      return this.uuid;

    const uuid = BrowserDeviceUuidService.uuidAgent;
    const dua = [
      uuid.language,
      uuid.platform,
      uuid.geoIp,
      uuid.os,
      uuid.cpuCores,
      uuid.isAuthoritative,
      uuid.silkAccelerated,
      uuid.isKindleFire,
      uuid.isDesktop,
      uuid.isMobile,
      uuid.isTablet,
      uuid.isWindows,
      uuid.isLinux,
      uuid.isLinux64,
      uuid.isMac,
      uuid.isiPad,
      uuid.isiPhone,
      uuid.isiPod,
      uuid.isSmartTV,
      uuid.pixelDepth,
      uuid.isTouchScreen
    ];
    return this.uuid = this.toGuid(uuid.hashMD5(dua.join(':')));
  }

  private toGuid(md5Hash: string){
      return (
        md5Hash.substring(0, 8) +
        '-' +
        md5Hash.substring(8, 12) +
        '-' +
        md5Hash.substring(12, 16) +
        '-' +
        md5Hash.substring(16, 20) +
        '-' +
        md5Hash.substring(20)
      ).toLowerCase();
  }
}
