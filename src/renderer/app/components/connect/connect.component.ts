import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { GatewayTokenService } from '@services/gateway-token.service';

@Component({
  template: ''
})
export class ConnectComponent implements OnInit {

  constructor(private gatewayToken: GatewayTokenService,
              private route: ActivatedRoute,
              private router: Router) {
  }

  async ngOnInit() {
    this.gatewayToken.setToken(this.route.snapshot.params['token']);
    await this.router.navigateByUrl('/');
  }
}
