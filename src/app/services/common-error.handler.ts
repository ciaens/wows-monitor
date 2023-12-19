import { ErrorHandler, Injectable } from '@angular/core';
import { marker } from '@biesbjerg/ngx-translate-extract-marker';

marker('uimessages.apiError.wrongRegion.detail');
marker('uimessages.apiError.wrongRegion.summary');
marker('uimessages.apiError.contentEmpty.detail');
marker('uimessages.apiError.contentEmpty.summary');

@Injectable()
export class CommonErrorHandler extends ErrorHandler {

  override handleError(error: any) {
    super.handleError(error);
  }
}
