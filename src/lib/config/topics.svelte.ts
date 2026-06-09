import type { AppIconTemp } from "$lib/config";

import { 
    CSS_ICON, JAVA_ICON, JAVASCRIPT_ICON, PHP_ICON, PWRSH_ICON, PYTHON_ICON, RUST_ICON, TYPESCRIPT_ICON, HTML_ICON, MSSQL_ICON, MYSQL_ICON, SQLITE_ICON, ACME_ICON, ADOBECC_ICON, APACHE_ICON, ASSETMGMT_ICON, AUTODESK_ICON, BITWARDEN_ICON, CISCO_ICON, CLOUDFLARE_ICON, PFSENSE_ICON, UNIFI_ICON, CADDY_ICON, COOLIFY_ICON, CODELANG_ICON, COMMANDLINE_ICON, DENO_ICON, DOCKER_ICON, DOTNET_ICON, FIGMA_ICON, FOGPROJ_ICON, GIT_ICON, GITLAB_ICON, BIGFIX_ICON, HYPERV_ICON, JAVAFX_ICON, JELLYFIN_ICON, LETSENCRYPT_ICON, LINUX_ICON, MECM_ICON, M365_ICON, AD_ICON, NGINX_ICON, NODE_ICON, PROXMOX_ICON, PROGRAMMING_ICON, RHEL_ICON, RUSTDESK_ICON, SCENEBLDR_ICON, SDLC_ICON, SKETCH_ICON, NEXTCLOUD_ICON, SOFTWDES_ICON, SOFTWENG_ICON, SPLINE_ICON, SVELTE_ICON, TAURI_ICON, VMWARE_ICON, VSCODE_ICON, XAMP_ICON, WINSERV_ICON, WINDOWS_ICON, NIXOS_ICON, PODMAN_ICON, VERSCTRL_ICON, UBUNTU_ICON, DEFAULT_ICON, VM_ICON, POSTGRESQL_ICON, GITHUB_ICON
} from "$lib/config";


export type TopicGroup = "codelang" | "networking" | "virtualization" | "services" | "os" | "databases" | "hosting" | "infosec" | "cfgmgmt" | "devtool" | "framework" | "coding" | "design" | "texteditor" | string;

export interface TopicTagTemp {
    key: string;
    name: string;
    icon: AppIconTemp;
    link: string;
}

export function findtopic(key: string): TopicTagTemp {
    console.log("[fn]: 'findtopic' [arg]: 'key' = ", key);

    let topic = ALL_TOPICS.find(t => t.key === key);

    if (!topic) {
        console.warn(`[fn]: findtopic, [warn]: Topic with keyword "${key}" not found.`);
        topic = {
            key: key,
            name: key,
            icon: DEFAULT_ICON,
            link: ""
        }
    }
    return topic
}

