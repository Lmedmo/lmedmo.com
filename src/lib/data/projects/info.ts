import type { InfoMetadataTemp } from "#lib/data";


export type ProjScopeOpt = "Personal" | "Professional" | "Academic";
// export type ProjCategoryOpt = "code" | "system" | "site" | string;
export type ProjTypeOpt = "app" | "lab" | "site" | string;

export interface ProjectInfoTemp {
    name: string;
    type: ProjScopeOpt;
    category: ProjTypeOpt;
    full_description: string;
    short_description: string;
    meta: InfoMetadataTemp;
}


export const PROJINFO_LMEDMOSITE: ProjectInfoTemp = {
    name: "lmedmo.com",
    type: "Personal",
    category: "site",
    full_description: "A flexible, modern web application, 100% designed and developed by hand. The site was initially built without using AI generated code, website builder tools (ex. Wix, Squarespace, WordPress), and without using pre-built UI component libraries (ex. Bootstrap, Tailwind). This was to demonstrate, with a real-world example, my knowledge and skillset related to web development. Since deployment, I have begun leveraging AI engineering concepts to accelerate development and enhancements. This website includes all of the information found in my resume, plus many resources and work examples that cannot be included in a PDF or traditional resume.",
    short_description: "",
    meta: { 
        iconkey: "lmedmoDev", 
        last_updated: "", 
        hide: false, 
        topickeys: [ "html", "css", "typescript", "svelte", "vite", "deno", "cloudflare", "github", "figma", "vscode" ],
        links: []
    }

}

export const PROJINFO_FINANCEAPP: ProjectInfoTemp = {
    name: "Finance App",
    type: "Personal",
    category: "app",
    full_description: "A cross-platform Desktop and Mobile app which can calculate budget category spending totals; allow a user to create custom budget plans; add new transactions on the fly; view, edit, and perform calculations on their account statement(s), and much more.",
    short_description: "",
    meta: { 
        iconkey: "dollar", 
        last_updated: "", 
        hide: false, 
        topickeys: [ "tauri", "rust", "svelte", "typescript", "sqliteL" ],
        links: []
    }
}

export const PROJINFO_RPSAPP: ProjectInfoTemp = {
    name: "Rock Paper Scissors Game",
    type: "Academic",
    category: "app",
    full_description: "A simple Rock Paper Scissors game built in Java using JavaFX for the user interface. This was a project I completed as part of my Java Programming course in college. The game allows a user to play against the computer, and keeps track of wins/losses/ties. The user interface is simple but functional, and demonstrates the use of JavaFX components and event handling.",
    short_description: "",
    meta: { 
        iconkey: "rpsapp", 
        last_updated: "", 
        hide: false, 
        topickeys: [ "java", "scenebuilder", "javafx"],
        links: []
    }
}

export const PROJINFO_XAMPSITE: ProjectInfoTemp = {
    name: "XAMP Site",
    type: "Academic",
    category: "site",
    full_description: "A Data Driven web app built with PHP, MySQL, & Apache HTTP Server. Completed as the final project of my CIT 253 course in college. The application is a basic demonstration of how to implement Models, Views, and Controllers in PHP.",
    short_description: "",
    meta: { 
        iconkey: "xampL", 
        last_updated: "", 
        hide: false, 
        topickeys: [ "apache", "php", "mysql", "xamp" ],
        links: []
    }
}

export const PROJINFO_CFGMGRLAB: ProjectInfoTemp = {
    name: "Configuration Management Lab",
    type: "Professional",
    category: "lab",
    full_description: "Demonstrates the process of setting up MECM within a Hyper-V virtual machine environment, in addition to the essential functions of MECM including creating and deploying Windows 11 system images within a Active Directory Domain, creating software collections and deploying packages.",
    short_description: "",
    meta: { 
        iconkey: "mecmL", 
        last_updated: "", 
        hide: false,            
        topickeys: [ "mssqlL", "hyperv", "windows", "mecm" ],
        links: []
    }
}


/* 
    "title": "Homelab",
    "category": "systems",
    "description": "",
    "meta": { 
        "iconkey": "homelab", 
        "last_updated": "", 
        "hide": true, 
        "topickeys": [
            "proxmox", "winserver", "pfsense", "cisco", "unifi", "docker", "podman", "nginx", "caddy", "acme", "lets_encrypt", "linux", "ubuntu", "nixos", "coolify", "gitlab", "vscode", "nextcloud", "rustdesk", "jellyfin", "bitwarden"
        ],
        "links": []
    }
*/