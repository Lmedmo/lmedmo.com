import { asset } from "$app/paths";
import type { AppIconTemp, AppPageIconSet } from "$lib/config";
import { ABOUT_TABICON } from "$lib/config";


const PG_PATH: string = "/icons/_ui/_pageicons/refs";


export const REFS_STDICON: AppIconTemp = {
    key: "icon",
    src: asset(`${PG_PATH}/v3.5.0-reference--3d-std-x1-195br-256p.png`),
    alt: "references-icon",
    color: "#B300D3"
}

export const REFS_TBARICON: AppIconTemp = {
    key: "tbar_refs",
    src: asset(`${PG_PATH}/v3.5.2-reference--0f-alt_inv-o1-0br-256p.png`),
    alt: "references-icon-flat-45px",
    color: "#B300D3"
}



export const REFS_PGICONSET: AppPageIconSet = {
    std: REFS_STDICON,
    alt: REFS_TBARICON,
    tab: ABOUT_TABICON
}

export const REFS_PGICONS: AppIconTemp[] = [ REFS_STDICON, REFS_TBARICON ];
