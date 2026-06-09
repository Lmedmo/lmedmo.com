import { asset } from "$app/paths";
import type { AppIconTemp } from "$lib/config";


const MOBILE_PATH: string = "/icons/_ui/_mobile";

export const MAB_HOME: AppIconTemp = {
    key: "mobl",
    src: asset(`${MOBILE_PATH}/v3.2.5-home--0f-alt_sym-m1-0br-256p.png`), 
    alt: "home-mabtn-icon",
    color: "#404040"
};
export const MAB_SIDEBAR: AppIconTemp = {
    key: "mobl",
    src: asset(`${MOBILE_PATH}/v3.4.0-sidebar--0f-alt_white-x1-0br-256p.png`), 
    alt: "sidebar-mabtn-icon",
    color: "#404040"
};
export const MAB_SETTINGS: AppIconTemp = {
    key: "mobl",
    src: asset(`${MOBILE_PATH}/v3.4.1-settings--0f-alt_white-x1-0br-256p.png`), 
    alt: "settings-mabtn-icon",
    color: "#404040"
};
export const MAB_RESUME: AppIconTemp = {
    key: "mobl",
    src: asset(`${MOBILE_PATH}/v3.4.3-resume--0f-alt_white-m1-0br-256p.png`), 
    alt: "resume-mabtn-icon",
    color: "#404040"
};

export const MAB_ICONS: AppIconTemp[] = [ MAB_HOME, MAB_SIDEBAR, MAB_SETTINGS, MAB_RESUME ];