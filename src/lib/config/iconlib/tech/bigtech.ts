import { asset } from "$app/paths";
import type { AppIconTemp } from "$lib/config";


const BIGTECH_PATH: string = "/icons/_tech/_bigtech";

export const AMAZON_ICON: AppIconTemp = {
    key: "amazon",
    src: asset(`${BIGTECH_PATH}/amazon/v3.4.0-amazon_c--3d-std-x1-195br-256p.png`),
    alt: "amazon-icon",
    color: "#000000"
}
export const APPLE_ICON: AppIconTemp = {
    key: "apple",
    src: asset(`${BIGTECH_PATH}/apple/v3.4.0-apple_dk--3d-std-x1-195br-256p.png`),
    alt: "apple-icon",
    color: "#000000"
}
// export const GOOGLE_ICON: AppIconTemp = {
//     key: "google",
//     src: asset(`${BIGTECH_PATH}/google/.png`),
//     alt: "google-icon",
//     color: "#000000"
// }
export const MICROSOFT_ICON: AppIconTemp = {
    key: "microsoft",
    src: asset(`${BIGTECH_PATH}/microsoft/v3.4.0-microsoft_c--3d-std-x1-195br-256p.png`),
    alt: "microsoft-icon",
    color: "#000000"
}
// export const META_ICON: AppIconTemp = {
//     key: "meta",
//     src: asset(`${BIGTECH_PATH}/meta/.png`),
//     alt: "meta-icon",
//     color: "#000000"
// }

export const BIGTECH_ICONS: AppIconTemp[] = [ 
    AMAZON_ICON,
    APPLE_ICON,
    MICROSOFT_ICON
];