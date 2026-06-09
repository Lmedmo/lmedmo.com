import { asset } from "$app/paths";
import type { AppIconTemp } from "$lib/config";


const EDU_PATH: string = "/icons/_edu";

export const EDU_KCTCS: AppIconTemp = {
    key: "kctcs",
    src: asset(`${EDU_PATH}/kctcs/v3.4-kctcs--3d-std-x1-195br-256p.png`),
    alt: "kctcs-icon",
    color: "#002D60"
};
export const EDU_BCHS: AppIconTemp = {
    key: "bchs",
    src: asset(`${EDU_PATH}/bchs/v3.4-bchs--3d-std-x1-195br-256p.png`),
    alt: "bchs-icon",
    color: "#66CCFF"
};

export const EDU_ICONS: AppIconTemp[] = [ EDU_KCTCS, EDU_BCHS ];