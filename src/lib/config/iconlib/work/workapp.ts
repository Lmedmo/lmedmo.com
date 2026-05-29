import { asset } from "$app/paths";
import type { AppIconTemp } from "$lib/config";


const WORKAPP_PATH: string = "/icons/_work/_workapp";

export const WORKAPP_EVERI: AppIconTemp = {
    key: "everi",
    src: asset(`${WORKAPP_PATH}/everi/.png`),
    alt: "everi-icon",
    color: "#000000"
}
export const WORKAPP_FABI: AppIconTemp = {
    key: "fabi",
    src: asset(`${WORKAPP_PATH}/fabi/.png`),
    alt: "fabi-icon",
    color: "#000000"
}
export const WORKAPP_ITRAK: AppIconTemp = {
    key: "itrak",
    src: asset(`${WORKAPP_PATH}/itrak/.png`),
    alt: "itrak-icon",
    color: "#000000"
}
export const WORKAPP_LOYALTY: AppIconTemp = {
    key: "loyalty",
    src: asset(`${WORKAPP_PATH}/loyalty/.png`),
    alt: "loyalty-icon",
    color: "#000000"
}
export const WORKAPP_TRILOGY: AppIconTemp = {
    key: "trilogy",
    src: asset(`${WORKAPP_PATH}/trilogy/.png`),
    alt: "trilogy-icon",
    color: "#000000"
}
export const WORKAPP_UKG: AppIconTemp = {
    key: "ukg",
    src: asset(`${WORKAPP_PATH}/ukg/.png`),
    alt: "ukg-icon",
    color: "#000000"
}
export const WORKAPP_VECTOR: AppIconTemp = {
    key: "vector",
    src: asset(`${WORKAPP_PATH}/vector/.png`),
    alt: "vector-icon",
    color: "#000000"
}
export const WORKAPP_VERIDOCS: AppIconTemp = {
    key: "veridocs",
    src: asset(`${WORKAPP_PATH}/veridocs/.png`),
    alt: "veridocs-icon",
    color: "#000000"
}


export const WORKAPP_ICONS: AppIconTemp[] = [ 
    WORKAPP_EVERI,
    WORKAPP_FABI,
    WORKAPP_ITRAK,
    WORKAPP_LOYALTY,
    WORKAPP_TRILOGY,
    WORKAPP_UKG,
    WORKAPP_VECTOR,
    WORKAPP_VERIDOCS
];