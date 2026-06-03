import type { AppIconTemp } from '$lib/config';
import { HOME_TABICON, ABOUT_TABICON } from '$lib/config';
import { LMEDMOSITE_ICON } from '$lib/config/iconlib/ui/projx';
import { DEFAULT_ICON } from '$lib/config/iconlib'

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


//) MAINPAGE ICONSETS ------------------------------------------------------------- */
export const HOME_PGICONSET: AppPageIconSet = {
    std: LMEDMOSITE_ICON,
    alt: DEFAULT_ICON,
    tab: HOME_TABICON
}
export const RT_PGICONSET: AppPageIconSet = {
    std: DEFAULT_ICON,
    alt: DEFAULT_ICON,
    tab: ABOUT_TABICON
}

// export const PAGE_ICONSETS: AppPageIconSet[] = [ 
//     RT_PGICONSET,
//     HOME_PGICONSET,
//     CAREER_PGICONSET,
//     CERTS_PGICONSET,
//     EDU_PGICONSET,
//     PROJ_PGICONSET,
//     REFS_PGICONSET,
//     SKILLS_PGICONSET
// ];

