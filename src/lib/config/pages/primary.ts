import type { AppPageCfgTemp } from "#lib/config";
import { DEFAULT_ICON, RESUME_D_NOFILL_ICON, LE_NOFILL_D_ICON, LE_NOFILL_L_ICON, HOME_D_NOFILL_ICON, HOME_L_NOFILL_ICON, RESUME_L_NOFILL_ICON } from "#lib/config";

//$ Page Configs ------------------------------------------------------- */
export const HOME_PAGECFG: AppPageCfgTemp = {
  id: 0,
  url: "/",
  redirects: false,
  name: "Home",
  // theme: "light",
  iconset: {
      std: LE_NOFILL_L_ICON,
      alt: DEFAULT_ICON,
      tabDark: HOME_D_NOFILL_ICON,
      tabLight: HOME_L_NOFILL_ICON
  },
  colors: {
    main: "#55CC00",
    frameGradD: "#409900",
    frameGradL: "#86E500",
    tabGradL: "#86E500",
    tabGradD: "#00B22D",
    frameStroke: "#11CC00",
    frameShad: "#204D00",
    txtcolor: "#55CC00",
  },
  parent: 0,
};

export const ABOUT_PAGECFG: AppPageCfgTemp = {
  id: 1,
  url: "/resume",
  redirects: true,
  name: "Resumé",
  // theme: "light",
  iconset: {
      std: DEFAULT_ICON,
      alt: DEFAULT_ICON,
      tabDark: RESUME_D_NOFILL_ICON,
      tabLight: RESUME_L_NOFILL_ICON
  },
  colors: {
    main: "#4D4D4D",
    frameGradD: "#808080",
    frameGradL: "#E0E0E0",
    tabGradL: "#C0C0C0",
    tabGradD: "#101010",
    frameStroke: "#303030",
    frameShad: "#000000",
    txtcolor: "#101010",
  },
  parent: 0,
};

export const MAIN_PAGECFGS: AppPageCfgTemp[] = [ HOME_PAGECFG, ABOUT_PAGECFG ];
