import * as fs from 'fs';
import glob from 'glob';


const pathArg = process.argv[2];

const tsFiles = new glob.GlobSync('**/*.ts', { cwd: pathArg, realpath: true })?.found;

const replacements = [
  ['ChangelogService','ChangelogApiService'],
  ['ClansService','ClansApiService'],
  ['ConfigService','ConfigApiService'],
  ['DownloadsService','DownloadsApiService'],
  ['GameVersionService','GameVersionApiService'],
  ['IdentityService','IdentityApiService'],
  ['MatchHistoryService','MatchHistoryApiService'],
  ['ProfileService','ProfileApiService'],
  ['SignalRService','SignalRApiService'],
  ['StatsService','StatsApiService'],
  ['WebConnectService','WebConnectApiService'],
  ['changelog.service','changelog-api.service'],
  ['clans.service','clans-api.service'],
  ['config.service','config-api.service'],
  ['downloads.service','downloads-api.service'],
  ['game-version.service','game-version-api.service'],
  ['identity.service','identity-api.service'],
  ['match-history.service','match-history-api.service'],
  ['profile.service','profile-api.service'],
  ['signal-r.service','signal-r-api.service'],
  ['stats.service','stats-api.service'],
  ['web-connect.service','web-connect-api.service'],
  ['.changelogLatest','.latest'],
  ['.changelogIds','.ids'],
  ['.changelogList','.list'],
  ['.changelogDetail','.detail'],
  ['.clansAutocomplete','.autocomplete'],
  ['.clansResolveIds','.resolveIds'],
  ['.clansSeasons','.seasons'],
  ['.clansDetail','.detail'],
  ['.clansHistory','.history'],
  ['.configDefault','.default'],
  ['.configGet','.get'],
  ['.configSave','.save'],
  ['.downloadsLatest','.latest'],
  ['.downloadsPortable','.portable'],
  ['.gameVersionGet','.get'],
  ['.identityLogin','.login'],
  ['.identityConnectWithWargaming','.connectWithWargaming'],
  ['.identityLoginPatreon','.loginPatreon'],
  ['.identityLoginWithPatreon','.loginWithPatreon'],
  ['.identityRefreshToken','.refreshToken'],
  ['.identityLogout','.logout'],
  ['.identityUserInfo','.userInfo'],
  ['.matchHistoryList','.list'],
  ['.matchHistoryExport','.export'],
  ['.matchHistoryDetail','.detail'],
  ['.matchHistoryMaps','.maps'],
  ['.matchHistoryShips','.ships'],
  ['.profileGet','.get'],
  ['.profileSetPublic','.setPublic'],
  ['.profileSetPrimary','.setPrimary'],
  ['.profileSetSyncSettings','.setSyncSettings'],
  ['.profileDeleteWgAccount','.deleteWgAccount'],
  ['.profileDeletePatreonAccount','.deletePatreonAccount'],
  ['.signalRDummy','.dummy'],
  ['.statsTest','.test'],
  ['.statsSendStats','.sendStats'],
  ['.statsRefreshStats','.refreshStats'],
  ['.webConnectToken','.token'],
  ['.webConnectTokenImage','.tokenImage'],
  ['@generated/models/region','@generated/enums/region'],
  ['@generated/models/match-history-export-mode','@generated/enums/match-history-export-mode'],
  ['@generated/models/clan-league','@generated/enums/clan-league'],
  ['@generated/models/rating-team','@generated/enums/rating-team'],
  ['@generated/models/layout-mode','@generated/enums/layout-mode'],
  ['@generated/models/player-backgrounds','@generated/enums/player-backgrounds'],
  ['@generated/models/player-backgrounds-mode','@generated/enums/player-backgrounds-mode'],
  ['@generated/models/font-size','@generated/enums/font-size'],
  ['@generated/models/team-winrate','@generated/enums/team-winrate'],
  ['@generated/models/stat-type','@generated/enums/stat-type'],
  ['@generated/models/patreon-tier','@generated/enums/patreon-tier'],
  ['@generated/models/match-group','@generated/enums/match-group'],
  ['@generated/models/relation','@generated/enums/relation'],
  ['@generated/models/wows-numbers-color','@generated/enums/wows-numbers-color'],
  ['@generated/models/ship-tier','@generated/enums/ship-tier'],
  ['@generated/models/ship-type','@generated/enums/ship-type'],
  ['@generated/models/gateway-status','@generated/enums/gateway-status'],
]

for (let file of tsFiles) {
  let fileContent = fs.readFileSync(file, { encoding: 'utf-8' });
  for (let replacement of replacements) {
    fileContent = fileContent.replaceAll(replacement[0], replacement[1]);
  }
  fs.writeFileSync(file, fileContent, { encoding: 'utf-8' });
  console.log('Written', file);
}
