import { marker } from '@biesbjerg/ngx-translate-extract-marker';

marker('uimessages.apiError.alreadyConnected.details');
marker('uimessages.apiError.wgError.details');
marker('uimessages.apiError.patreonAlreadyConnected.details');
marker('uimessages.apiError.patreonError.details');

export const messagingKeys = {
  copiedToClipboard: {
    summary: '',
    detail: marker('uimessages.copiedToClipboard.detail')
  },
  settingsSaved: {
    summary: '',
    detail: marker('uimessages.settingsSaved.detail')
  },
  restartForUpdate: {
    summary: '',
    detail: marker('uimessages.restartForUpdate.detail')
  },
  profileSaved: {
    summary: '',
    detail: marker('uimessages.profileSaved.detail')
  },
  deviceLoggedOut: {
    summary: '',
    detail: marker('uimessages.deviceLoggedOut.detail')
  },
  noServiceConnection: {
    summary: '',
    detail: marker('uimessages.noServiceConnection.detail')
  },
  hostConnected: {
    summary: '',
    detail: marker('uimessages.hostConnected.detail')
  },
  hostLost: {
    summary: '',
    detail: marker('uimessages.hostLost.detail')
  },
  noHostPaired: {
    summary: '',
    detail: marker('uimessages.noHostPaired.detail')
  },
  clientDisconnected: {
    summary: '',
    detail: marker('uimessages.clientDisconnected.detail')
  },
  clientConnected: {
    summary: '',
    detail: marker('uimessages.clientConnected.detail')
  },
  matchUpdated: {
    summary: '',
    detail: marker('uimessages.matchUpdated.detail')
  },
  apiError: {
    unknown: {
      summary: '',
      detail: marker('uimessages.apiError.unknown.detail')
    },
    error: (key: string) => ({
      summary: '',
      detail: `uimessages.${key}.detail`
    })
  },
  cwFeedUpdated: {
    summary: '',
    detail: marker('uimessages.cwFeedUpdated.detail')
  },
  screenshotSaved: {
    summary: '',
    detail: marker('uimessages.screenshotSaved.detail')
  },
  screenshotTaken: {
    summary: '',
    detail: marker('uimessages.screenshotTaken.detail')
  }
}
