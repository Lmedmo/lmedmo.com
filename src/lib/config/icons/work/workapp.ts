import { asset } from "$app/paths";
import type { AppIconTemp } from "$lib/config";


const WORKAPP_PATH: string = "/icons/_work/_workapp";

export const EVERI_ICON: AppIconTemp = {
    key: "everi",
    src: asset(`${WORKAPP_PATH}/everi/.png`),
    alt: "everi-icon",
    color: "#000000"
}
export const FABI_ICON: AppIconTemp = {
    key: "fabi",
    src: asset(`${WORKAPP_PATH}/fabi/.png`),
    alt: "fabi-icon",
    color: "#000000"
}
export const ITRAK_ICON: AppIconTemp = {
    key: "itrak",
    src: asset(`${WORKAPP_PATH}/itrak/.png`),
    alt: "itrak-icon",
    color: "#000000"
}
export const LOYALTY_ICON: AppIconTemp = {
    key: "loyalty",
    src: asset(`${WORKAPP_PATH}/loyalty/.png`),
    alt: "loyalty-icon",
    color: "#000000"
}
export const TRILOGY_ICON: AppIconTemp = {
    key: "trilogy",
    src: asset(`${WORKAPP_PATH}/trilogy/.png`),
    alt: "trilogy-icon",
    color: "#000000"
}
export const UKG_ICON: AppIconTemp = {
    key: "ukg",
    src: asset(`${WORKAPP_PATH}/ukg/.png`),
    alt: "ukg-icon",
    color: "#000000"
}
export const VECTOR_ICON: AppIconTemp = {
    key: "vector",
    src: asset(`${WORKAPP_PATH}/vector/.png`),
    alt: "vector-icon",
    color: "#000000"
}
export const VERIDOCS_ICON: AppIconTemp = {
    key: "veridocs",
    src: asset(`${WORKAPP_PATH}/veridocs/.png`),
    alt: "veridocs-icon",
    color: "#000000"
}


export const WORKAPP_ICONS: AppIconTemp[] = [ 
    EVERI_ICON,
    FABI_ICON,
    ITRAK_ICON,
    LOYALTY_ICON,
    TRILOGY_ICON,
    UKG_ICON,
    VECTOR_ICON,
    VERIDOCS_ICON
];