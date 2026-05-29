import type { AppConfigTemp } from "$lib/config";
import { asset } from "$app/paths";
import { APP_TEXTCFG, APP_FONTS } from './fontlib';
import { ALL_PAGECFGS } from './pages'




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
    text: APP_TEXTCFG,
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