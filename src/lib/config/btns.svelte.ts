import type { AppIconStyleOpt, AppIconTemp } from "./icons";
import { DOWNLOAD_D_NOFILL_ICON, DOWNLOAD_L_NOFILL_ICON } from "./icons/ui";

//~ Buttons */
export type ButtonActionOpt =
  | "download"
  | "mailto"
  | "navto"
  | "linkto"
  | "flipto"
  | "findir";

export type ButtonStyleOpt = "normal" | "tab" | "side" | "mobl";

export interface ButtonIconSet {
    light: AppIconTemp;
    dark: AppIconTemp;
    hover: AppIconTemp;
}

export interface ButtonStyleTemp {
  padstyle: string;
  brstyle: string;
  bgfill: string;
  hovfill?: string;
  shadstyle: string;
  fxstyle: string;
}

export interface ButtonCfgTemp {
  action: ButtonActionOpt;
//   btnstyle: ButtonStyleOpt;
  href: string; // email_address, asset_filepath, link(external), page(internal), directory(host)
  assetname?: string; // Only used for "download" action
  selected?: boolean; // Only used for "flipto" action
  icon?: AppIconTemp;
  iconstyle?: AppIconStyleOpt;
  maintxt?: string;
  subtxt?: string;
}

//~ IconTxtBtn */
export type ButtonOrderOpt = "iconfirst" | "textfirst";
export type ButtonPosOpt = "left" | "center" | "right";

export interface IconTxtBtnCfgTemp extends Omit<ButtonCfgTemp, "action" | "selected"> {
  action: Exclude<ButtonActionOpt, "flipto" | "findir">; // Links only
  order?: ButtonOrderOpt;
  pos?: ButtonPosOpt;
  accentcolor?: string; // Page accent; colors the main text, or the whole button on hover
}

// x/y are the offsets inside the 28px icon box; without a size the image keeps its natural size
export interface ButtonGlyphTemp {
  src: string;
  x: number;
  y: number;
  size?: number;
  filter?: string;
  blend?: "soft" | "layered"; // How the dark glyph picks up the fill color (see icontxtbtn)
}
export interface ButtonGlyphSet {
  white: ButtonGlyphTemp; // On the dark-mode button
  dark: ButtonGlyphTemp; // On the light-mode button and on hover
}

export const DOWNLOAD_BTN_GLYPHS: ButtonGlyphSet = {
  white: { src: `${DOWNLOAD_L_NOFILL_ICON.pack}/${DOWNLOAD_L_NOFILL_ICON.key}.svg`, x: 0, y: 0, size: 28 },
  dark: { src: `${DOWNLOAD_D_NOFILL_ICON.pack}/${DOWNLOAD_D_NOFILL_ICON.key}.svg`, x: 0, y: 0, size: 28, blend: "soft" },
};
export const ARROW_BTN_GLYPHS: ButtonGlyphSet = {
  white: {
    src: "icons/ui/thinarrow-btn-L.svg", x: 5.11, y: 5.11,
    filter: "drop-shadow(1.5px 1.2px 1.2px rgba(48, 48, 48, 0.20))",
  },
  dark: { src: "icons/ui/thinarrow-btn-D.svg", x: 0, y: 0, blend: "layered" }, // Shadow is baked in
};

export function toBtnStyle(bso: ButtonStyleOpt, hovered: boolean) {
  let s: ButtonStyleTemp;

  switch (bso) {
    case "normal":
      s = NormalBtnStyle;
      break;
    case "tab":
      s = TabBtnStyle;
      break;
    case "side":
      s = SideBtnStyle;
      break;
    case "mobl":
      s = MobileBtnStyle;
      break;
    default: {
      console.warn(`Invalid ButtonStyleOpt: ${bso}. Defaulting to "normal".`);
      s = NormalBtnStyle;
      break;
    }
  }

  let fill = hovered && s.hovfill ? s.hovfill : s.bgfill;
  let style = `${s.padstyle} ${s.brstyle} ${fill} ${s.shadstyle} ${s.fxstyle}`;

  return style;
}

export const NormalBtnStyle: ButtonStyleTemp = {
  padstyle: "padding: 10px 9px;",
  brstyle: "border-radius: 12px;",
  bgfill: `
        background: linear-gradient(278deg,
            rgba(32, 32, 32, 0.80) 25.13%,
            rgba(0, 0, 0, 0.75) 49.79%,
            rgba(32, 32, 32, 0.80) 74.44%
        );
    `,
  hovfill: `
        background: linear-gradient(273deg,
            rgba(147, 242, 13, 0.80) 0%,
            rgba(153, 229, 0, 0.85) 50%,
            rgba(170, 255, 51, 0.80) 100%
        );
    `,

  shadstyle: `
        box-shadow:
            3px 3px 5px 0 rgba(255, 255, 255, 0.20) inset,
            1px 1px 2px 0 rgba(255, 255, 255, 0.35) inset,
            -2px -3px 3px 0 rgba(0, 0, 0, 0.20) inset,
            -1px -2px 2px 0 rgba(255, 255, 255, 0.25) inset,
            4px 3px 5px 0 rgba(0, 0, 0, 0.25);
    `,
  fxstyle: "",
};
export const MobileBtnStyle: ButtonStyleTemp = {
  padstyle: "padding: 0px;",
  brstyle: "border-radius: 0px;",
  bgfill: `background: transparent;`,
  hovfill: `background: transparent;`,
  shadstyle: `box-shadow: none;`,
  fxstyle: "backdrop-filter: none;",
};
export const TabBtnStyle: ButtonStyleTemp = {
  padstyle: "padding: 0px;",
  brstyle: "border-radius: 0px;",
  bgfill: `background: transparent;`,
  hovfill: `background: transparent;`,
  shadstyle: `box-shadow: none;`,
  fxstyle: "backdrop-filter: none;",
};
export const SideBtnStyle: ButtonStyleTemp = {
  padstyle: "padding: 0px;",
  brstyle: "border-radius: 0px;",
  bgfill: `background: transparent;`,
  hovfill: `background: transparent;`,
  shadstyle: `box-shadow: none;`,
  fxstyle: "backdrop-filter: none;",
};
