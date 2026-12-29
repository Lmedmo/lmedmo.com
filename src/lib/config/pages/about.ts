import type { AppPageCfgTemp, AppPageIconSet, AppPageColorSet } from '#lib/config';
// Import from the defining file: the #lib/config barrel loads pages/ before colors, so these would still be uninitialized here.
import { BTN_GRADIENT_P, BTN_GRADIENT_O, BTN_GRADIENT_G, BTN_GRADIENT_B, BTN_GRADIENT_Y, BTN_GRADIENT_R, VPANE_GRADIENT_R, VPANE_GRADIENT_Y, VPANE_GRADIENT_B, VPANE_GRADIENT_G, VPANE_GRADIENT_O, VPANE_GRADIENT_P } from '../colors.svelte';
import { 
    RESUME_DOL_ICON,
    RESUME_LOD_ICON,
    CAREER_ICON,
    CAREER_NOFILL_ICON,
    SKILLS_ICON,
    SKILLS_NOFILL_ICON,
    EDUCATION_ICON,
    EDUCATION_NOFILL_ICON,
    CERTIFICATE_ICON,
    CERTIFICATE_NOFILL_ICON,
    PROJECT_ICON,
    PROJECT_NOFILL_ICON,
    COMMENT_ICON,
    COMMENT_NOFILL_ICON
} from '#lib/config';

// Page Iconsets
const CAREER_PGICONSET: AppPageIconSet = {
    std: CAREER_ICON,
    alt: CAREER_NOFILL_ICON,
    tabDark: RESUME_DOL_ICON,
    tabLight: RESUME_LOD_ICON
};
const SKILLS_PGICONSET: AppPageIconSet = {
    std: SKILLS_ICON,
    alt: SKILLS_NOFILL_ICON,
    tabDark: RESUME_DOL_ICON,
    tabLight: RESUME_LOD_ICON
};
const EDU_PGICONSET: AppPageIconSet = {
    std: EDUCATION_ICON,
    alt: EDUCATION_NOFILL_ICON,
    tabDark: RESUME_DOL_ICON,
    tabLight: RESUME_LOD_ICON
};
const CERTS_PGICONSET: AppPageIconSet = {
    std: CERTIFICATE_ICON,
    alt: CERTIFICATE_NOFILL_ICON,
    tabDark: RESUME_DOL_ICON,
    tabLight: RESUME_LOD_ICON
};
const PROJ_PGICONSET: AppPageIconSet = {
    std: PROJECT_ICON,
    alt: PROJECT_NOFILL_ICON,
    tabDark: RESUME_DOL_ICON,
    tabLight: RESUME_LOD_ICON
};
const REFS_PGICONSET: AppPageIconSet = {
    std: COMMENT_ICON,
    alt: COMMENT_NOFILL_ICON,
    tabDark: RESUME_DOL_ICON,
    tabLight: RESUME_LOD_ICON
};

// Page Colorsets
const SKILLS_COLORSET: AppPageColorSet = {
    main: "#FF4422",
    btnGrad: BTN_GRADIENT_R,
    vpaneGrad: VPANE_GRADIENT_R
}
const CAREER_COLORSET: AppPageColorSet = {
    main: "#FFE733",
    btnGrad: BTN_GRADIENT_Y,
    vpaneGrad: VPANE_GRADIENT_Y,
    vpaneTile: { blend: "normal", opacity: 0.5, mblend: "normal", mopacity: 0.55 }
}
const EDU_COLORSET: AppPageColorSet = {
    main: "#0080FF",
    btnGrad: BTN_GRADIENT_B,
    vpaneGrad: VPANE_GRADIENT_B
}
const CERTS_COLORSET: AppPageColorSet = {
    main: "#77DD00",
    btnGrad: BTN_GRADIENT_G,
    vpaneGrad: VPANE_GRADIENT_G
}
const PROJ_COLORSET: AppPageColorSet = {
    main: "#FF7300",
    btnGrad: BTN_GRADIENT_O,
    vpaneGrad: VPANE_GRADIENT_O
}
const REFS_COLORSET: AppPageColorSet = {
    main: "#A022FF",
    btnGrad: BTN_GRADIENT_P,
    vpaneGrad: VPANE_GRADIENT_P
}

// const CERTS_SIDEBARCFG: AppPageSidebarCfgTemp = {
//     display: "left",
//     options: ABOUT_PAGECFGS
// };


//$ Page Configs ------------------------------------------------------- */
export const SKILLS_PAGECFG: AppPageCfgTemp = {
    id: 2,
    url: "/resume/skills",
    redirects: false,
    name: "Skills",
    iconset: SKILLS_PGICONSET,
    colors: SKILLS_COLORSET,
    parent: 1
}
export const CAREER_PAGECFG: AppPageCfgTemp = {
    id: 3,
    url: "/resume/career",
    redirects: false,
    name: "Career",
    iconset: CAREER_PGICONSET,
    colors: CAREER_COLORSET,
    parent: 1
}
export const EDU_PAGECFG: AppPageCfgTemp = {
    id: 4,
    url: "/resume/education",
    redirects: false,
    name: "Education",
    iconset: EDU_PGICONSET,
    colors: EDU_COLORSET,
    parent: 1
}
export const CERTS_PAGECFG: AppPageCfgTemp = {
    id: 5,
    url: "/resume/certifications",
    redirects: false,
    name: "Certificates",
    iconset: CERTS_PGICONSET,
    colors: CERTS_COLORSET,
    parent: 1
}
export const PROJ_PAGECFG: AppPageCfgTemp = {
    id: 6,
    url: "/resume/projects",
    redirects: false,
    name: "Projects",
    iconset: PROJ_PGICONSET,
    colors: PROJ_COLORSET,
    parent: 1
}
export const REFS_PAGECFG: AppPageCfgTemp = {
    id: 7,
    url: "/resume/references",
    redirects: false,
    name: "References",
    iconset: REFS_PGICONSET,
    colors: REFS_COLORSET,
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