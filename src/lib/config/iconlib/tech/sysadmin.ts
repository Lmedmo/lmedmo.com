import { asset } from "$app/paths";
import type { AppIconTemp } from "$lib/config";


const SYSAD_PATH: string = "/icons/_tech/_sysadmin";

export const FOGPROJ_ICON: AppIconTemp = {
    key: "fogproj",
    src: asset(`${SYSAD_PATH}/fogproj/v3.4-fogproj--3d-std-x1-195br-256p.png`),
    alt: "fog_project-icon",
    color: "#064979"
}
export const BIGFIX_ICON: AppIconTemp = {
    key: "bigfix",
    src: asset(`${SYSAD_PATH}/bigfix/v3.4-hcl_bigfix--3d-std-x1-195br-256p.png`),
    alt: "hcl_bigfix-icon",
    color: "#4798D1"
}
export const MECM_ICON: AppIconTemp = {
    key: "mecm",
    src: asset(`${SYSAD_PATH}/mecm/v3.4-mecm_sccm--3d-std-x1-195br-256p.png`),
    alt: "mecm-icon",
    color: "#1F3C93"
}
export const AD_ICON: AppIconTemp = {
    key: "ad",
    src: asset(`${SYSAD_PATH}/ad/v3.4-ms_ad--3d-std-x1-195br-256p.png`),
    alt: "active-directory-icon",
    color: "#1F3C93"
}


export const SYSCM_ICONS: AppIconTemp[] = [ 
    FOGPROJ_ICON,
    BIGFIX_ICON,
    MECM_ICON,
    AD_ICON,
];