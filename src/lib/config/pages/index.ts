import type { AppPageCfgTemp } from './pgs.svelte';
import { MAIN_PAGECFGS } from './primary';
import { ABOUT_PAGECFGS } from './about';

export * from './pgs.svelte';
export * from './primary';
export * from './about';

export const ALL_PAGECFGS: AppPageCfgTemp[] = (() => {
    const main_pages = MAIN_PAGECFGS;
    const about_pages = ABOUT_PAGECFGS;
    return [...main_pages, ...about_pages];
})()