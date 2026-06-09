import { asset } from "$app/paths";
import type { AppIconTemp } from "$lib/config";


const BROWSERS_PATH: string = "/icons/_tech/_browsers";

export const SAFARI_ICON: AppIconTemp = {
    key: "safari",
    src: asset(`${BROWSERS_PATH}/safari/safari.png`),
    alt: "apple-safari-icon",
    color: "#000000"
}
// export const CHROME_ICON: AppIconTemp = {
//     key: "chrome",
//     src: asset(`${BROWSERS_PATH}/chrome/.png`),
//     alt: "google-chrome-icon",
//     color: "#000000"
// }

export const BROWSER_ICONS: AppIconTemp[] = [ 
    SAFARI_ICON,
    // CHROME_ICON,
];