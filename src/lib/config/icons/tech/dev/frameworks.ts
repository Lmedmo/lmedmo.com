import { asset } from "$app/paths";
import type { AppIconTemp } from "$lib/config";


const FRAMEWORK_PATH: string = "/icons/_tech/_dev/_frameworks";

export const DENO_ICON: AppIconTemp = {
    key: "deno",
    src: asset(`${FRAMEWORK_PATH}/deno/v3.4-deno--3d-std-x1-195br-256p.png`),
    alt: "deno-icon",
    color: "#252525"
}
export const DOTNET_ICON: AppIconTemp = {
    key: "dotnet",
    src: asset(`${FRAMEWORK_PATH}/dotnet/v3.4-dotnet--3d-std-x1-195br-256p.png`),
    alt: "dotnet-icon",
    color: "#502BD3"
}
export const NODE_ICON: AppIconTemp = {
    key: "node",
    src: asset(`${FRAMEWORK_PATH}/node/v3.4-node--3d-std-x1-195br-256p.png`),
    alt: "node-icon",
    color: "#1FAF00"
}
export const JAVAFX_ICON: AppIconTemp = {
    key: "javafx",
    src: asset(`${FRAMEWORK_PATH}/javafx/v3.4.1-java_fx--3d-alt_aqua-x1-195br-256p.png`),
    alt: "javafx-icon",
    color: "#FF9124"
}
export const SCENEBLDR_ICON: AppIconTemp = {
    key: "scenebuilder",
    src: asset(`${FRAMEWORK_PATH}/scenebuilder/v3.4-scenebuilder--3d-std-x1-195br-256p.png`),
    alt: "scenebuilder-icon",
    color: "#FC4800"
}
export const SVELTE_ICON: AppIconTemp = {
    key: "svelte",
    src: asset(`${FRAMEWORK_PATH}/svelte/v3.4-svelte--3d-alt_clr-x1-195br-256p.png`),
    alt: "svelte-icon",
    color: "#FF3E00"
}
export const TAURI_ICON: AppIconTemp = {
    key: "tauri",
    src: asset(`${FRAMEWORK_PATH}/tauri/v3.4-tauri--3d-alt_dk-x1-195br-256p.png`),
    alt: "tauri-icon",
    color: "#13DAEC",
    boostcontrast: true
}
// export const VITE_ICON: AppIconTemp = {
//     key: "vite",
//     src: asset(`${FRAMEWORK_PATH}/vite/.png`),
//     alt: "vite-icon",
//     color: "#13DAEC",
//     boostcontrast: true
// }
export const XAMP_ICON: AppIconTemp = {
    key: "xamp",
    src: asset(`${FRAMEWORK_PATH}/xamp/v3.4-xamp--3d-std-x1-195br-256p.png`),
    alt: "xamp-icon",
    color: "#FF791A"
}


export const DEVFW_ICONS: AppIconTemp[] = [ 
    DENO_ICON,
    DOTNET_ICON,
    NODE_ICON,
    JAVAFX_ICON,
    SCENEBLDR_ICON,
    SVELTE_ICON,
    TAURI_ICON,
    XAMP_ICON
];