import type { AppPageCfgTemp } from '$lib/config';

import { 
    CAREER_PGICONSET,
    SKILLS_PGICONSET,
    EDU_PGICONSET,
    CERTS_PGICONSET,
    PROJ_PGICONSET,
    REFS_PGICONSET
} from '$lib/config';


//$ Page Configs ------------------------------------------------------- */
export const SKILLS_PAGECFG: AppPageCfgTemp = {
    id: 2,
    url: "/resume/skills",
    redirects: false,
    name: "Skills",
    iconset: SKILLS_PGICONSET,
    colors: { 
        main: "#FF4422",
        frameGradD: "#F00000",
        frameGradL: "#FF8080",
        tabGradL: "#FB5F51",
        tabGradD: "#D41111",
        frameStroke: "#FF3030",
        frameShad: "#B2000F",
        txtcolor: "#FF3030"
    },
    parent: 1,
}

export const CAREER_PAGECFG: AppPageCfgTemp = {
    id: 3,
    url: "/resume/career",
    redirects: false,
    name: "Career",
    iconset: CAREER_PGICONSET,
    colors: { 
        main: "#FFE733",
        frameGradD: "#E5AC00",
        frameGradL: "#FFE229",
        tabGradL: "#FFE566",
        tabGradD: "#F0C000",
        frameStroke: "#F7DC6E",
        frameShad: "#C3A822",
        txtcolor: "#E5BF00"
    },
    parent: 1
}

export const EDU_PAGECFG: AppPageCfgTemp = {
    id: 4,
    url: "/resume/education",
    redirects: false,
    name: "Education",
    iconset: EDU_PGICONSET,
    colors: { 
        main: "#0080FF",
        frameGradD: "#0043C6",
        frameGradL: "#00B2FF",
        tabGradL: "#0080FF",
        tabGradD: "#0033CC",
        frameStroke: "#3377FF",
        frameShad: "#4D6DCB",
        txtcolor: "#3366FF"
    },
    parent: 1
}

export const CERTS_PAGECFG: AppPageCfgTemp = {
    id: 5,
    url: "/resume/certifications",
    redirects: false,
    name: "Certificates",
    iconset: CERTS_PGICONSET,
    colors: { 
        main: "#77DD00",
        frameGradD: "#409900",
        frameGradL: "#86E500",
        tabGradL: "#86E500",
        tabGradD: "#00B22D",
        frameStroke: "#11CC00",
        frameShad: "#204D00",
        txtcolor: "#55CC00"
    },
    parent: 1
}

export const PROJ_PAGECFG: AppPageCfgTemp = {
    id: 6,
    url: "/resume/projects",
    redirects: false,
    name: "Projects",
    iconset: PROJ_PGICONSET,
    colors: { 
        main: "#FF7300", 
        frameGradD: "#FF670F", 
        frameGradL: "#FF9F1A",
        tabGradL: "#FF9F1A", 
        tabGradD: "#FF5500",
        frameStroke: "#FF6B00",
        frameShad: "#CC6600",
        txtcolor: "#FF6B00"
    },
    parent: 1
}

export const REFS_PAGECFG: AppPageCfgTemp = {
    id: 7,
    url: "/resume/references",
    redirects: false,
    name: "References",
    iconset: REFS_PGICONSET,
    colors: { 
        main: "#A022FF", 
        frameGradD: "#A800B1", 
        frameGradL: "#FF33BB",
        tabGradL: "#FA00F2", 
        tabGradD: "#660099",
        frameStroke: "#D100F6",
        frameShad: "#AA00CC",
        txtcolor: "#B300D3"
    },
    parent: 1
}

export const ABOUT_PAGECFGS: AppPageCfgTemp[] = [
    SKILLS_PAGECFG,
    CAREER_PAGECFG,
    EDU_PAGECFG,
    CERTS_PAGECFG,
    PROJ_PAGECFG,
    REFS_PAGECFG
]