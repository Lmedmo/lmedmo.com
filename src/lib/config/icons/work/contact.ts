import { asset } from "$app/paths";
import type { AppIconTemp } from "$lib/config";


const CONTACT_PATH: string = "/icons/_work/_contact";

export const EMAIL_ICON: AppIconTemp = {
    key: "email",
    src: asset(`${CONTACT_PATH}/email/v3.4-email--3d-std-x1-195br-256p.png`),
    alt: "email-icon",
    color: "#4d4d4d"
}
export const PHONE_ICON: AppIconTemp = {
    key: "phone",
    src: asset(`${CONTACT_PATH}/phone/v3.4-phone--3d-std-x1-195br-256p.png`),
    alt: "phone-icon",
    color: "#4d4d4d"
}
export const MESSAGE_ICON: AppIconTemp = {
    key: "message",
    src: asset(`${CONTACT_PATH}/message/v3.4-message--3d-std-x1-195br-256p.png`),
    alt: "message-icon",
    color: "#4d4d4d"
}

export const CONTACT_ICONS: AppIconTemp[] = [ 
    EMAIL_ICON,
    PHONE_ICON,
    MESSAGE_ICON
];