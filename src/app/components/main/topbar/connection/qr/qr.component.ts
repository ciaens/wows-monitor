import { Component, OnInit } from '@angular/core';
import { environment } from '@environments/environment';
import { faTimes } from '@fortawesome/free-solid-svg-icons';
import { SettingsService } from '@services/settings.service';
import { DynamicDialogRef } from 'primeng/dynamicdialog';

@Component({
  selector: 'app-qr',
  templateUrl: './qr.component.html'
})
export class QrComponent implements OnInit {


  closeIcon = faTimes;

  get tokenPath() {
    return this.settingsService.form.signalRToken.value ? environment.apiUrl + '/qr/image/' + this.settingsService.form.signalRToken.value + '.png' : null;
  }

  tokenCopyUrl: string;

  constructor(
    private settingsService: SettingsService,
    private ref: DynamicDialogRef
  ) {


  }

  ngOnInit() {
    this.tokenCopyUrl = `${environment.appUrl}/connect/${encodeURIComponent(this.settingsService.form.signalRToken.value)}`;
  }

  copy(inputText: HTMLInputElement) {
    inputText.select();
    inputText.setSelectionRange(0, 99999);
    document.execCommand('copy');
  }

  close() {
    this.ref.close();
  }
}
