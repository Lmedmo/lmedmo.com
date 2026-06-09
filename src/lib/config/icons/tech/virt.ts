import { asset } from "$app/paths";
import type { AppIconTemp } from "$lib/config";


const VIRT_PATH: string = "/icons/_tech/_virt";

export const VM_ICON: AppIconTemp = {
    key: "vm",
    src: asset(`${VIRT_PATH}/vm/v3.4-virtualization--3d-std-x1-195br-256p.png`),
    alt: "virtualization-icon",
    color: "#95FF00"
}
export const DOCKER_ICON: AppIconTemp = {
    key: "docker",
    src: asset(`${VIRT_PATH}/docker/v3.4-docker--3d-std-x1-195br-256p.png`),
    alt: "docker-icon",
    color: "#0062FB"
}
export const HYPERV_ICON: AppIconTemp = {
    key: "hyperv",
    src: asset(`${VIRT_PATH}/hyperv/v3.4-hyper_v--3d-std-x1-195br-256p.png`),
    alt: "hyperv-icon",
    color: "#00A8C5"
}
export const PODMAN_ICON: AppIconTemp = {
    key: "podman",
    src: asset(`${VIRT_PATH}/podman/v3.4-podman--3d-alt_dk-x1-195br-256p.png`),
    alt: "podman-icon",
    color: "#DD33FF"
}
export const PROXMOX_ICON: AppIconTemp = {
    key: "proxmox",
    src: asset(`${VIRT_PATH}/proxmox/v3.4-proxmox--3d-alt_dk-x1-195br-256p.png`),
    alt: "proxmox-icon",
    color: "#FF8400"
}
export const VMWARE_ICON: AppIconTemp = {
    key: "vmware",
    src: asset(`${VIRT_PATH}/vmware/v3.4-vmware--3d-alt_dk-x1-195br-256p.png`),
    alt: "vmware-icon",
    color: "#95BF40"
}


export const VIRT_ICONS: AppIconTemp[] = [ 
    VM_ICON,
    DOCKER_ICON,
    HYPERV_ICON,
    PODMAN_ICON,
    PROXMOX_ICON,
    VMWARE_ICON
];