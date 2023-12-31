import { ErrorHandler, inject } from '@angular/core';
import { MESSAGING } from '@stewie/framework';

export class CustomErrorHandler implements ErrorHandler {
  private readonly messaging = inject(MESSAGING);

  handleError(error: any): void {

    console.error(error);

    // Firefox privacy setting to disable cookies being saved. Produces error during SW Registration
    if (error?.code === 18) {
      return;
    }

    // if (error instanceof HttpErrorResponse || error?.rejection instanceof HttpErrorResponse) {
    //   // Ignored
    // } else {
    this.messaging.error({
      summary: 'uimessages.clientError.summary',
      detail: 'uimessages.clientError.detail'
    });
    // }
  }
}
