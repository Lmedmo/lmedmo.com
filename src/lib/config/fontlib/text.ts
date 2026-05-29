import type { FontFamilyOpt } from "./fonts";


//$ Options ----------------------------------------- */
export type TextLevelOpt = "h0" | "h1" | "h2" | "h3" | "h4" | "cnav" | "tab" | "tbar" | "btn" | "tag" | "qt" | "bold" | "reg" | "none" | string;

export type FontStyleOpt = "normal" | "italic" | string;

export type TextAlignOpt = "left" | "center" | "right" | string;


//> Models (Templates) ----------------------------------------- */
export interface TextLevelDefTemp {
    name: TextLevelOpt;
    sz: number;
}

export interface AppTextCfgTemp {
    baselinefontsize: number;
    levels: TextLevelDefTemp[];
}

export interface TextBlockCfgTemp {
    font: FontFamilyOpt;
    lvl: TextLevelOpt;
    size?: number;
    wght?: number;
    polychromatic?: boolean;
    color?: string;
    fontstyle?: FontStyleOpt;
    letspace?: number;
    txtalign?: TextAlignOpt;
    shdwstyle?: string;
    fxstyle?: string;
    overridelvlwght?: boolean;
}


//& DEFINITIONS ------------------------------------------------------------ */
export const APP_BASELINE_FONTSIZE: number = 18;

export const APP_TEXT_LEVELS: TextLevelDefTemp[] = [
    { name: "h0",   sz: 58 },
    { name: "h1",   sz: 48 },
    { name: "h2",   sz: 38 }, 
    { name: "h3",   sz: 28 },
    { name: "h4",   sz: 20 }, 
    { name: "cnav", sz: 19 },
    { name: "tbar", sz: 18 },
    { name: "tab",  sz: 18 },
    { name: "tag",  sz: 18 },
    { name: "btn",  sz: 18 },
    { name: "qt",   sz: 18 },
    { name: "bold", sz: 18 },
    { name: "reg",  sz: 18 }
];

export const APP_TEXTCFG: AppTextCfgTemp = {
    baselinefontsize: APP_BASELINE_FONTSIZE,
    levels: APP_TEXT_LEVELS
};

//> Defaults ------------------------------------------------------------ */
export const DEFAULT_TXT_CFG: TextBlockCfgTemp = {
    font: "Mulish",
    lvl: "reg",
    size: APP_BASELINE_FONTSIZE,
    wght: 400,
    polychromatic: false,
    color: "#404040",
    fontstyle: "normal",
    letspace: 0,
    txtalign: "left",
    shdwstyle: "text-shadow: none;",
    fxstyle: "",
    overridelvlwght: false,
};


// export const APP_VTEXT_LEVELS: TextLevelDefTemp[] = [
//     { name: "h0",   sz: APP_BASELINE_FONTSIZE * 3.25 },
//     { name: "h1",   sz: APP_BASELINE_FONTSIZE * 2.375 },
//     { name: "h2",   sz: APP_BASELINE_FONTSIZE * 2.0 }, 
//     { name: "h3",   sz: APP_BASELINE_FONTSIZE * 1.625 },
//     { name: "h4",   sz: APP_BASELINE_FONTSIZE * 1.25 }, 
//     { name: "tab",  sz: 18 },
//     { name: "tbar", sz: 18 },
//     { name: "btn",  sz: APP_BASELINE_FONTSIZE * 1.125 },
//     { name: "nav",  sz: APP_BASELINE_FONTSIZE * 1.0625 },
//     { name: "tag",  sz: APP_BASELINE_FONTSIZE },
//     { name: "qot",  sz: APP_BASELINE_FONTSIZE },
//     { name: "bold", sz: APP_BASELINE_FONTSIZE },
//     { name: "reg",  sz: APP_BASELINE_FONTSIZE },
// ];

// export const DEFAULT_POLYCHROMATIC_TXT: PolyChromaticTxtCfgTemp = {
//     enabled: true,
//     txtarr: ["hoopy", "floop", "woop"],
//     colorarr: ["#e10000", "#00c51a", "#3f86ff"],
// }