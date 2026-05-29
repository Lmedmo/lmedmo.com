import { asset } from "$app/paths";
import type { AppIconTemp } from "$lib/config";


const APPSTORE_PATH: string = "/icons/_tech/_appstores";

export const APPSTORE_ICON: AppIconTemp = {
    key: "appstore",
    src: asset(`${APPSTORE_PATH}/appstore/appstore--mac-1024p.png`),
    alt: "apple-appstore-icon",
    color: "#000000"
}
// export const MSSTORE_ICON: AppIconTemp = {
//     key: "msstore",
//     src: asset(`${APPSTORE_PATH}/msstore/.png`),
//     alt: "microsoft-store-icon",
//     color: "#000000"
// }
// export const GOOGLEPLAY_ICON: AppIconTemp = {
//     key: "googleplay",
//     src: asset(`${APPSTORE_PATH}/googleplay/.png`),
//     alt: "google-play-icon",
//     color: "#000000"
// }

export const APPSTORE_ICONS: AppIconTemp[] = [ 
    APPSTORE_ICON,
];