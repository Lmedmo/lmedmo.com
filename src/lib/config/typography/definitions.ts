import type { AppFontDefinitionTemp, TextLevelDefTemp, TextBlockCfgTemp } from "./structures";


//$ TEXTLVL DEFINITION ----------------------------------------- */
export const APP_TEXT_LEVELS: TextLevelDefTemp[] = [
    { name: "h0",   sz: 58 },
    { name: "h1",   sz: 48 },
    { name: "Mh1",  sz: 38 },
    { name: "h2",   sz: 38 }, 
    { name: "h3",   sz: 28 },
    { name: "Mh3",  sz: 24 },
    { name: "h4",   sz: 20 }, 
    { name: "cnav", sz: 19 },
    { name: "tbar", sz: 18 },
    { name: "tab",  sz: 18 },
    { name: "tag",  sz: 16 },
    { name: "btn",  sz: 17 },
    { name: "qt",   sz: 18 },
    { name: "bold", sz: 18 },
    { name: "reg",  sz: 18 }
];

export const APP_BASELINE_FONTSIZE: number = 18;

export const DEFAULT_TXT_CFG: TextBlockCfgTemp = {
    fontfam: "Mulish",
    lvl: "reg",
    size: APP_BASELINE_FONTSIZE,
    wght: 400,
    polychromatic: false,
    color: "#404040",
    fontstyle: "normal",
    letspace: 0,
    txtalign: "left",
    shdwstyle: "none",
    fxstyle: "",
    overridelvlwght: false,
};

export const HDR_SZ: number = 58;
export const H_I_SZ: number = 48;
export const M_I_SZ: number = 38;
export const H_II_SZ: number = 38;
export const H_III_SZ: number = 28;
export const M_III_SZ: number = 24;
export const H_IV_SZ: number = 20;
export const CNAV_SZ: number = 19;
export const TBAR_SZ: number = 18;
export const TAB_SZ: number = 18;
export const TAG_SZ: number = 16;
export const BTN_SZ: number = 17;
export const QT_SZ: number = 18;
export const BOLD_SZ: number = 18;
export const REG_SZ: number = 18;
export const M_REG_SZ: number = 17;


//& FONT DEFINITIONS ---------------------------------------------------------------------- */
//% Aleo ------------------------------------------------------------- */
export const FONTCFG_ALEO: AppFontDefinitionTemp = {
    fontfamily: "Aleo",
    varfont: true,
    italicfont: true,
    hii:  { style: "normal", sz: H_II_SZ,  wght: 780, letspace: 0 },
    hiii: { style: "normal", sz: H_III_SZ, wght: 730, letspace: 0 },
    hiv:  { style: "normal", sz: H_IV_SZ,  wght: 450, letspace: 0 },
    qt:   { style: "normal", sz: QT_SZ,    msz: M_REG_SZ, wght: 380, letspace: 0 },
    reg:  { style: "normal", sz: REG_SZ,   msz: M_REG_SZ, wght: 375, letspace: 0.72 }
}

//% Be-Vietnam-Pro ------------------------------------------------------------- */
export const FONTCFG_BE_VIETNAM_PRO: AppFontDefinitionTemp = {
    fontfamily: "Be-Vietnam-Pro",
    varfont: true,
    italicfont: true,
    hdr: {  style: "normal", sz: HDR_SZ,  wght: 900, letspace: 0 },
    hiv: {  style: "normal", sz: H_IV_SZ, wght: 200, letspace: 0 },
    reg: {  style: "normal", sz: REG_SZ,  wght: 300, letspace: 0 }
}

//% Mulish ------------------------------------------------------------- */
export const FONTCFG_MULISH: AppFontDefinitionTemp = {
    fontfamily: "Mulish",
    varfont: true,
    italicfont: true,
    hdr:  {  style: "normal", sz: HDR_SZ,   wght: 930, letspace: -0.58 },
    hi:   {  style: "normal", sz: H_I_SZ,   wght: 825, letspace: -0.48 },
    mi:   {  style: "normal", sz: M_I_SZ,   wght: 765, letspace: -1.14 },
    hii:  {  style: "normal", sz: H_II_SZ,  wght: 690, letspace: -1.14 },
    hiii: {  style: "normal", sz: H_III_SZ, wght: 670, letspace: -0.56 },
    miii: {  style: "normal", sz: M_III_SZ, wght: 670, letspace: 0 },
    hiv:  {  style: "normal", sz: H_IV_SZ,  wght: 430, letspace: 0 },
    tab:  {  style: "normal", sz: TAB_SZ,   wght: 260, letspace: 0.18 },
    tbar: {  style: "normal", sz: TBAR_SZ,  wght: 400, letspace: 0.18 },
    bold: {  style: "normal", sz: BOLD_SZ,  msz: M_REG_SZ, wght: 800, letspace: 0 },
    reg:  {  style: "normal", sz: REG_SZ,   msz: M_REG_SZ, wght: 360, letspace: 0.18 }
}

