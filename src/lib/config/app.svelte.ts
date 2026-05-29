import type { AppIconTemp, AppFontDefinitionTemp, AppTextCfgTemp, AppPageCfgTemp, AppRoutingPageCfgTemp } from "$lib/config";


//> Models ------------------------------------------------------- */
export interface AppStateTemp {
    page: AppPageCfgTemp;
}

export interface AppConfigTemp {
    icon: AppIconTemp;
    contentmaxwidth: number;
    desktopminwidth: number;
    text: AppTextCfgTemp;
    fonts: AppFontDefinitionTemp[];
    pages: AppPageCfgTemp[];
    rt_pages: AppRoutingPageCfgTemp[];
}