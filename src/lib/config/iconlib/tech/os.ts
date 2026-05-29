import { asset } from "$app/paths";
import type { AppIconTemp } from "$lib/config";


const OS_PATH: string = "/icons/_tech/_os";

export const LINUX_ICON: AppIconTemp = {
    key: "linux",
    src: asset(`${OS_PATH}/linux/v3.4-linux--3d-alt_dk-x1-195br-256p.png`),
    alt: "linux-icon",
    color: "#FFD600"
}
export const MACOS_ICON: AppIconTemp = {
    key: "macos",
    src: asset(`${OS_PATH}/mac/v3.4-macos--liq-std-x1-256br-256p.png`),
    alt: "macos-icon",
    color: "#23ADFD"
}
export const NIXOS_ICON: AppIconTemp = {
    key: "nixos",
    src: asset(`${OS_PATH}/nixos/v3.4-nixos--3d-std-x1-195br-256p.png`),
    alt: "nixos-icon",
    color: "#5277C3"
}
export const RHEL_ICON: AppIconTemp = {
    key: "rhel",
    src: asset(`${OS_PATH}/rhel/v3.4-rhel--3d-std-x1-195br-256p.png`),
    alt: "rhel-icon",
    color: "#EE0000"
}
export const UBUNTU_ICON: AppIconTemp = {
    key: "ubuntu",
    src: asset(`${OS_PATH}/ubuntu/v3.4-ubuntu--3d-std-x1-195br-256p.png`),
    alt: "ubuntu-icon",
    color: "#DD5E14"
}
export const WINDOWS_ICON: AppIconTemp = {
    key: "win11",
    src: asset(`${OS_PATH}/win11/v3.4-windows--3d-alt_lt-x1-195br-256p.png`),
    alt: "windows-icon",
    color: "#2398F5"
}
export const WINSERV_ICON: AppIconTemp = {
    key: "winserver",
    src: asset(`${OS_PATH}/winserv/v3.4-winserver--3d-alt_lt-x1-195br-256p.png`),
    alt: "windows-server-icon",
    color: "#A426CC"
}

export const OS_ICONS: AppIconTemp[] = [ 
    LINUX_ICON,
    MACOS_ICON,
    NIXOS_ICON,
    RHEL_ICON,
    UBUNTU_ICON,
    WINDOWS_ICON,
    WINSERV_ICON
];