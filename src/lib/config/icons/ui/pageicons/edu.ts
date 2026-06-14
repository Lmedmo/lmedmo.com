import { asset } from "$app/paths";
import type { AppIconTemp, AppPageIconSet } from "$lib/config";
import { ABOUT_TABICON } from "$lib/config";

const PG_PATH: string = "/icons/_ui/_pageicons/edu";

export const EDU_STDICON: AppIconTemp = {
    key: "icon",
    src: asset(`${PG_PATH}/v3.5.0-education--3d-std-x1-195br-256p.png`),
    alt: "education-icon",
    color: "#0040FF"
}

export const EDU_TBARICON: AppIconTemp = {
    key: "tbar_edu",
    src: asset(`${PG_PATH}/v3.5.3-education--0f-alt_inv-o1-0br-256p.png`),
    alt: "education-icon-flat-45px",
    color: "#0040FF"
}



export const EDU_PGICONSET: AppPageIconSet = {
    std: EDU_STDICON,
    alt: EDU_TBARICON,
    tab: ABOUT_TABICON
}

export const EDU_PGICONS: AppIconTemp[] = [ EDU_STDICON, EDU_TBARICON ];
