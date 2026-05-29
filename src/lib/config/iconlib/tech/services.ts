import { asset } from "$app/paths";
import type { AppIconTemp } from "$lib/config";


const SVC_PATH: string = "/icons/_tech/_services";

export const JELLYFIN_ICON: AppIconTemp = {
    key: "jellyfin",
    src: asset(`${SVC_PATH}/jellyfin/v3.4-jellyfin--3d-alt_dk-x1-195br-256p.png`),
    alt: "jellyfin-icon",
    color: "#bd67ff"
}
export const NEXTCLOUD_ICON: AppIconTemp = {
    key: "nextcloud",
    src: asset(`${SVC_PATH}/nextcloud/v3.4-nextcloud--3d-std-x1-195br-256p.png`),
    alt: "nextcloud-icon",
    color: "#0082C9"
}
export const RUSTDESK_ICON: AppIconTemp = {
    key: "rustdesk",
    src: asset(`${SVC_PATH}/rustdesk/v3.4-rustdesk--3d-std-x1-195br-256p.png`),
    alt: "rustdesk-icon",
    color: "#009AF2"
}


export const SVC_ICONS: AppIconTemp[] = [ 
    JELLYFIN_ICON,
    NEXTCLOUD_ICON,
    RUSTDESK_ICON
];