import { asset } from "$app/paths";
import type { AppIconTemp } from "$lib/config";


const PROJX_PATH: string = "/icons/_ui/_projx";

export const LMEDMOSITE_ICON: AppIconTemp = {
    key: "lmedmosite",
    src: asset(`${PROJX_PATH}/lmedmosite/v3.4-lmedmo--3d-std-x1-195br-256p.png`),
    alt: "lmedmo-icon",
    color: "#875E33"
}
export const FINANCEAPP_ICON: AppIconTemp = {
    key: "financeapp",
    src: asset(`${PROJX_PATH}/financeapp/v3.5.0-dollar--3d-alt_mint_bord-x1-298br-80cs-256p.png`),
    alt: "finance-app-icon",
    color: "#00db99"
}
export const HOMELAB_ICON: AppIconTemp = {
    key: "homelab",
    src: asset(`${PROJX_PATH}/homelab/v3.4-homelab--3d-alt_dk-x1-195br-256p.png`),
    alt: "homelab-icon",
    color: "#57F105"
}
export const MECMLAB_ICON: AppIconTemp = {
    key: "mecmlab",
    src: asset(`${PROJX_PATH}/mecmlab/v3.4-mecm_sccm--3d-alt_lt-x1-195br-256p.png`),
    alt: "proj_mecm",
    color: "#1F3C93"
}

export const RPSAPP_ICON: AppIconTemp = {
    key: "rpsapp",
    src: asset(`${PROJX_PATH}/rpsapp/v3.4-rps--3d-std-x1-195br-256p.png`),
    alt: "rps-icon",
    color: "#002478"
}
export const XAMPSITE_ICON: AppIconTemp = {
    key: "xampsite",
    src: asset(`${PROJX_PATH}/xampsite/v3.4-xamp--3d-alt_lt-x1-195br-256p.png`),
    alt: "proj_xamp",
    color: "#FF791A"
}

export const PROJX_ICONS: AppIconTemp[] = [ 
    LMEDMOSITE_ICON,
    FINANCEAPP_ICON,
    HOMELAB_ICON,
    MECMLAB_ICON,
    RPSAPP_ICON,
    XAMPSITE_ICON
];