//% Geist-Pixel-Line ------------------------------------------------------------- */
export const FONTCFG_GEIST_PX_LN: AppFontDefinitionTemp = {
    fontfamily: "Geist-Pixel-Line",
    varfont: true,
    italicfont: false,
    hdr:  {  style: "normal", sz: HDR_SZ,   wght: 400, letspace: 0 },
    hi:   {  style: "normal", sz: H_I_SZ,   wght: 400, letspace: 0 },
    hii:  {  style: "normal", sz: H_II_SZ,  wght: 400, letspace: 0 },
    hiii: {  style: "normal", sz: H_III_SZ, wght: 400, letspace: 0 },
    hiv:  {  style: "normal", sz: H_IV_SZ,  wght: 400, letspace: 0 },
    reg:  {  style: "normal", sz: REG_SZ,   wght: 400, letspace: 0 }
}

//% Geist-Pixel-Sqr ------------------------------------------------------------- */
export const FONTCFG_GEIST_PX_SQR: AppFontDefinitionTemp = {
    fontfamily: "Geist-Pixel-Sqr",
    varfont: true,
    italicfont: false,
    hdr:  {  style: "normal", sz: HDR_SZ,   wght: 400, letspace: 0 },
    hi:   {  style: "normal", sz: H_I_SZ,   wght: 400, letspace: 0 },
    hii:  {  style: "normal", sz: H_II_SZ,  wght: 400, letspace: 0 },
    hiii: {  style: "normal", sz: H_III_SZ, wght: 400, letspace: 0 },
    hiv:  {  style: "normal", sz: H_IV_SZ,  wght: 400, letspace: 0 },
    reg:  {  style: "normal", sz: REG_SZ,   wght: 400, letspace: 0 }
}

//% Sono ------------------------------------------------------------- */
export const FONTCFG_SONO: AppFontDefinitionTemp = {
    fontfamily: "Sono",
    varfont: true,
    italicfont: false,
    hi:   {  style: "normal", sz: H_I_SZ,   wght: 500, letspace: -3.36 },
    hii:  {  style: "normal", sz: H_II_SZ,  wght: 520, letspace: 0 },
    hiii: {  style: "normal", sz: H_III_SZ, wght: 445, letspace: 0 },
    hiv:  {  style: "normal", sz: H_IV_SZ,  wght: 510, letspace: -0.4 },
    cnav: {  style: "normal", sz: CNAV_SZ,  wght: 385, letspace: -1.52 },
    btn:  {  style: "normal", sz: BTN_SZ,   wght: 400, letspace: 0 },
    tag:  {  style: "normal", sz: TAG_SZ,   wght: 430, letspace: -1.28 },
    reg:  {  style: "normal", sz: REG_SZ,   wght: 400, letspace: 0 }
}

//% Red-Hat-Mono ------------------------------------------------------------- */
export const FONTCFG_RED_HAT_MONO: AppFontDefinitionTemp = {
    fontfamily: "Red-Hat-Mono",
    varfont: true,
    italicfont: true,
    bold: {  style: "normal", sz: BOLD_SZ, wght: 700, letspace: 0 },
    reg:  {  style: "normal", sz: REG_SZ,  wght: 440, letspace: -0.36 }
}


//) ALL FONTS ------------------------------------------------------------- */
export const APP_FONTS: AppFontDefinitionTemp[] = [
    FONTCFG_ALEO,
    FONTCFG_BE_VIETNAM_PRO,
    FONTCFG_GEIST_PX_LN,
    FONTCFG_GEIST_PX_SQR,
    FONTCFG_MULISH,
    FONTCFG_RED_HAT_MONO,
    FONTCFG_SONO
];