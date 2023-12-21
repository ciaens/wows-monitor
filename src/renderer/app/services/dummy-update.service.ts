import { UpdateService } from '@interfaces/update.service';
import { Observable, of } from 'rxjs';

export class DummyUpdateService implements UpdateService {

  $updateAvailable: Observable<boolean> = of(false);
  $updateProgress: Observable<number> = of(0);

  updateChecked: boolean = false;

  constructor() { }

  checkForUpdate() {
  }

  quitAndInstall() {
  }

}
