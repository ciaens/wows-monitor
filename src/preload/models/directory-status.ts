import { Region } from '../../renderer/app/generated/enums/region';

export type PathBase = 'CWD' | 'EXE_PATH';

export interface DirectoryStatus {
  replaysFolders: string[];
  replaysFoldersFound: boolean;
  replaysDirPath: string;
  replaysVersioned: boolean;
  clientVersion: string;
  folderVersion: string;
  replaysPathBase: PathBase;
  preferencesPathBase: PathBase;
  region: Region;
}
