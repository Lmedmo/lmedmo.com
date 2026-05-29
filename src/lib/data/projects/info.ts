import type { InfoMetadataTemp } from "$lib/data";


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
    full_description: "lmedmo.com is a simple, but incredibly flexible, modern web application, 100% designed and developed by myself. The site was deliberately built without using any sort of 'website builder' tools (ex. Wix, Squarespace, WordPress), without using a pre-built UI component library (ex. Bootstrap, Tailwind), and without using any AI generated code. One of the core reasons I have for wanting a personal webpage to begin with, is the opportunity that it provides to demonstrate, with a real-world example, my knowledge and skillset with regard to web development and the many sub-disciplines and topics that are invoked when developing a web application for the modern web. In other words, I figured a great way to show that I can build a website, would be to do exactly that, but do it as close to “from scratch” as possible, because after all, it is only by minimizing abstraction that one can truly begin to understand how something actually works. This means starting with the building blocks of what essentially all websites are at their core; some HTML, CSS, and JavaScript (or TypeScript) hosted from an HTTP server most likely running on some distribution of Linux, and building from there. By maintaining a philosophy that having fewer 'moving parts' in a system is ideal for increasing it's predictability, performance, and reliability, this project incorporates technologies only if they are well understood and offer an additional demonstrative opportunity. Those chosen have been done so by considering various factors, the most influential of those being flexibility, security, and simplicity, and by comparing them to alternative technologies that fulfill the same purpose. The result is a simple, cutting edge stack, that will scale as the site grows over time, and can be adapted for future projects and use cases.",
    short_description: "lmedmo.com is a simple, but incredibly flexible, modern web application, 100% designed and developed by myself. The site was deliberately built without using any sort of 'website builder' tools (ex. Wix, Squarespace, WordPress), without using a pre-built UI component library (ex. Bootstrap, Tailwind), and without using any AI generated code, in order to demonstrate, with a real-world example, my knowledge and skillset with regard to web development and the many sub-disciplines and topics that are invoked when developing a web application for the modern web. This website includes all of the information found in my resume organized into the pages of a web application, plus many examples of my work and resources related to my projects, skills, education, references, and credentials that you do not get with a PDF or paper resume.",
    meta: { 
        iconkey: "lmedmosite", 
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
    full_description: "A cross-platform Desktop and Mobile app which can calculate budget category spending totals, allow a user to create custom budget plans, allow a user to add transactions easily and on the fly, give the user the ability to view, edit, and perform calculations on their account statement(s), and much more.",
    short_description: "",
    meta: { 
        iconkey: "financeapp", 
        last_updated: "", 
        hide: false, 
        topickeys: [ "tauri", "rust", "svelte", "typescript", "sqlite" ],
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
    full_description: "A simple PHP web app with a MySQL backend datastore, running locally on Apache HTTP Server. This was the final project of my Data Driven Webpages course that I completed as part of my Computer Programming degree in college. The application page hierarchy and interface was provided with the instructions for the project; thus this is mostly a basic demonstration of how to implement Models, Views, and Controllers in PHP. My plan is to eventually experiment with a more advanced example using the same core technologies, but built from the ground up with a custom frontend and the addition of more advanced features (i.e. Implement with Docker, include a frontend JavaScript framework, etc.).",
    short_description: "",
    meta: { 
        iconkey: "xampsite", 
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
    full_description: "This lab walks you through the process of setting up MECM within a Hyper-V virtual machine environment. Additionally, this guide demonstrates essential functions of MECM including creating a Windows 10 images, deploying images, creating software collections and deploying packages.",
    short_description: "",
    meta: { 
        iconkey: "mecmlab", 
        last_updated: "", 
        hide: false,            
        topickeys: [ "mssql", "hyperv", "windows", "mecm" ],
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