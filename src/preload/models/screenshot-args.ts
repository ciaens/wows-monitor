import { type Rectangle } from "electron";

export interface ScreenshotArgs {
  path?: string | null;
  fileName?: string | null;
  rect?: Rectangle | null
}
