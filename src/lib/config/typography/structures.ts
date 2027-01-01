
//$ Options ----------------------------------------- */
export type FontFamilyOpt = "Aleo" | "Be-Vietnam-Pro" | "Mulish" | "Geist-Pixel-Line" | "Geist-Pixel-Sqr" | "Sono" | "Red-Hat-Mono" | string;

export type TextLevelOpt = "h0" | "h1" | "h2" | "h3" | "h4" | "cnav" | "tab" | "tbar" | "btn" | "tag" | "qt" | "bold" | "reg" | "none" | string;

export type FontStyleOpt = "normal" | "italic" | string;

export type TextAlignOpt = "left" | "center" | "right" | string;


//> Models (Templates) ----------------------------------------- */
export interface AppFontDefinitionTemp {
    fontfamily: FontFamilyOpt;
    varfont: boolean;
    italicfont: boolean;
    hdr?: TxtStyleDefTemp;
    mhdr?: TxtStyleDefTemp;
    hi?: TxtStyleDefTemp;
    mi?: TxtStyleDefTemp;
    hii?: TxtStyleDefTemp;
    mii?: TxtStyleDefTemp;
    hiii?: TxtStyleDefTemp;
    miii?: TxtStyleDefTemp;
    hiv?: TxtStyleDefTemp;
    miv?: TxtStyleDefTemp;
    cnav?: TxtStyleDefTemp;
    tab?: TxtStyleDefTemp;
    tbar?: TxtStyleDefTemp;
    btn?: TxtStyleDefTemp;
    tag?: TxtStyleDefTemp;
    qt?: TxtStyleDefTemp;
    bold?: TxtStyleDefTemp;
    reg: TxtStyleDefTemp;
}

//% NEW (Template to replace 'TxtLvlWghtMapTemp' & 'TextLevelDefTemp ) ----------------------------------------- */
export interface TxtStyleDefTemp {
    style: FontStyleOpt;
    sz: number;
    msz?: number; // mobile size, applied by Txt; same as sz if not given
    wght: number;
    letspace: number;
}

// export interface TxtLvlWghtMapTemp {
//     lvlname: TextLevelOpt;
//     varwghtval: number;
// }
export interface TextLevelDefTemp {
    name: TextLevelOpt;
    sz: number;
}

export interface AppTextCfgTemp {
    baselinefontsize: number;
    levels: TextLevelDefTemp[];
}

export interface TextBlockCfgTemp {
    fontlvloptvals?: TxtStyleDefTemp; // TODO: Implement this and remove 'fontfam', 'letspace', 'size' and 'wght' from this model.
    fontfam: FontFamilyOpt;
    lvl?: TextLevelOpt;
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
