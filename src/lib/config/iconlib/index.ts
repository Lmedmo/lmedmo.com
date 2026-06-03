import { asset } from "$app/paths";
import {
    LMEDMOSITE_ICON,
    COMMERCE_ICONS,
    EDU_ICONS,
    FINANCE_ICONS,
    FOODBEV_ICONS,
    HEALTH_ICONS,
    NATURE_ICONS,
    SOCIAL_ICONS,
    TECH_ICONS,
    UI_ICONS,
    WORK_ICONS
} from "$lib/config"

export * from './commerce';
export * from './edu';
export * from './finance';
export * from './foodbev';
export * from './health';
export * from './nature';
export * from './social';
export * from './tech';
export * from './ui';
export * from './work';


//) Models ------------------------------------------------------------- */
export type AppIconStyleOpt = "phdr" | "cnav" | "h1" | "h2" | "h3" | "alt_h1" | "mobl" | "side" | "tbar" | "hbtn" | "h4" | "btn" | "tab" | "tag";

export interface AppIconTemp {
    key: string;
    src: string;
    alt: string;
    color: string;
    boostcontrast?: boolean;
}
export interface AppIconStyleTemp {
    xy: number;
    br: number;
    pad?: number;
    shd: string;
}



//> Methods: ------------------------------------------------------------ */
export function buildset(iconsets: AppIconTemp[][]){
    console.log("[fn]: 'buildset' [arg]: 'iconsets' = ", iconsets);
    
    let superset: AppIconTemp[] = [];
    
    for (let set of iconsets){
        set.forEach((i) => {superset.push(i)});
    }
    
    console.log("[fn]: 'buildset' [result]: 'superset' = ", superset);
    
    return superset
}

export const ALL_ICONS: AppIconTemp[] = buildset([
    COMMERCE_ICONS,
    EDU_ICONS,
    FINANCE_ICONS,
    FOODBEV_ICONS,
    HEALTH_ICONS,
    NATURE_ICONS,
    SOCIAL_ICONS,
    TECH_ICONS,
    UI_ICONS,
    WORK_ICONS
]);

export function getpanestyle(opt: AppIconStyleOpt): AppIconStyleTemp {
    let pad: number, br: number, shd: string;
    
    switch (opt) {
        case "h1": { br = 22; pad = 6; shd = "5.152px 5.152px 19.318px 0 rgba(0, 0, 0, 0.15)"; break; }
        case "h2": { br = 18; pad = 5; shd = "5.152px 5.152px 19.318px 0 rgba(0, 0, 0, 0.15)"; break; }
        case "h3": { br = 15; pad = 4; shd = "4px 4px 15px 0 rgba(0, 0, 0, 0.15)"; break; }
        default:   { br = 0;  pad = 0; shd = ""; break; }
    }

    return { xy: 0, br, pad, shd }
}

export function geticonstyle(opt: AppIconStyleOpt, usepaneshd: boolean): AppIconStyleTemp {
    let xy: number, br: number, shd: string;

    switch (opt) {
        case "phdr": {
            xy = 96; br = 18.28; shd = "5.152px 5.152px 19.318px 0 rgba(0, 0, 0, 0.15)"; break;
        }
        case "cnav": { 
            xy = 96; br = 18.28; shd = "none";
            // shd = "5.152px 5.152px 19.318px 0 rgba(0, 0, 0, 0.15)";
            break;
        }
        case "h1": { 
            xy = 75; br = 14.28;
            shd = (usepaneshd) ? "1.172px 1.172px 2.344px 0 rgba(37, 37, 37, 0.20)" : "5.152px 5.152px 19.318px 0 rgba(0, 0, 0, 0.15)";
            break;
        }
        case "h2": { 
            xy = 64; br = 12.19;
            shd = (usepaneshd) ? "1px 1px 2px 0 rgba(37, 37, 37, 0.20)" : "5.152px 5.152px 19.318px 0 rgba(0, 0, 0, 0.15)";
            break;
        }
        case "alt_h1": { 
            xy = 58; br = 0; shd = "none";
            // shd = "1.5px 1.5px 3px 0 rgba(37, 37, 37, 0.35)";
            break;
        }
        case "h3": { 
            xy = 46; br = 8.76;
            shd = (usepaneshd) ? "0.5px 0.5px 1.5px 0 rgba(37, 37, 37, 0.20)" : "4px 4px 15px 0 rgba(0, 0, 0, 0.15)";
            break;
        }
        case "side": {
            xy = 42; br = 8; shd = "1px 1px 3px 0 rgba(37, 37, 37, 0.25)"; break;
        }
        case "mobl": { xy = 42; br = 0; shd = "none"; break; }
        case "tbar": { 
            xy = 42; br = 0; shd = "none";
            // shd = "box-shadow: 0.25px 0.75px 1px 0 rgba(37, 37, 37, 0.20);";
            break;
        }
        case "hbtn": {
            xy = 40; br = 0; shd = "0.25px 0.75px 1px 0 rgba(37, 37, 37, 0.20)"; break;
        }
        case "h4": {
            xy = 26; br = 7.57;
            shd = "0.586px 0.586px 1.758px 0 rgba(61, 61, 61, 0.15)";
            break;
        }
        case "btn": {
            xy = 22; br = 0; shd = "0.9px 0.6px 1.5px 0 rgba(48, 48, 48, 0.30)"; break;
        }
        case "tag": { 
            xy = 22; br = 4.19; shd = "0.6px 0.4px 2px 0 rgba(32, 32, 32, 0.20)"; break;
        }
        case "tab": { xy = 20; br = 0; shd = "none";
            // shd = "0.9px 0.7px 1px 0 rgba(32, 32, 32, 0.35)";
            break;
        }
        default: { xy = 0; br = 0; shd = ""; break; }
    }
    
    return { xy, br, shd }
}

export function findicon(iconkey: string): AppIconTemp {
    let key = (iconkey === "phdr" || iconkey === "cnav") ? "icon" : iconkey;

    let icon = ALL_ICONS.find(i => i.key === key);

    if (!icon) {
        console.warn(`[fn]: findicon, [warn]: Icon with key "${key}" not found. Returning default icon.`);
        icon = DEFAULT_ICON;
    }
    
    return icon
}



//$ Declarations: ----------------------------------------------------- */
export const APP_ICON: AppIconTemp = {
    key: "icon",
    src: LMEDMOSITE_ICON.src, 
    alt: "app-icon",
    color: "#4d4d4d"
};

export const DEFAULT_ICON: AppIconTemp = {
    key: "default",
    src: asset(`/icons/_ui/v3.4-missing--0f-alt_vistmp-x1-0br-256p.png`), 
    alt: "missing-icon",
    color: "#4d4d4d"
};


// export const DEFAULT_ICON_STYLE: AppIconStyleTemp = { xy: 0, br: 0, shd: "" };