export const ALL_TOPICS: TopicTagTemp[] = [
    { key: "acme",          name: "ACME",                     icon: ACME_ICON,          link: "" },
    { key: "adobe_cc",      name: "Adobe Creative Cloud",     icon: ADOBECC_ICON,       link: "" },
    { key: "apache",        name: "Apache",                   icon: APACHE_ICON,        link: "" },
    { key: "assetmgmt",     name: "Asset Management",         icon: ASSETMGMT_ICON,     link: "" },
    { key: "autodesk",      name: "Autodesk",                 icon: AUTODESK_ICON,      link: "" },
    { key: "bitwarden",     name: "Bitwarden",                icon: BITWARDEN_ICON,     link: "" },
    { key: "caddy",         name: "Caddy",                    icon: CADDY_ICON,         link: "" },
    { key: "cisco",         name: "Cisco",                    icon: CISCO_ICON,         link: "" },
    { key: "cloudflare",    name: "Cloudflare",               icon: CLOUDFLARE_ICON,    link: "" },
    { key: "codelang",      name: "Code Languages",           icon: CODELANG_ICON,      link: "" },
    { key: "commandline",   name: "Command Line",             icon: COMMANDLINE_ICON,   link: "" },
    { key: "coolify",       name: "Coolify",                  icon: COOLIFY_ICON,       link: "" },
    { key: "css",           name: "CSS",                      icon: CSS_ICON,           link: "" },
    { key: "deno",          name: "Deno",                     icon: DENO_ICON,          link: "" },
    { key: "docker",        name: "Docker",                   icon: DOCKER_ICON,        link: "" },
    { key: "dotnet",        name: ".NET",                     icon: DOTNET_ICON,        link: "" },
    { key: "figma",         name: "Figma",                    icon: FIGMA_ICON,         link: "" },
    { key: "fog_project",   name: "FOG Project",              icon: FOGPROJ_ICON,       link: "" },
    { key: "git",           name: "Git",                      icon: GIT_ICON,           link: "" },
    { key: "gitlab",        name: "GitLab",                   icon: GITLAB_ICON,        link: "" },
    { key: "github",        name: "GitHub",                   icon: GITHUB_ICON,        link: "" },
    { key: "bigfix",        name: "HCL BigFix",               icon: BIGFIX_ICON,        link: "" },
    { key: "html",          name: "HTML",                     icon: HTML_ICON,          link: "" },
    { key: "hyperv",        name: "Hyper-V",                  icon: HYPERV_ICON,        link: "" },
    { key: "javascript",    name: "JavaScript",               icon: JAVASCRIPT_ICON,    link: "" },
    { key: "java",          name: "Java",                     icon: JAVA_ICON,          link: "" },
    { key: "javafx",        name: "JavaFX",                   icon: JAVAFX_ICON,        link: "" },
    { key: "jellyfin",      name: "Jellyfin Media Server",    icon: JELLYFIN_ICON,      link: "" },
    { key: "lets_encrypt",  name: "Let's Encrypt",            icon: LETSENCRYPT_ICON,   link: "" },
    { key: "linux",         name: "Linux",                    icon: LINUX_ICON,         link: "" },
    { key: "mssql",         name: "MSSQL",                    icon: MSSQL_ICON,         link: "" },
    { key: "mecm",          name: "MECM",                     icon: MECM_ICON,          link: "" },
    { key: "m365",          name: "Microsoft 365",            icon: M365_ICON,          link: "" },
    { key: "ad",            name: "Active Directory",         icon: AD_ICON,            link: "" },
    { key: "mysql",         name: "MySQL",                    icon: MYSQL_ICON,         link: "" },
    { key: "mysqlwrkb",     name: "MySQL Workbench",          icon: MYSQL_ICON,         link: "" },
    { key: "nextcloud",     name: "Nextcloud",                icon: NEXTCLOUD_ICON,     link: "" },
    { key: "nixos",         name: "NixOS",                    icon: NIXOS_ICON,         link: "" },
    { key: "nginx",         name: "Nginx",                    icon: NGINX_ICON,         link: "" },
    { key: "node",          name: "Node.js",                  icon: NODE_ICON,          link: "" },
    { key: "pfsense",       name: "pfSense",                  icon: PFSENSE_ICON,       link: "" },
    { key: "php",           name: "PHP",                      icon: PHP_ICON,           link: "" },
    { key: "podman",        name: "Podman",                   icon: PODMAN_ICON,        link: "" },
    { key: "postgresql",    name: "PostgreSQL",               icon: POSTGRESQL_ICON,    link: "" },
    { key: "powershell",    name: "PowerShell",               icon: PWRSH_ICON,         link: "" },
    { key: "proxmox",       name: "Proxmox VE",               icon: PROXMOX_ICON,       link: "" },
    { key: "programming",   name: "Programming",              icon: PROGRAMMING_ICON,   link: "" },
    { key: "python",        name: "Python",                   icon: PYTHON_ICON,        link: "" },
    { key: "rhel",          name: "RHEL",                     icon: RHEL_ICON,          link: "" },
    { key: "rust",          name: "Rust",                     icon: RUST_ICON,          link: "" },
    { key: "rustdesk",      name: "RustDesk Server",          icon: RUSTDESK_ICON,      link: "" },
    { key: "scenebuilder",  name: "SceneBuilder",             icon: SCENEBLDR_ICON,     link: "" },
    { key: "sdlc",          name: "SDLC",                     icon: SDLC_ICON,          link: "" },
    { key: "sketch",        name: "Sketch",                   icon: SKETCH_ICON,        link: "" },
    { key: "softwdes",      name: "Software Design",          icon: SOFTWDES_ICON,      link: "" },
    { key: "softweng",      name: "Software Engineer",        icon: SOFTWENG_ICON,      link: "" },
    { key: "spline",        name: "Spline",                   icon: SPLINE_ICON,        link: "" },
    { key: "sqlite",        name: "SQLite",                   icon: SQLITE_ICON,        link: "" },
    { key: "svelte",        name: "SvelteKit",                icon: SVELTE_ICON,        link: "" },
    { key: "tauri",         name: "Tauri",                    icon: TAURI_ICON,         link: "" },
    { key: "typescript",    name: "TypeScript",               icon: TYPESCRIPT_ICON,    link: "" },
    { key: "ubuntu",        name: "Ubuntu",                   icon: UBUNTU_ICON,        link: "" },
    { key: "unifi",         name: "UniFi",                    icon: UNIFI_ICON,         link: "" },
    { key: "versctrl",      name: "Version Control",          icon: VERSCTRL_ICON,      link: "" },
    // { key: "vite",          name: "Vite",                     icon: VITE_ICON,          link: "" },
    { key: "virt",          name: "VMs",                      icon: VM_ICON,            link: "" },
    { key: "vmware",        name: "VMware",                   icon: VMWARE_ICON,        link: "" },
    { key: "vscode",        name: "VSCode",                   icon: VSCODE_ICON,        link: "" },
    { key: "windows",       name: "Windows",                  icon: WINDOWS_ICON,       link: "" },
    { key: "winserver",     name: "Windows Server",           icon: WINSERV_ICON,       link: "" },
    { key: "xamp",          name: "XAMP",                     icon: XAMP_ICON,          link: "" },
]