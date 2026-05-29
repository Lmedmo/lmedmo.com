import type { AppPageCfgTemp } from '$lib/config';
import { HOME_PGICONSET, RT_PGICONSET } from '$lib/config/iconlib/ui/pgs';


//$ Page Configs ------------------------------------------------------- */
export const HOME_PAGECFG: AppPageCfgTemp = {
    id: 0,
    url: "/",
    redirects: false,
    name: "Home",
    iconset: HOME_PGICONSET,
    colors: { 
        main: "#55CC00",
        frameGradD: "#409900",
        frameGradL: "#86E500",
        tabGradL: "#86E500",
        tabGradD: "#00B22D",
        frameStroke: "#11CC00",
        frameShad: "#204D00",
        txtcolor: "#55CC00"
    },
    parent: 0, 
}

export const ABOUT_PAGECFG: AppPageCfgTemp = {
    id: 1,
    url: "/resume",
    redirects: true,
    name: "Resumé",
    iconset: RT_PGICONSET,
    colors: { 
        main: "#4D4D4D",
        frameGradD: "#808080",
        frameGradL: "#E0E0E0",
        tabGradL: "#C0C0C0",
        tabGradD: "#101010",
        frameStroke: "#303030",
        frameShad: "#000000",
        txtcolor: "#101010"
    },
    parent: 0,
}

export const MAIN_PAGECFGS: AppPageCfgTemp[] = [
    HOME_PAGECFG,
    ABOUT_PAGECFG
]