import { ErrorHandler, Injectable } from '@angular/core';
import { marker } from '@biesbjerg/ngx-translate-extract-marker';

@Injectable()
export class CommonErrorHandler extends ErrorHandler {

  override handleError(error: any) {
    super.handleError(error);
  }
}
