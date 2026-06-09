import { asset } from "$app/paths";
import type { AppIconTemp } from "$lib/config";


const HOST_PATH: string = "/icons/_tech/_hosting";

export const ACME_ICON: AppIconTemp = {
    key: "acme",
    src: asset(`${HOST_PATH}/acme/v3.4-acme--3d-std-x1-195br-256p.png`),
    alt: "acme-icon",
    color: "#52E05E",
}
export const APACHE_ICON: AppIconTemp = {
    key: "apache",
    src: asset(`${HOST_PATH}/apache/v3.4-apache--3d-alt_lt-x1-195br-256p.png`),
    alt: "apache-icon",
    color: "#ea2052"
}
export const CADDY_ICON: AppIconTemp = {
    key: "caddy",
    src: asset(`${HOST_PATH}/caddy/v3.4-caddy--3d-std-x1-195br-256p.png`),
    alt: "caddy-icon",
    color: "#0099E5"
}
export const COOLIFY_ICON: AppIconTemp = {
    key: "coolify",
    src: asset(`${HOST_PATH}/coolify/v3.4-coolify--3d-std-x1-195br-256p.png`),
    alt: "coolify-icon",
    color: "#8C52FF"
}
export const LETSENCRYPT_ICON: AppIconTemp = {
    key: "letsencrypt",
    src: asset(`${HOST_PATH}/letsencrypt/v3.4-lets_encrypt--3d-std-x1-195br-256p.png`),
    alt: "letsencrypt-icon",
    color: "#003A70"
}
export const NGINX_ICON: AppIconTemp = {
    key: "nginx",
    src: asset(`${HOST_PATH}/nginx/v3.4-nginx--3d-std-x1-195br-256p.png`),
    alt: "nginx-icon",
    color: "#1DC924"
}

export const HOST_ICONS: AppIconTemp[] = [ 
    ACME_ICON,
    APACHE_ICON,
    CADDY_ICON,
    COOLIFY_ICON,
    LETSENCRYPT_ICON,
    NGINX_ICON
];