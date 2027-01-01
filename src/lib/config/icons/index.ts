// Imported from the files directly: going through '#lib/config' would be circular
import { ABOUT_ICONS } from './about';
import { COMMON_ICONS } from './common';
import { CUSTOM_ICONS, QUESTION_L_ICON } from './custom';
import { TECH_ICONS } from './tech';
import { UI_ICONS } from './ui';

export * from './about';
export * from './common';
export * from './custom';
export * from './tech';
export * from './ui';


//) Models ------------------------------------------------------------- */
export type AppIconStyleOpt = "cnav" | "h0" | "h1" | "h2" | "h3" | "h4" | "mh0" | "mh1" | "mh2" | "mh3" | "mobl" | "link" | "side" | "tbar" | "ttab" | "btn" | "tag";

export interface AppIconTemp {
    key: string;
    pack: string;
    alt: string;
    color: string;
    boostcontrast?: boolean;
}


export const DEFAULT_ICON: AppIconTemp = QUESTION_L_ICON;



//$ OLD CODE ----------------------------------------------------------------- //
export interface AppIconStyleTemp {
    xy: number;
    br: number;
    pad?: number;
    shd: string;
}



export function buildset(iconsets: AppIconTemp[][]){
    console.log("[fn]: 'buildset' [arg]: 'iconsets' = ", iconsets);

  // Flatten the array of icon sets into a single array of icons
    let superset: AppIconTemp[] = [];

    for (let set of iconsets){
        set.forEach((i) => {superset.push(i)});
    }

    console.log("[fn]: 'buildset' [result]: 'superset' = ", superset);

    return superset
}
export function geticonstyle(opt: AppIconStyleOpt): AppIconStyleTemp {
    let xy: number, br: number, shd: string;

    switch (opt) {
        case "cnav": {
			xy = 96; br = 18.28; shd = "none"; break;
        }
        case "h0": {
			xy = 96; br = 18.28; shd = "5.152px 5.152px 19.318px 0 rgba(0, 0, 0, 0.15)"; break;
		}
        case "h1": {
        	xy = 80; br = 20; shd = "5.152px 5.152px 19.318px 0 rgba(0, 0, 0, 0.15)"; break;
        }
		case "h2": {
            xy = 64; br = 15; shd = "5.152px 5.152px 19.318px 0 rgba(0, 0, 0, 0.15)"; break;
        }
		case "h3": {
			xy = 50; br = 11; shd = "4px 4px 15px 0 rgba(0, 0, 0, 0.15)"; break;
		}
		case "h4": {
            xy = 26; br = 9; shd = "0.586px 0.586px 1.758px 0 rgba(61, 61, 61, 0.15)"; break;
        }
		case "mh0": {
  		  	xy = 75; br = 14.28; shd = "5.152px 5.152px 19.318px 0 rgba(0, 0, 0, 0.15)"; break;
  		}
		case "mh1": {
  		  	xy = 62; br = 14.28; shd = "5.152px 5.152px 19.318px 0 rgba(0, 0, 0, 0.15)"; break;
  		}
		case "mh2": {
            xy = 50; br = 12.19; shd = "5.152px 5.152px 19.318px 0 rgba(0, 0, 0, 0.15)"; break;
        }
		case "mh3": {
			xy = 38; br = 8.76; shd = "4px 4px 15px 0 rgba(0, 0, 0, 0.15)"; break;
		}
		case "mobl": {
            xy = 48; br = 0; shd = "none"; break;
		}
		case "link": {
            xy = 40; br = 0; shd = "none"; break;
        }
		case "side": {
            xy = 40; br = 8; shd = "1px 1px 3px 0 rgba(37, 37, 37, 0.25)"; break;
        }
        case "tbar": {
            xy = 40; br = 0; shd = "none"; break;
		}
		case "ttab": {
            xy = 36; br = 0; shd = "none"; break;
        }
        case "btn": {
            xy = 28; br = 0; shd = "0.9px 0.6px 1.5px 0 rgba(48, 48, 48, 0.30)"; break;
        }
        case "tag": {
            xy = 22; br = 4.19; shd = "0.8px 0.8px 1.5px 0 rgba(48, 48, 48, 0.30)"; break;
        }
		default: {
			xy = 0; br = 0; shd = ""; break;
        }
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


export const ALL_ICONS: AppIconTemp[] = buildset([
    ABOUT_ICONS,
    COMMON_ICONS,
    CUSTOM_ICONS,
    TECH_ICONS,
    UI_ICONS
]);


// export const APP_ICON: AppIconTemp = {
//     key: "icon",
//     src: LMEDMOSITE_ICON.src,
//     alt: "app-icon",
//     color: "#4d4d4d"
// };


// export const CAREER_STDICON: AppIconTemp = {
//     key: "icon",
//     // src: asset(`${PG_PATH}/v3.5.0-career--3d-std-x1-195br-256p.png`),
//     alt: "employment-icon",
//     color: "#F7DC6E"
// }
// export const CAREER_TBARICON: AppIconTemp = {
//     key: "tbar_career",
//     // src: asset(`${PG_PATH}/v3.5.3-career--0f-alt_inv-o1-0br-256p.png`),
//     alt: "employment-icon-flat-45px",
//     color: "#F7DC6E"
// }
// export const SKILLS_STDICON: AppIconTemp = {
//     key: "icon",
//     // src: asset(`${PG_PATH}/v3.5.0-skills--3d-std-x1-195br-256p.png`),
//     alt: "skills-icon",
//     color: "#FF3030"
// }
// export const SKILLS_TBARICON: AppIconTemp = {
//     key: "tbar_skills",
//     // src: asset(`${PG_PATH}/v3.5.2-skills--0f-alt_inv-o1-0br-256p.png`),
//     alt: "skills-icon-flat-45px",
//     color: "#FF3030"
// }
// export const REFS_STDICON: AppIconTemp = {
//     key: "icon",
//     // src: asset(`${PG_PATH}/v3.5.0-reference--3d-std-x1-195br-256p.png`),
//     alt: "references-icon",
//     color: "#B300D3"
// }
// export const REFS_TBARICON: AppIconTemp = {
//     key: "tbar_refs",
//     // src: asset(`${PG_PATH}/v3.5.2-reference--0f-alt_inv-o1-0br-256p.png`),
//     alt: "references-icon-flat-45px",
//     color: "#B300D3"
// }
// export const PROJ_STDICON: AppIconTemp = {
//     key: "icon",
//     // src: asset(`${PG_PATH}/v3.5.0-projects--3d-std-x1-195br-256p.png`),
//     alt: "projects-icon",
//     color: "#FF6B00"
// }
// export const PROJ_TBARICON: AppIconTemp = {
//     key: "tbar_proj",
//     // src: asset(`${PG_PATH}/v3.5.2-projects--0f-alt_inv-o1-0br-256p.png`),
//     alt: "projects-icon-flat-45px",
//     color: "#FF6B00"
// }
// export const CERTS_STDICON: AppIconTemp = {
//     key: "icon",
//     // src: asset(`${PG_PATH}/v3.5.0-certificate--3d-std-x1-195br-256p.png`),
//     alt: "certification-icon",
//     color: "#11CC00"
// }
// export const CERTS_TBARICON: AppIconTemp = {
//     key: "tbar_certs",
//     // src: asset(`${PG_PATH}/v3.5.2-certificate--0f-alt_inv-o1-0br-256p.png`),
//     alt: "certification-icon-flat-45px",
//     color: "#11CC00"
// }
// export const EDU_STDICON: AppIconTemp = {
//     key: "icon",
//     // src: asset(`${PG_PATH}/v3.5.0-education--3d-std-x1-195br-256p.png`),
//     alt: "education-icon",
//     color: "#0040FF"
// }
// export const EDU_TBARICON: AppIconTemp = {
//     key: "tbar_edu",
//     // src: asset(`${PG_PATH}/v3.5.3-education--0f-alt_inv-o1-0br-256p.png`),
//     alt: "education-icon-flat-45px",
//     color: "#0040FF"
// }