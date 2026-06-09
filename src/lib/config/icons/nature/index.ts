import { asset } from "$app/paths";
import type { AppIconTemp } from "$lib/config";


const NATURE_PATH: string = "/icons/_nature";

export const PAW_ICON: AppIconTemp = {
    key: "paw",
    src: asset(`${NATURE_PATH}/_animals/paw/paw.png`),
    alt: "paw-icon",
    color: "#000000"
};

export const NATURE_ICONS: AppIconTemp[] = [ 
    PAW_ICON
];