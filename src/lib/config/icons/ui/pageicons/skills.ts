import { asset } from "$app/paths";
import type { AppIconTemp, AppPageIconSet } from "$lib/config";
import { ABOUT_TABICON } from "$lib/config";


const PG_PATH: string = "/icons/_ui/_pageicons/skills";


export const SKILLS_STDICON: AppIconTemp = {
    key: "icon",
    src: asset(`${PG_PATH}/v3.5.0-skills--3d-std-x1-195br-256p.png`),
    alt: "skills-icon",
    color: "#FF3030"
}

export const SKILLS_TBARICON: AppIconTemp = {
    key: "tbar_skills",
    src: asset(`${PG_PATH}/v3.5.2-skills--0f-alt_inv-o1-0br-256p.png`),
    alt: "skills-icon-flat-45px",
    color: "#FF3030"
}


export const SKILLS_PGICONSET: AppPageIconSet = {
    std: SKILLS_STDICON,
    alt: SKILLS_TBARICON,
    tab: ABOUT_TABICON
}

export const SKILLS_PGICONS: AppIconTemp[] = [ SKILLS_STDICON, SKILLS_TBARICON ];
