import type { TextLevelOpt } from "./text";

export type AppFontFaces = "Aleo" | "Aleo-Italic" | "Be-Vietnam-Pro" | "Be-Vietnam-Pro-Italic" | "Geist-Pixel-Line" | "Geist-Pixel-Sqr" | "Mulish" | "Mulish-Italic" | "Sono" | "Red-Hat-Mono" | "";

export type FontFamilyOpt = "Aleo" | "Be-Vietnam-Pro" | "Mulish" | "Geist-Pixel-Line" | "Geist-Pixel-Sqr" | "Sono" | "Red-Hat-Mono" | "Red-Hat-Mono-Italic";


//$ Models ----------------------------------------- */
export interface AppFontDefinitionTemp {
    fontfamily: FontFamilyOpt;
    varfont: boolean;
    italicfont: boolean;
    lvlwghts: TxtLvlWghtMapTemp[];
}

export interface TxtLvlWghtMapTemp {
    lvlname: TextLevelOpt;
    varwghtval: number;
    staticwghtval: AppFontFaces;
}



//& DEFINITIONS ---------------------------------------------------------------------- */
//% Aleo ------------------------------------------------------------- */
export const FONTCFG_ALEO: AppFontDefinitionTemp = {
    fontfamily: "Aleo",
    varfont: true,
    italicfont: true,
    lvlwghts: [
        { lvlname: "h2",   varwghtval: 780, staticwghtval: "" },
        { lvlname: "h3",   varwghtval: 730, staticwghtval: "" },
        { lvlname: "h4",   varwghtval: 450, staticwghtval: "" },
        { lvlname: "qt",   varwghtval: 380, staticwghtval: "" },
        { lvlname: "reg",  varwghtval: 375, staticwghtval: "" }
    ]
}

//% Be-Vietnam-Pro ------------------------------------------------------------- */
export const FONTCFG_BE_VIETNAM_PRO: AppFontDefinitionTemp = {
    fontfamily: "Be-Vietnam-Pro",
    varfont: true,
    italicfont: true,
    lvlwghts: [
        { lvlname: "h0",   varwghtval: 900, staticwghtval: "" },
        { lvlname: "h4",   varwghtval: 200, staticwghtval: "" }
    ]
}

//% Mulish ------------------------------------------------------------- */
export const FONTCFG_MULISH: AppFontDefinitionTemp = {
    fontfamily: "Mulish",
    varfont: true,
    italicfont: true,
    lvlwghts: [
        { lvlname: "h0",   varwghtval: 930, staticwghtval: "" },
        { lvlname: "h1",   varwghtval: 900, staticwghtval: "" },
        { lvlname: "h2",   varwghtval: 690, staticwghtval: "" },
        { lvlname: "h3",   varwghtval: 670, staticwghtval: "" },
        { lvlname: "h4",   varwghtval: 430, staticwghtval: "" },
        { lvlname: "tab",  varwghtval: 370, staticwghtval: "" },
        { lvlname: "tbar", varwghtval: 490, staticwghtval: "" },
        { lvlname: "bold", varwghtval: 800, staticwghtval: "" },
        { lvlname: "reg",  varwghtval: 360, staticwghtval: "" }
    ]
}

//% Geist-Pixel-Line ------------------------------------------------------------- */
export const FONTCFG_GEIST_PX_LN: AppFontDefinitionTemp = {
    fontfamily: "Geist-Pixel-Line",
    varfont: true,
    italicfont: false,
    lvlwghts: [
        { lvlname: "h0",   varwghtval: 400, staticwghtval: "" },
        { lvlname: "h1",   varwghtval: 400, staticwghtval: "" },
        { lvlname: "h2",   varwghtval: 400, staticwghtval: "" },
        { lvlname: "h3",   varwghtval: 400, staticwghtval: "" },
        { lvlname: "h4",   varwghtval: 400, staticwghtval: "" }
    ]
}

//% Geist-Pixel-Sqr ------------------------------------------------------------- */
export const FONTCFG_GEIST_PX_SQR: AppFontDefinitionTemp = {
    fontfamily: "Geist-Pixel-Sqr",
    varfont: true,
    italicfont: false,
    lvlwghts: [
        { lvlname: "h0",   varwghtval: 400, staticwghtval: "" },
        { lvlname: "h1",   varwghtval: 400, staticwghtval: "" },
        { lvlname: "h2",   varwghtval: 400, staticwghtval: "" },
        { lvlname: "h3",   varwghtval: 400, staticwghtval: "" },
        { lvlname: "h4",   varwghtval: 400, staticwghtval: "" }
    ]
}

//% Sono ------------------------------------------------------------- */
export const FONTCFG_SONO: AppFontDefinitionTemp = {
    fontfamily: "Sono",
    varfont: true,
    italicfont: false,
    lvlwghts: [
        { lvlname: "h1",   varwghtval: 500, staticwghtval: "" },
        { lvlname: "h2",   varwghtval: 520, staticwghtval: "" },
        { lvlname: "h3",   varwghtval: 445, staticwghtval: "" },
        { lvlname: "h4",   varwghtval: 510, staticwghtval: "" },
        { lvlname: "cnav", varwghtval: 385, staticwghtval: "" },
        { lvlname: "btn",  varwghtval: 410, staticwghtval: "" },
        { lvlname: "tag",  varwghtval: 430, staticwghtval: "" }
    ]
}

//% Red-Hat-Mono ------------------------------------------------------------- */
export const FONTCFG_RED_HAT_MONO: AppFontDefinitionTemp = {
    fontfamily: "Red-Hat-Mono",
    varfont: true,
    italicfont: true,
    lvlwghts: [
        { lvlname: "bold", varwghtval: 700, staticwghtval: "" },
        { lvlname: "reg",  varwghtval: 440, staticwghtval: "" }
    ]
}


//) ALL FONTS ------------------------------------------------------------- */
export const APP_FONTS: AppFontDefinitionTemp[] = [ FONTCFG_ALEO, FONTCFG_BE_VIETNAM_PRO, FONTCFG_GEIST_PX_LN, FONTCFG_GEIST_PX_SQR, FONTCFG_MULISH, FONTCFG_RED_HAT_MONO, FONTCFG_SONO ];