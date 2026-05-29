import { asset } from "$app/paths";
import type { AppIconTemp } from "$lib/config";


const FOODBEV_PATH: string = "/icons/_foodbev";

export const FORKNIFE_ICON: AppIconTemp = {
    key: "forknife",
    src: asset(`${FOODBEV_PATH}/forknife/forknife.png`),
    alt: "forknife-icon",
    color: "#000000"
};

export const FOODBEV_ICONS: AppIconTemp[] = [ 
    FORKNIFE_ICON
];