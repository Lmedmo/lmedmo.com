import type { TextBlockCfgTemp, FontStyleOpt, TextAlignOpt } from "./structures";
import { REG_SZ } from './definitions';


//> Methods: ------------------------------------------------------------ */
export function to_txtstyle(t: TextBlockCfgTemp): string {
    let flovs = t.fontlvloptvals;
    let face: string = t.fontfam;

    let sz: number = t.size ? t.size : REG_SZ;
    let wght: number = t.wght ? t.wght : 300;
    let styl: FontStyleOpt = t.fontstyle ? t.fontstyle : "normal";
    let ls: number = t.letspace ? t.letspace : 0;

    let txtalign: TextAlignOpt = t.txtalign ? t.txtalign : "left";
    let txtshdw: string = t.shdwstyle ? t.shdwstyle : "none";
    
    if (flovs) {
        sz = flovs.sz;
        wght = flovs.wght;
        ls = flovs.letspace;
    }

    let txtstyle = `
        font-family: ${face};
        font-size: ${sz}px;
        font-weight: ${wght};
        font-style: ${styl};
        letter-spacing: ${ls}px;
        text-align: ${txtalign};
        text-shadow: ${txtshdw};
    `;

    if (!(t.polychromatic)){
        txtstyle += "color: " + (t.color ? t.color : "#404040") + ";";
    }
    
    if (t.fxstyle) {
        txtstyle += t.fxstyle;
    }

    console.log("[fn]: to_txtstyle, [textblockcfg]: 't' = ", t);
    console.log("[fn]: to_txtstyle, [txtstyle]: ", txtstyle);

    return txtstyle
}

// export function useLvlDefinition(lvl: TextLevelOpt, font: FontFamilyOpt, style: FontStyleOpt = "normal"): [number, string, string, boolean] {
    
//     const STDSZ: number = AppConfig.text.baselinefontsize;

//     let lvlsz: number = AppConfig.text.levels.find((l) => l.name === lvl)?.sz ?? STDSZ;
//     let lvlwght: string = "0";
//     let lvlface: string = "";
//     let includewghtstyle: boolean = true;

//     let italfont: boolean = false;
//     let ftypevar: boolean = false;

//     let fontdef: AppFontDefinitionTemp | undefined = AppConfig.fonts.find((f) => f.fontfamily === font);

//     if (typeof fontdef !== "undefined") {
//         ftypevar = fontdef.varfont; // true = 'variable'; false = 'static'
//         italfont = fontdef.italicfont;

//         let lvlwghtmap = fontdef.lvlwghts.find((w) => w.lvlname === lvl);

//         if (typeof lvlwghtmap !== "undefined") {
//             if (ftypevar) {
//                 lvlwght = "" + lvlwghtmap.varwghtval;
//                 lvlface = font;
//                 includewghtstyle = true;
//             } else {
//                 lvlwght = "0";
//                 lvlface = "";
//                 // lvlface = lvlwghtmap.staticwghtval;
//                 includewghtstyle = false;
//             }
//         } else {
//             console.warn(`
//                 [fn]: 'useLvlDefinition', [warn]: Level definition not found for 'lvl' = ${lvl} in the font-definition of '${font}'. Returning font as face, and setting wght to 0.
//             ;
//             lvlwght = "0";
//             lvlface = font;
//             includewghtstyle = false;
//         }
//     } else {
//         console.warn(`
//             [fn]: useLvlDefinition', [warn]: Definition not found for 'font' = ${font}. Returning default values [sz, wght, face, includewghtstyle] = [${lvlsz}, ${lvlwght}, ${lvlface}, ${includewghtstyle}].
//         ;
//     }

//     if (style === "italic" && italfont) {
//         lvlface += "-Italic";
//     }

//     return  [lvlsz, lvlwght, lvlface, includewghtstyle]
// }

// function derivetxtstylevalues(t: TextBlockCfgTemp): [number, string, string, boolean] {
//     console.log("[fn]: derivetxtstylevalues, [textblockcfg]: 't' = ", t);
//     // -- If textlevel is not provided in the text block config, determine size from value proivided (if exists) or baseline (if not). -- */
//     let sz: number;
//     let wght: string;
//     let face: string;
//     let includeWghtStyle: boolean;
//     if (typeof(t.size) === "undefined"){
//         sz = AppConfig.text.baselinefontsize;
//     } else {
//         sz = t.size;
//     }

//     if (typeof(t.wght) === "undefined"){
//         wght = "0";
//         includeWghtStyle = false;
//     } else {
//         wght = "" + t.wght;
//         includeWghtStyle = true;
//     }

//     face = t.fontfam;

//     let ftypevar = AppConfig.fonts.find((f) => f.fontfamily === t.fontfam)?.varfont;

//     if (typeof ftypevar !== "undefined" && !ftypevar && includeWghtStyle) {
//         face += "-" + wght;
//         includeWghtStyle = false;
//     }

//     let italfont = AppConfig.fonts.find((f) => f.fontfamily === t.fontfam)?.italicfont;

//     if (typeof italfont !== "undefined" && t.fontstyle && t.fontstyle === "italic" && italfont) {
//         face += "-Italic";
//     }
//     return [sz, wght, face, includeWghtStyle]
// }

