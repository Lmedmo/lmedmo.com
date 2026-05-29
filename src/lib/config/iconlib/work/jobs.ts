import { asset } from "$app/paths";
import type { AppIconTemp } from "$lib/config";


const JOB_PATH: string = "/icons/_work/_jobs";

export const CDI_ICON: AppIconTemp = {
    key: "cdi",
    src: asset(`${JOB_PATH}/cdi/turfway_std-DK-256p.png`),
    alt: "cdi-icon",
    color: "#DBB031"
};
export const TLPG_ICON: AppIconTemp = {
    key: "tlpg",
    src: asset(`${JOB_PATH}/tlpg/tlpg_256p.png`),
    alt: "tlpg-icon",
    color: "#6033AB"
};
export const ABB_ICON: AppIconTemp = {
    key: "abb",
    src: asset(`${JOB_PATH}/abb/abb_256p.png`),
    alt: "abb-icon",
    color: "#5badf1"
};


export const JOB_ICONS: AppIconTemp[] = [ 
    CDI_ICON,
    TLPG_ICON,
    ABB_ICON
];