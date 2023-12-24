import { Injectable } from '@angular/core';
import { MatchAppModel } from '@generated/models/match-app-model';
import { BehaviorSubject } from 'rxjs';

@Injectable()
export class TopbarTitleService {

  private readonly currentMatchSubject = new BehaviorSubject<MatchAppModel | null>(null);
  readonly currentMatch$ = this.currentMatchSubject.asObservable();

  public setMatch(match: MatchAppModel | null) {
    this.currentMatchSubject.next(match);
  }
}
