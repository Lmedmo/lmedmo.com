import type { AppConfigTemp } from "$lib/config";
import { asset } from "$app/paths";
import { ALL_PAGECFGS, APP_FONTS, APP_TEXT_LEVELS, APP_BASELINE_FONTSIZE } from '$lib/config';


//) * App Configuration Object * ------------------------------------------------------- */
export const AppConfig: AppConfigTemp = {
    icon: {
        key: "icon",
        src: asset("/icons/_ui/_projx/v3.5.4-lmedmo--0f-alt_bw-x1-0br-256p.png"),
        alt: "app-icon",
        color: "#4d4d4d"
    },
    contentmaxwidth: 1300,
    desktopminwidth: 720,
    text: {
        baselinefontsize: APP_BASELINE_FONTSIZE,
        levels: APP_TEXT_LEVELS
    },
    fonts: APP_FONTS,
    pages: ALL_PAGECFGS,
    rt_pages: [
        {
            id: 0,
            page_id: 1,
            default_redirect_page_id: 2
        }
    ]
};
