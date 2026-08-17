import { Pipe, PipeTransform } from '@angular/core';
import { GatewayStatus } from '@models/gateway-status';
import { getEnumValueLabel } from '@shared/framework-compat';

@Pipe({
  name: 'gatewayStatus',
  standalone: true
})
export class GatewayStatusPipe implements PipeTransform {

  transform(value: GatewayStatus | undefined | null): string {
    return value != undefined ? getEnumValueLabel(value, () => GatewayStatus, 'enums.', false) : ''
  }
}

