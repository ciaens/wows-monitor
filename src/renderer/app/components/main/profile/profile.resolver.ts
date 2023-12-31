import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { ProfileAppModel } from '@generated/models';
import { ProfileApiService } from '@generated/services/profile-api.service';

export function profileResolver(): ReturnType<ResolveFn<ProfileAppModel>> {
  return inject(ProfileApiService).get();
}
