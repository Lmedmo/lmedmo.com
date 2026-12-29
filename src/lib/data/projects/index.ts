import type { AppDocObj } from "#lib/config";
import type { InfoMetadataTemp } from "#lib/data";
import { DOC_PROJX_FINANCEAPP_SS_PNG, DOC_PROJX_FINANCEAPP_DB_PNG } from "#lib/config";

export type ProjScopeOpt = "Personal" | "Professional" | "Academic";
// export type ProjCategoryOpt = "code" | "system" | "site" | string;
export type ProjTypeOpt = "app" | "lab" | "site" | string;

export interface ProjectInfoTemp {
    name: string;
    type: ProjScopeOpt;
    category: ProjTypeOpt;
    description: string;
    attachments: AppDocObj[];
    meta: InfoMetadataTemp;
}


export const PROJINFO_LMEDMOSITE: ProjectInfoTemp = {
    name: "lmedmo.com",
    type: "Personal",
    category: "site",
    description: "A flexible, modern web application, 100% designed and developed by hand. The site was initially built without using AI generated code, website builder tools (ex. Wix, Squarespace, WordPress), and without using pre-built UI component libraries (ex. Bootstrap, Tailwind). This was to demonstrate, with a real-world example, my knowledge and skillset related to web development. Since deployment, I have begun leveraging AI engineering concepts to accelerate development and enhancements. This website includes all of the information found in my resume, plus many resources and work examples that cannot be included in a PDF or traditional resume.",
    attachments: [],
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
    description: "A cross-platform Desktop and Mobile app which can calculate budget category spending totals; allow a user to create custom budget plans; add new transactions on the fly; view, edit, and perform calculations on their account statement(s), and much more.",
    attachments: [DOC_PROJX_FINANCEAPP_SS_PNG, DOC_PROJX_FINANCEAPP_DB_PNG],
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
    description: "A simple Rock Paper Scissors game built in Java using JavaFX for the user interface. This was a project I completed as part of my Java Programming course in college. The game allows a user to play against the computer, and keeps track of wins/losses/ties. The user interface is simple but functional, and demonstrates the use of JavaFX components and event handling.",
    attachments: [],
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
    description: "A Data Driven web app built with PHP, MySQL, & Apache HTTP Server. Completed as the final project of my CIT 253 course in college. The application is a basic demonstration of how to implement Models, Views, and Controllers in PHP.",
    attachments: [],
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
    description: "Demonstrates the process of setting up MECM within a Hyper-V virtual machine environment, in addition to the essential functions of MECM including creating and deploying Windows 11 system images within a Active Directory Domain, creating software collections and deploying packages.",
    attachments: [],
    meta: { 
        iconkey: "mecmL", 
        last_updated: "", 
        hide: false,            
        topickeys: [ "mssqlL", "hyperv", "windows", "mecm" ],
        links: []
    }
}
export const PROJINFO_FOGPROJECTLAB: ProjectInfoTemp = {
    name: "FOG Imaging Server Lab",
    type: "Professional",
    category: "lab",
    description: "This lab demonstrates how to setup a FOG Imaging Server that new clients can connect to in order to pull and deploy system images via TFTP and PXE booting. The goal for this project was to successfully pull an image from a pre-configured reference machine and then deploy that reference image to a new machine. The approach demonstrated in this lab involves setting up a virtual network, configuring the ability to PXE boot, and the creation of 4 to 5 virtual machines. I completed this lab as the final project for my Linux Administration course while obtaining my associates degree.",
    attachments: [],
    meta: { 
        iconkey: "fogproj", 
        last_updated: "", 
        hide: false,            
        topickeys: [],
        links: []
    }
}


export const PROJECTS_INFO: ProjectInfoTemp[] = [ 
    PROJINFO_LMEDMOSITE, 
    PROJINFO_FINANCEAPP, 
    PROJINFO_RPSAPP, 
    PROJINFO_XAMPSITE, 
    PROJINFO_CFGMGRLAB,
    PROJINFO_FOGPROJECTLAB
];