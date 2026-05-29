import { asset } from "$app/paths";
import type { AppIconTemp } from "$lib/config";


const NET_PATH: string = "/icons/_tech/_networking";

export const NETWORK_ICON: AppIconTemp = {
    key: "network",
    src: asset(`${NET_PATH}/network/v3.4-network--3d-alt_dk-x1-195br-256p.png`),
    alt: "network-icon",
    color: "#57F105"
}
export const CONFIG_ICON: AppIconTemp = {
    key: "netcfg",
    src: asset(`${NET_PATH}/_concepts/config/v3.4-net_config--3d-std-x1-195br-256p.png`),
    alt: "net_config-icon",
    color: "#005CE5"
}
export const IMPL_ICON: AppIconTemp = {
    key: "netimpl",
    src: asset(`${NET_PATH}/_concepts/impl/v3.4-net_implement--3d-std-x1-195br-256p.png`),
    alt: "net_implement-icon",
    color: "#005CE5"
}
export const MODEL_ICON: AppIconTemp = {
    key: "netmodel",
    src: asset(`${NET_PATH}/_concepts/model/v3.4-net_modeling--3d-std-x1-195br-256p.png`),
    alt: "net_modeling-icon",
    color: "#005CE5"
}
export const MONITOR_ICON: AppIconTemp = {
    key: "netmon",
    src: asset(`${NET_PATH}/_concepts/monitor/v3.4-net_monitor--3d-std-x1-195br-256p.png`),
    alt: "net_monitor-icon",
    color: "#005CE5"
}
export const PLAN_ICON: AppIconTemp = {
    key: "netplan",
    src: asset(`${NET_PATH}/_concepts/plan/v3.4-net_planning--3d-std-x1-195br-256p.png`),
    alt: "net_planning-icon",
    color: "#005CE5"
}
export const SERVICE_ICON: AppIconTemp = {
    key: "netserv",
    src: asset(`${NET_PATH}/_concepts/service/v3.4-net_servicing--3d-std-x1-195br-256p.png`),
    alt: "net_servicing-icon",
    color: "#005CE5"
}
export const CISCO_ICON: AppIconTemp = {
    key: "cisco",
    src: asset(`${NET_PATH}/cisco/cisco--3d-alt_lt-x1-195br-256p.png`),
    alt: "cisco-icon",
    color: "#C50F31"
}
export const CLOUDFLARE_ICON: AppIconTemp = {
    key: "cloudflare",
    src: asset(`${NET_PATH}/cloudflare/v3.4-cloudflare--3d-alt_orange-x1-195br-256p.png`),
    alt: "cloudflare-icon",
    color: "#FF6010"
}
export const PFSENSE_ICON: AppIconTemp = {
    key: "pfsense",
    src: asset(`${NET_PATH}/pfsense/v3.4-pfsense--3d-alt_lt-x1-195br-256p.png`),
    alt: "pfsense-icon",
    color: "#394CAC"
}
export const UNIFI_ICON: AppIconTemp = {
    key: "unifi",
    src: asset(`${NET_PATH}/unifi/v3.4-ubiquiti_unifi--3d-alt_lt-x1-195br-256p.png`),
    alt: "unifi_icon",
    color: "#2398F5"
}

export const NET_ICONS: AppIconTemp[] = [ 
    NETWORK_ICON,
    CONFIG_ICON,
    IMPL_ICON,
    MODEL_ICON,
    MONITOR_ICON,
    PLAN_ICON,
    SERVICE_ICON,
    CISCO_ICON,
    CLOUDFLARE_ICON,
    PFSENSE_ICON,
    UNIFI_ICON
];