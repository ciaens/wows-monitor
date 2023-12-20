import { type Rectangle } from "electron";

export interface ScreenshotArgs {
  path: string;
  fileName: string;
  rect: Rectangle
}
