import { PathBase } from '../../main/handlers/directory-handler';
import { Region } from '../../renderer/app/generated/enums/region';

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
