


import type { AppIconTemp } from "$lib/config";
import { asset } from "$app/paths";
import {
  buildset, PROJX_ICONS, CHAR_ICONS, TAB_ICONS, MAB_ICONS, THEME_ICONS, CAREER_PGICONS, CERTS_PGICONS, EDU_PGICONS, PROJ_PGICONS, REFS_PGICONS, SKILLS_PGICONS
} from "$lib/config";


export * from './pageicons';
// export * from './arrows';
// export * from './bullets';
export * from './chars';
export * from './mobile';
export * from './projx';
export * from './tabicons';
export * from './theme';


export const DEFAULT_ICON: AppIconTemp = {
    key: "default",
    src: asset(`/icons/_ui/v3.4-missing--0f-alt_vistmp-x1-0br-256p.png`),
    alt: "missing-icon",
    color: "#4d4d4d"
};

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
