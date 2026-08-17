import { ErrorHandler, Injectable } from '@angular/core';
import { marker } from '@jsverse/transloco-keys-manager/marker';

@Injectable()
export class CommonErrorHandler extends ErrorHandler {

  override handleError(error: any) {
    super.handleError(error);
  }
}
