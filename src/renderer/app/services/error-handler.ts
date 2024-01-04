import { ErrorHandler, inject } from '@angular/core';
import { MESSAGING } from '@stewie/framework';
import { injectLogger, LOGGER } from './interfaces/logger';

export class CustomErrorHandler implements ErrorHandler {
  private readonly messaging = inject(MESSAGING);
  private readonly logger = injectLogger('GlobalErrorHandler');

  handleError(error: any): void {

    // Firefox privacy setting to disable cookies being saved. Produces error during SW Registration
    if (error?.code === 18) {
      return;
    }

    // if (error instanceof HttpErrorResponse || error?.rejection instanceof HttpErrorResponse) {
    //   // Ignored
    // } else {
    if(error instanceof Error) {
      this.logger.error(error, 'Error occurred in render process');
    } else {
      this.logger.error({error: error}, 'Error occurred in render process');
    }

    this.messaging.error({
      summary: 'uimessages.clientError.summary',
      detail: 'uimessages.clientError.detail'
    });
    // }
  }
}
