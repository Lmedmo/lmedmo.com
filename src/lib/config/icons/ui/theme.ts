import { asset } from "$app/paths";
import type { AppIconTemp } from "$lib/config";

const THEME_PATH: string = "/icons/_ui/_theme";

export const DARKMODE_ICON: AppIconTemp = {
    key: "darkmode",
    src: asset(`${THEME_PATH}/v3.4.0-moon--0f-std-o1-0br-256p.png`), 
    alt: "dark-mode-icon",
    color: "#404040"
};
export const LIGHTMODE_ICON: AppIconTemp = {
    key: "lightmode",
    src: asset(`${THEME_PATH}/v3.4.0-sol--0f-std-o1-0br-256p.png`), 
    alt: "light-mode-icon",
    color: "#404040"
};

export const THEME_ICONS: AppIconTemp[] = [ DARKMODE_ICON, LIGHTMODE_ICON ];