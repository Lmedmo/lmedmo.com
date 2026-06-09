import { asset } from "$app/paths";
import type { AppIconTemp } from "$lib/config";


const TOOLS_PATH: string = "/icons/_work/_tools";

export const ADOBECC_ICON: AppIconTemp = {
    key: "adobe_cc",
    src: asset(`${TOOLS_PATH}/_adobe/cc/v3.4-cc--3d-alt_red-x1-195br-256p.png`),
    alt: "adobe-cc-icon",
    color: "#FF242C"
}
export const AUTODESK_ICON: AppIconTemp = {
    key: "autodesk",
    src: asset(`${TOOLS_PATH}/autodesk/v3.4-autodesk--3d-std-x1-195br-256p.png`),
    alt: "autodesk-icon",
    color: "#356EB9"
}
export const CREALITY_ICON: AppIconTemp = {
    key: "creality",
    src: asset(`${TOOLS_PATH}/creality/creality.png`),
    alt: "creality-icon",
    color: "#008134"
}
export const FIGMA_ICON: AppIconTemp = {
    key: "figma",
    src: asset(`${TOOLS_PATH}/figma/v3.4-figma--3d-alt_lt-x1-195br-256p.png`),
    alt: "figma-icon",
    color: "#F23D1A"
}
export const FLAMESHOT_ICON: AppIconTemp = {
    key: "flameshot",
    src: asset(`${TOOLS_PATH}/flameshot/flameshot.png`),
    alt: "flameshot-icon",
    color: "#AA26CF"
}
export const M365_ICON: AppIconTemp = {
    key: "m365",
    src: asset(`${TOOLS_PATH}/_microsoft/m365/v3.4-m365--3d-alt_lt-x1-195br-256p.png`),
    alt: "m365-icon",
    color: "#8C66BA"
}
export const NOTION_ICON: AppIconTemp = {
    key: "notion",
    src: asset(`${TOOLS_PATH}/notion/notion-1024px.png`),
    alt: "notion-icon",
    color: "#000000"
}
export const SKETCH_ICON: AppIconTemp = {
    key: "sketch",
    src: asset(`${TOOLS_PATH}/sketch/v3.4-sketch--3d-alt_dk-x1-195br-256p.png`),
    alt: "sketch-icon",
    color: "#FDAD00"
}
export const SPLINE_ICON: AppIconTemp = {
    key: "spline",
    src: asset(`${TOOLS_PATH}/spline/v3.4-spline--3d-std-x1-195br-256p.png`),
    alt: "spline-icon",
    color: "#36ecb5",
    boostcontrast: true
}


export const TOOL_ICONS: AppIconTemp[] = [ 
    ADOBECC_ICON,
    AUTODESK_ICON,
    CREALITY_ICON,
    FIGMA_ICON,
    FLAMESHOT_ICON,
    M365_ICON,
    NOTION_ICON,
    SKETCH_ICON,
    SPLINE_ICON
];