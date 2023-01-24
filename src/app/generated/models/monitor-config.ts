/* tslint:disable */
/* eslint-disable */
import { FontSize, LayoutMode, PlayerBackgrounds, PlayerBackgroundsMode, StatType, TeamWinrate } from '../enums';

export interface MonitorConfig {
  autoUpdate?: boolean | null;
  anonymIp?: boolean | null;
  enableAnalytics?: boolean | null;
  allowBeta?: boolean | null;
  layoutMode?: LayoutMode | null;
  layoutModeQuickSwitch?: boolean | null;
  playerBackgrounds?: PlayerBackgrounds | null;
  playerBackgroundsQuickSwitch?: boolean | null;
  playerBackgroundsMode?: PlayerBackgroundsMode | null;
  playerBackgroundsModeQuickSwitch?: boolean | null;
  highContrastMode?: boolean | null;
  fontSize?: FontSize | null;
  coloredValues?: boolean | null;
  teamWinrate?: TeamWinrate | null;
  teamWinrateQuickSwitch?: boolean | null;
  overwriteReplaysDirectory?: string | null;
  closeToTray?: boolean | null;
  anonymScreenshot?: boolean | null;
  screenshotPath?: string | null;
  soloStats: StatType[];
  showWowsKarma?: boolean | null;
}

