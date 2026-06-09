import type { AppIconTemp } from '$lib/config';

export * from './career';
export * from './certs';
export * from './edu';
export * from './proj';
export * from './refs';
export * from './skills';


//$ MODELS ------------------------------------------------------------- */
export interface AppPageIconSet {
    std: AppIconTemp;
    alt: AppIconTemp;
    tab: AppIconTemp;
}
