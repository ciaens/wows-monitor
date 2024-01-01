import { UpdateService } from '@interfaces/update.service';
import { of } from 'rxjs';

export class DummyUpdateService implements UpdateService {

  updateAvailable$ = of(false);
  updateProgress$ = of(0);

  checkForUpdate() {
  }

  quitAndInstall() {
  }

}
