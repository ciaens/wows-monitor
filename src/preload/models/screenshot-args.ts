import { type Rectangle } from 'electron';

export interface ScreenshotArgs {
  /** Base name only (no directories); the main process decides the target folder from the saved settings. */
  fileName?: string | null;
  rect?: Rectangle | null
}
