import { Injectable } from '@angular/core';
import { MatchListRequestForm } from '@generated/forms/match-list-request.form';
import { MatchListAppModel, MatchListRequest } from '@generated/models';
import { MatchHistoryApiService } from '@generated/services';
import { BaseListService } from '@stewie/framework/common';

@Injectable()
export class MatchHistoryListService extends BaseListService<MatchListAppModel, MatchListRequest, MatchListRequestForm> {

  constructor(matchHistoryService: MatchHistoryApiService) {
    super(request => matchHistoryService.list({ body: request }), () => new MatchListRequestForm(MatchListRequest.create()), {
      compareBeforePost: true,
      loadingStartWith: true,
      initialLoad: false
    });
  }
}
