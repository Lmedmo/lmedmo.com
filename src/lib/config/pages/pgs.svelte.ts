import type { AppIconTemp } from '#lib/config';
import { AppConfig, defaultAppPage } from '#lib/config';


//$ Models ------------------------------------------------------- */
export type SidebarDisplayOpt = "left" | "right" | "none";


export interface AppPageCfgTemp {
    id: number;
    url: string;
    redirects: boolean;
    name: string;
    iconset: AppPageIconSet;
    colors: AppPageColorSet;
    parent: number;
    sidebar?: AppPageSidebarCfgTemp;
}
export interface AppPageIconSet {
    std: AppIconTemp;
    alt: AppIconTemp;
    tabDark: AppIconTemp;
    tabLight: AppIconTemp;
}
export interface AppPageColorSet {
    main: string;
    btnGrad: string;
    vpaneGrad: string;
    // Optional viewpane tile overrides (a CSS blend mode and opacity), for gradients the default
    // tile blend can't lift, such as the near-white yellow on the Career page
    vpaneTile?: { blend?: string; opacity?: number; mblend?: string; mopacity?: number };
}
export interface AppPageSidebarCfgTemp {
    display: SidebarDisplayOpt;
    options: AppPageCfgTemp[];
    shown: boolean;
}
export interface AppRoutingPageCfgTemp {
    id: number;
    page_id: number;
    default_redirect_page_id: number;
}


//> Methods ------------------------------------------------------- */
export function isSelected(tabpage: AppPageCfgTemp, statepage: AppPageCfgTemp ): boolean {
    console.log("[fn]: isSelected, [args]: 'tabpage', 'statepage' = ", tabpage, statepage);

    if (tabpage.id === statepage.id) {
        console.log("[fn]: isSelected, [result]: true, [info]: 'statepage.id' matches 'tabpage.id'");
        return true;
    } else if (tabpage.id === 0) { // 'Home' tab
        if (statepage.id !== 0) {
            console.log("[fn]: isSelected, [result]: false, [info]: 'tabpage.id' = 0 and 'statepage.id' != 0");
            return false;
        }
    } else { // Not 'Home' tab  
        if (statepage.id === 0) { 
            console.log("[fn]: isSelected, [result]: false, [info]: 'tabpage.id' != 0 and 'statepage.id' = 0");
            return false;
        } else {
            let n: number = 1;
            let statePageNthParentID: number = statepage.parent;

            while (statePageNthParentID !== 0) {
                let statepageParent = AppConfig.pages.find((pg) => pg.id === statePageNthParentID);

                if (typeof statepageParent === "undefined") {
                    console.log("[fn]: isSelected, [info]: 'statepageParent' is undefined, breaking loop...");
                    break;
                }

                if (statepageParent.id === tabpage.id) {
                    console.log("[fn]: isSelected, [result]: true, [info]: statepageParent.id === tabpage.id");
                    return true;
                } else if (statepageParent.id === 0) {
                    console.log("[fn]: isSelected, [result]: false, [info]: statepageParent.id === 0");
                    return false;
                } else {
                    statePageNthParentID = statepageParent.parent;
                    n += 1;

                    console.log(`[fn]: isSelected, [info]: iterating loop... n += ${n}`);
                }
            }

            console.log("[fn]: isSelected, [result]: false, [info]: loop escaped without match");
            return false;
        }
    }
    console.log("[fn]: isSelected, [result]: false, [info]: no conditions met");
    return false;
}

//~ Used in Titlebar
export function getPageByUrl(url: string): AppPageCfgTemp {
    console.log("[fn]: getPageByUrl, [arg]: 'url' = ", url);

    let page = AppConfig.pages.find((pg) => pg.url === url);

    if (typeof(page) === "undefined") {
        console.log("[fn]: getPageByUrl, [result]: defaultAppPage(), [info]: 'page' is undefined");

        return defaultAppPage();
    } else {
        console.log("[fn]: getPageByUrl, [result]: 'page' found = ", page);

        return page;
    }
}


//) Default ('AppState') ---------------------------------- */
