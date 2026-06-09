import { asset } from "$app/paths";
import type { AppIconTemp } from "$lib/config";


const CREDS_PATH: string = "/icons/_work/_creds";

export const TESTOUT_ICON: AppIconTemp = {
    key: "testoutsecpro",
    src: asset(`${CREDS_PATH}/testoutsecpro/v3.4-testout_sec_pro--3d-std-x1-195br-256p.png`),
    alt: "testout-securitypro-icon",
    color: "#EEAC2B"
};
export const KCTCSCERT_ICON: AppIconTemp = {
    key: "kctcscert",
    src: asset(`${CREDS_PATH}/kctcscert/v3.4-kctcscert--3d-std-x1-195br-256p.png`),
    alt: "kctcscert-icon",
    color: "#002D60"
};
export const USGOVOPM_ICON: AppIconTemp = {
    key: "usgovopm",
    src: asset(`${CREDS_PATH}/usgovopm/v3.4-usgov_opm--3d-std-x1-195br-256p.png`),
    alt: "usgov_opm-icon",
    color: "#002266"
};
export const NOCTI_ICON: AppIconTemp = {
    key: "nocti",
    src: asset(`${CREDS_PATH}/nocti/v3.4-nocti_cert--3d-std-x1-195br-256p.png`),
    alt: "nocti_cert-icon",
    color: "#064079"
};

export const CRED_ICONS: AppIconTemp[] = [ 
    TESTOUT_ICON,
    KCTCSCERT_ICON,
    USGOVOPM_ICON,
    NOCTI_ICON
];