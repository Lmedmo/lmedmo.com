import { asset } from "$app/paths";
import type { AppIconTemp } from "$lib/config";

const TAB_PATH: string = "/icons/_ui/_tabicons";

export const HOME_TABICON: AppIconTemp = {
    key: "tab",
    src: asset(`${TAB_PATH}/v3.2.4-home--0f-alt_sym-m1-0br-256p.png`), 
    alt: "home-tab-icon",
    color: "#404040"
};
export const ABOUT_TABICON: AppIconTemp = {
    key: "tab",
    src: asset(`${TAB_PATH}/v3.4.2-resume--0f-alt_sym-m1-0br-256p.png`), 
    alt: "resume-tab-icon",
    color: "#404040"
};

export const TAB_ICONS: AppIconTemp[] = [ HOME_TABICON, ABOUT_TABICON ];