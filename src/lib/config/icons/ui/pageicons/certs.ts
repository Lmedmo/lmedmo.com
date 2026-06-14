import type { AppIconTemp, AppPageIconSet } from "$lib/config";
import { asset } from "$app/paths";
import { ABOUT_TABICON } from "$lib/config";


const PG_PATH: string = "/icons/_ui/_pageicons/certs";


export const CERTS_STDICON: AppIconTemp = {
    key: "icon",
    src: asset(`${PG_PATH}/v3.5.0-certificate--3d-std-x1-195br-256p.png`),
    alt: "certification-icon",
    color: "#11CC00"
}

export const CERTS_TBARICON: AppIconTemp = {
    key: "tbar_certs",
    src: asset(`${PG_PATH}/v3.5.2-certificate--0f-alt_inv-o1-0br-256p.png`),
    alt: "certification-icon-flat-45px",
    color: "#11CC00"
}



export const CERTS_PGICONSET: AppPageIconSet = {
    std: CERTS_STDICON,
    alt: CERTS_TBARICON,
    tab: ABOUT_TABICON
}

export const CERTS_PGICONS: AppIconTemp[] = [ CERTS_STDICON, CERTS_TBARICON ];
