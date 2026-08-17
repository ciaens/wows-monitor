import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { GatewayTokenService } from '@services/gateway-token.service';
import { injectRouter } from '@stewie/framework/common';

@Component({
  template: '',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export default class ConnectComponent {
  private readonly gatewayToken = inject(GatewayTokenService);
  private readonly router = injectRouter();
  private readonly route = inject(ActivatedRoute);

  constructor() {
    this.gatewayToken.setToken(this.route.snapshot.params['token']);
    this.router.navigateByUrl('/');
  }
}
