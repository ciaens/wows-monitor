import { InjectionToken } from '@angular/core';

export const IS_DESKTOP = new InjectionToken<boolean>('IS_DESKTOP');
export const IS_WINDOWS = new InjectionToken<boolean>('IS_WINDOWS');
export const IS_PORTABLE = new InjectionToken<boolean>('IS_PORTABLE');
