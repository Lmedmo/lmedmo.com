import { asset } from "$app/paths";
import type { AppIconTemp } from "$lib/config";


export const DEVICON_PATH: string = "/icons/_tech/_dev/_concepts";

export const PATCH_ICON: AppIconTemp = {
    key: "patch",
    src: asset(`${DEVICON_PATH}/patch/v3.4-patch--3d-std-x1-195br-256p.png`),
    alt: "patch-icon",
    color: "#DCAC7F"
}
export const PROGRAMMING_ICON: AppIconTemp = {
    key: "programming",
    src: asset(`${DEVICON_PATH}/programming/v3.4-programming--3d-alt_dkbg_blue-x1-195br-256p.png`),
    alt: "programming_icon",
    color: "#000000"
}
export const SDLC_ICON: AppIconTemp = {
    key: "sdlc",
    src: asset(`${DEVICON_PATH}/sdlc/v3.4-sdlc--3d-std-x1-195br-256p.png`),
    alt: "sdlc-icon",
    color: "#0480FC"
}
export const SOFTWDES_ICON: AppIconTemp = {
    key: "softwdes",
    src: asset(`${DEVICON_PATH}/softwdes/v3.4-softw_design--3d-alt_dkbg_green-x1-195br-256p.png`),
    alt: "software_design_icon",
    color: "#000000"
}
export const SOFTWENG_ICON: AppIconTemp = {
    key: "softweng",
    src: asset(`${DEVICON_PATH}/softweng/v3.4-softw_engr--3d-alt_dkbg_green-x1-195br-256p.png`),
    alt: "software_engineering_icon",
    color: "#000000"
}


export const DEVGEN_ICONS: AppIconTemp[] = [ 
    PATCH_ICON,
    PROGRAMMING_ICON,
    SDLC_ICON,
    SOFTWDES_ICON,
    SOFTWENG_ICON
];