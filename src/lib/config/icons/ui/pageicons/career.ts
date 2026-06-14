import type { AppIconTemp, AppPageIconSet } from "$lib/config";
import { asset } from "$app/paths";
import { ABOUT_TABICON } from "$lib/config/icons/ui/tabicons";


export const PG_PATH: string = "/icons/_ui/_pageicons/career";

export const CAREER_STDICON: AppIconTemp = {
    key: "icon",
    src: asset(`${PG_PATH}/v3.5.0-career--3d-std-x1-195br-256p.png`),
    alt: "employment-icon",
    color: "#F7DC6E"
}

export const CAREER_TBARICON: AppIconTemp = {
    key: "tbar_career",
    src: asset(`${PG_PATH}/v3.5.3-career--0f-alt_inv-o1-0br-256p.png`),
    alt: "employment-icon-flat-45px",
    color: "#F7DC6E"
}



export const CAREER_PGICONSET: AppPageIconSet = {
    std: CAREER_STDICON,
    alt: CAREER_TBARICON,
    tab: ABOUT_TABICON
}

export const CAREER_PGICONS: AppIconTemp[] = [ CAREER_STDICON, CAREER_TBARICON ];
