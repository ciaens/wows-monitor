import { Component, OnInit } from '@angular/core';
import { staticValues } from '@environments/static-values';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html'
})
export class AboutComponent  implements OnInit {

  get version() {
    return staticValues.version;
  }

  constructor() {
  }

  ngOnInit() {
  }

}
