import { asset } from "$app/paths";
import type { AppIconTemp } from "$lib/config";


const SEC_PATH: string = "/icons/_tech/_infosec";

export const SEC_ICON: AppIconTemp = {
    key: "infosec",
    src: asset(`${SEC_PATH}/infosec/v3.4-infosec--3d-std-x1-195br-256p.png`),
    alt: "infosec-icon",
    color: "#FF5C00"
}
export const PENTEST_ICON: AppIconTemp = {
    key: "pentest",
    src: asset(`${SEC_PATH}/pentest/v3.4-pentest--3d-std-x1-195br-256p.png`),
    alt: "pentest-icon",
    color: "#FF5C00"
}
export const VULNDETECT_ICON: AppIconTemp = {
    key: "vulndetect",
    src: asset(`${SEC_PATH}/vulndetect/v3.4-vuln_detect--3d-std-x1-195br-256p.png`),
    alt: "vulnerability-detect-icon",
    color: "#FF5C00"
}
export const SECFIX_ICON: AppIconTemp = {
    key: "secfix",
    src: asset(`${SEC_PATH}/secfix/v3.4-vuln_fix--3d-std-x1-195br-256p.png`),
    alt: "secfix-icon",
    color: "#FF5C00"
}

export const BITWARDEN_ICON: AppIconTemp = {
    key: "bitwarden",
    src: asset(`${SEC_PATH}/bitwarden/v3.4-bitwarden--3d-std-x1-195br-256p.png`),
    alt: "bitwarden-icon",
    color: "#0048CE"
}


export const SEC_ICONS: AppIconTemp[] = [ 
    SEC_ICON,
    PENTEST_ICON,
    VULNDETECT_ICON,
    SECFIX_ICON,
    BITWARDEN_ICON
];