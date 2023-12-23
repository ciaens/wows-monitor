import { marker } from '@biesbjerg/ngx-translate-extract-marker';
import { FontSize } from '@generated/enums/font-size';
import { LayoutMode } from '@generated/enums/layout-mode';
import { PlayerBackgrounds } from '@generated/enums/player-backgrounds';
import { PlayerBackgroundsMode } from '@generated/enums/player-backgrounds-mode';
import { StatType } from '@generated/enums/stat-type';
import { TeamWinrate } from '@generated/enums/team-winrate';
import { SelectItem } from 'primeng/api';

export const fontSizeOptions: SelectItem[] = [
  {
    label: marker('settings.appearance.fontsize.items.small'),
    value: FontSize.Small
  },
  {
    label: marker('settings.appearance.fontsize.items.normal'),
    value: FontSize.Normal
  },
  {
    label: marker('settings.appearance.fontsize.items.big'),
    value: FontSize.Big
  } //,
  // {
  //   label: marker('settings.appearance.fontsize.items.huge'),
  //   value: FontSize.Huge
  // }
];

export const layoutModeOptions: SelectItem[] = [
  {
    label: marker('settings.appearance.layoutMode.items.normal'),
    value: LayoutMode.Normal
  },
  {
    label: marker('settings.appearance.layoutMode.items.compact'),
    value: LayoutMode.Compact
  },
  {
    label: marker('settings.appearance.layoutMode.items.legacy'),
    value: LayoutMode.Legacy
  }
];

export const playerBackgroundsOptions: SelectItem[] = [
  {
    label: marker('settings.appearance.playerBackgrounds.items.pr'),
    value: PlayerBackgrounds.Pr
  },
  {
    label: marker('settings.appearance.playerBackgrounds.items.wr'),
    value: PlayerBackgrounds.Wr
  },
  {
    label: marker('settings.appearance.playerBackgrounds.items.accwr'),
    value: PlayerBackgrounds.AccWr
  },
  {
    label: marker('settings.appearance.playerBackgrounds.items.avgDmg'),
    value: PlayerBackgrounds.AvgDmg
  }
];

export const playerBackgroundsModeOptions: SelectItem[] = [
  {
    label: marker('settings.appearance.playerBackgroundsMode.items.disabled'),
    value: PlayerBackgroundsMode.Disabled
  },
  {
    label: marker('settings.appearance.playerBackgroundsMode.items.background'),
    value: PlayerBackgroundsMode.Background
  },
  {
    label: marker('settings.appearance.playerBackgroundsMode.items.border'),
    value: PlayerBackgroundsMode.Border
  }
];

export const teamWinrateOptions: SelectItem[] = [
  {
    label: marker('settings.appearance.teamWinrate.items.average'),
    value: TeamWinrate.Average
  },
  {
    label: marker('settings.appearance.teamWinrate.items.weighted'),
    value: TeamWinrate.Weighted
  },
  {
    label: marker('settings.appearance.teamWinrate.items.median'),
    value: TeamWinrate.Median
  }
];

// AccWr = 1,
// AccBattles = 2,
// AccWins = 3,
// Wr = 8,
// Battles = 9,
// Wins = 10,
// AvgXp = 11,
// AvgDamage = 12,
// AvgFrags = 13,
// Pr = 14

export const soloStatsOptions: SelectItem[] = [
  {
    label: marker('settings.appearance.soloStats.items.accWr'),
    value: StatType.AccWr
  },
  {
    label: marker('settings.appearance.soloStats.items.accBattles'),
    value: StatType.AccBattles
  },
  // {
  //   label: marker('settings.appearance.soloStats.items.accWins'),
  //   value: StatType.AccWins
  // },
  {
    label: marker('settings.appearance.soloStats.items.wr'),
    value: StatType.Wr
  },
  {
    label: marker('settings.appearance.soloStats.items.battles'),
    value: StatType.Battles
  },
  {
    label: marker('settings.appearance.soloStats.items.wins'),
    value: StatType.Wins
  },
  {
    label: marker('settings.appearance.soloStats.items.avgXp'),
    value: StatType.AvgXp
  },
  {
    label: marker('settings.appearance.soloStats.items.avgDamage'),
    value: StatType.AvgDamage
  },
  {
    label: marker('settings.appearance.soloStats.items.avgFrags'),
    value: StatType.AvgFrags
  },
  {
    label: marker('settings.appearance.soloStats.items.pr'),
    value: StatType.Pr
  }
];
