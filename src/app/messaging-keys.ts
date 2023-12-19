import { marker } from '@biesbjerg/ngx-translate-extract-marker';

export const messagingKeys = {
  settingsSaved: {
    summary: marker('uimessages.settingsSaved.summary'),
    detail: marker('uimessages.settingsSaved.detail')
  },
  restartForUpdate: {
    summary: marker('uimessages.restartForUpdate.summary'),
    detail: marker('uimessages.restartForUpdate.detail')
  },
  profileSaved: {
    summary: marker('uimessages.profileSaved.summary'),
    detail: marker('uimessages.profileSaved.detail')
  },
  deviceLoggedOut: {
    summary: marker('uimessages.deviceLoggedOut.summary'),
    detail: marker('uimessages.deviceLoggedOut.detail')
  },
  noServiceConnection: {
    summary: marker('uimessages.noServiceConnection.summary'),
    detail: marker('uimessages.noServiceConnection.detail')
  },
  hostConnected: {
    summary: marker('uimessages.hostConnected.summary'),
    detail: marker('uimessages.hostConnected.detail')
  },
  hostLost: {
    summary: marker('uimessages.hostLost.summary'),
    detail: marker('uimessages.hostLost.detail')
  },
  noHostPaired: {
    summary: marker('uimessages.noHostPaired.summary'),
    detail: marker('uimessages.noHostPaired.detail')
  },
  clientDisconnected: {
    summary: marker('uimessages.clientDisconnected.summary'),
    detail: marker('uimessages.clientDisconnected.detail')
  },
  clientConnected: {
    summary: marker('uimessages.clientConnected.summary'),
    detail: marker('uimessages.clientConnected.detail')
  },
  matchUpdated: {
    summary: marker('uimessages.matchUpdated.summary'),
    detail: marker('uimessages.matchUpdated.detail')
  },
  apiError: {
    unknown: {
      summary: marker('uimessages.apiError.unknown.summary'),
      detail: marker('uimessages.apiError.unknown.detail')
    },
    error: (key: string) => ({
      summary: `uimessages.${key}.summary`,
      detail: `uimessages.${key}.detail`
    })
  },
  cwFeedUpdated: {
    summary: marker('uimessages.cwFeedUpdated.summary'),
    detail: marker('uimessages.cwFeedUpdated.detail')
  },
  screenshotSaved: {
    summary: marker('uimessages.screenshotSaved.summary'),
    detail: marker('uimessages.screenshotSaved.detail')
  },
  screenshotTaken: {
    summary: marker('uimessages.screenshotTaken.summary'),
    detail: marker('uimessages.screenshotTaken.detail')
  }
}
