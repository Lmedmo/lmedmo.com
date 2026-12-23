import type { AppPageCfgTemp, AppPageColorSet } from "#lib/config";
import { DEFAULT_ICON, RESUME_D_NOFILL_ICON, LE_NOFILL_L_ICON, HOME_D_NOFILL_ICON, HOME_L_NOFILL_ICON, RESUME_L_NOFILL_ICON } from "#lib/config";
// Import from the defining file to avoid the circular barrel import (pages/ loads before colors).
import { BTN_GRADIENT_G, VPANE_GRADIENT_G } from "../colors.svelte";

const HOME_ICONSET = {
    std: LE_NOFILL_L_ICON,
    alt: DEFAULT_ICON,
    tabDark: HOME_D_NOFILL_ICON,
    tabLight: HOME_L_NOFILL_ICON
}
const ABOUT_ICONSET = {
    std: DEFAULT_ICON,
    alt: DEFAULT_ICON,
    tabDark: RESUME_D_NOFILL_ICON,
    tabLight: RESUME_L_NOFILL_ICON
}

const HOME_COLORSET: AppPageColorSet = {
    main: "#55CC00",
    btnGrad: BTN_GRADIENT_G,
    vpaneGrad: VPANE_GRADIENT_G
}
const ABOUT_COLORSET: AppPageColorSet = {
    main: "#4D4D4D",
    btnGrad: BTN_GRADIENT_G,
    vpaneGrad: VPANE_GRADIENT_G
}

//$ Page Configs ------------------------------------------------------- */
export const HOME_PAGECFG: AppPageCfgTemp = {
  id: 0,
  url: "/",
  redirects: false,
  name: "Home",
  iconset: HOME_ICONSET,
  colors: HOME_COLORSET,
  parent: 0,
};

export const ABOUT_PAGECFG: AppPageCfgTemp = {
  id: 1,
  url: "/resume",
  redirects: true,
  name: "Resumé",
  iconset: ABOUT_ICONSET,
  colors: ABOUT_COLORSET,
  parent: 0,
  
};

export const MAIN_PAGECFGS: AppPageCfgTemp[] = [ HOME_PAGECFG, ABOUT_PAGECFG ];
