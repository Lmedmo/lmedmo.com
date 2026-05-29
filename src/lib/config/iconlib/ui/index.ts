// import { asset } from "$app/paths";
import type { AppIconTemp } from "$lib/config";
import {
    buildset,
    PROJX_ICONS, 
    CHAR_ICONS,
    TAB_ICONS,
    MAB_ICONS,
    THEME_ICONS,

} from "$lib/config";

import { CAREER_STDICON, CAREER_TBARICON } from "$lib/config/iconlib/ui/pgs/career";
import { CERTS_STDICON, CERTS_TBARICON } from "$lib/config/iconlib/ui/pgs/certs";
import { EDU_STDICON, EDU_TBARICON } from "$lib/config/iconlib/ui/pgs/edu";
import { PROJ_STDICON, PROJ_TBARICON } from "$lib/config/iconlib/ui/pgs/proj";
import { REFS_STDICON, REFS_TBARICON } from "$lib/config/iconlib/ui/pgs/refs";
import { SKILLS_STDICON, SKILLS_TBARICON } from "$lib/config/iconlib/ui/pgs/skills";


export * from './pgs';
export * from './projx';
export * from './chars';
export * from './mobile';
export * from './tabicons';
export * from './theme';

export const CAREER_PGICONS: AppIconTemp[] = [ CAREER_STDICON, CAREER_TBARICON ];
export const CERTS_PGICONS: AppIconTemp[] = [ CERTS_STDICON, CERTS_TBARICON ];
export const EDU_PGICONS: AppIconTemp[] = [ EDU_STDICON, EDU_TBARICON ];
export const PROJ_PGICONS: AppIconTemp[] = [ PROJ_STDICON, PROJ_TBARICON ];
export const REFS_PGICONS: AppIconTemp[] = [ REFS_STDICON, REFS_TBARICON ];
export const SKILLS_PGICONS: AppIconTemp[] = [ SKILLS_STDICON, SKILLS_TBARICON ];

export const PAGE_ICONS: AppIconTemp[] = buildset([ 
    CAREER_PGICONS,
    CERTS_PGICONS,
    EDU_PGICONS,
    PROJ_PGICONS,
    REFS_PGICONS,
    SKILLS_PGICONS
]);

export const UI_ICONS: AppIconTemp[] = buildset([
    PAGE_ICONS,
    PROJX_ICONS,
    CHAR_ICONS,
    MAB_ICONS,
    TAB_ICONS,
    THEME_ICONS
]);