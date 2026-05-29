import { asset } from "$app/paths";
import type { AppIconTemp } from "$lib/config";


const SOCIAL_PATH: string = "/icons/_social";

export const LINK_ICON: AppIconTemp = {
    key: "link",
    src: asset(`${SOCIAL_PATH}/link/v3.4-link--3d-std-x1-195br-256p.png`),
    alt: "link-icon",
    color: "#FFFFFF"
}
export const DISCORD_ICON: AppIconTemp = {
    key: "discord",
    src: asset(`${SOCIAL_PATH}/discord/v3.4-discord--3d-std-x1-195br-256p.png`),
    alt: "discord-icon",
    color: "#5865F2"
}
export const LINKEDIN_ICON: AppIconTemp = {
    key: "linkedin",
    src: asset(`${SOCIAL_PATH}/linkedin/v3.4-linkedin--3d-std-x1-195br-256p.png`),
    alt: "linkedin-icon",
    color: "#0077B5"
}
export const X_ICON: AppIconTemp = {
    key: "x",
    src: asset(`${SOCIAL_PATH}/x/v3.4-x--3d-std-x1-195br-256p.png`),
    alt: "x-icon",
    color: "#202020"
}

export const SOCIAL_ICONS: AppIconTemp[] = [ 
    LINK_ICON,
    DISCORD_ICON,
    LINKEDIN_ICON,
    X_ICON
];