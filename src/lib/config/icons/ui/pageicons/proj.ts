import { asset } from "$app/paths";
import type { AppIconTemp, AppPageIconSet } from "$lib/config";
import { ABOUT_TABICON } from "$lib/config";


const PG_PATH: string = "/icons/_ui/_pageicons/proj";

export const PROJ_STDICON: AppIconTemp = {
    key: "icon",
    src: asset(`${PG_PATH}/v3.5.0-projects--3d-std-x1-195br-256p.png`),
    alt: "projects-icon",
    color: "#FF6B00"
}

export const PROJ_TBARICON: AppIconTemp = {
    key: "tbar_proj",
    src: asset(`${PG_PATH}/v3.5.2-projects--0f-alt_inv-o1-0br-256p.png`),
    alt: "projects-icon-flat-45px",
    color: "#FF6B00"
}



export const PROJ_PGICONSET: AppPageIconSet = {
    std: PROJ_STDICON,
    alt: PROJ_TBARICON,
    tab: ABOUT_TABICON
}

export const PROJ_PGICONS: AppIconTemp[] = [ PROJ_STDICON, PROJ_TBARICON ];
