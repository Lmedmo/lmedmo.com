import type { SkillTemp } from '#lib/data';


export const SKILL_DEVLANGS: SkillTemp = {
    name: "Languages",
    details: "Rust, TypeScript/JavaScript, Java, Python, PHP, C#, PowerShell, Go, Bash/Zsh. Also familiar with Swift, Nim, and Elixir.",
    meta: {
        iconkey: "programming",
        last_updated: "",
        hide: false,
        topickeys: [ "rust", "typescript", "javascript", "java", "python", "php", "csharp", "powershell", "golang",  "swift" ],
        links: []
    }
}
export const SKILL_DEVRUSTXPLAT: SkillTemp = {
    name: "Rust & Cross-Platform Development",
    details: "Ownership and borrowing, module/crate organization, error handling, and async programming with Tokio and Async-Std. Built desktop and mobile applications with Tauri, using Serde for serialization, SQLx for SQLite/PostgreSQL/DuckDB access, and Cargo for dependency management.",
    meta: {
        iconkey: "rust",
        last_updated: "",
        hide: false,
        topickeys: [ "rust", "tauri", "crates" ],
        links: []
    }
}
export const SKILL_DEVWEB: SkillTemp = {
    name: "Web Development",
    details: "TypeScript/JavaScript, HTML5/CSS3, Svelte (SvelteKit), React, SolidJS, Node.js, Deno, Vite, pnpm, TailwindCSS, REST APIs, WebSockets. Built and deployed data-driven LAMP/WAMP applications in PHP, with working knowledge of Laravel and WordPress.",
    meta: {
        iconkey: "webdev",
        last_updated: "",
        hide: false,
        topickeys: [ "typescript", "javascript", "svelte", "react", "nodejs", "deno", "vite", "pnpm", "tailwindcss", "html", "css", "php", "wordpress" ],
        links: []
    }
}
export const SKILL_DEVDESKMOB: SkillTemp = {
    name: "Desktop & Mobile Development",
    details: "Java (JVM/JDK, JavaFX, SceneBuilder, Android Studio) and C# (.NET, .NET MAUI, Blazor). Developed cross-platform desktop and Android applications using IntelliJ, NetBeans, Eclipse, Visual Studio, and VS Code.",
    meta: {
        iconkey: "monitor",
        last_updated: "",
        hide: false,
        topickeys: [ "java", "androidstudio", "javafx", "scenebuilder", "csharp", "dotnet", "visualstudio", "vscode" ],
        links: []
    }
}
export const SKILL_DEVSCRIPT: SkillTemp = {
    name: "Application Embedded Scripting (Python, Bash/Zsh)",
    details: "Python for data-driven tools and utilities, including web scraping (BeautifulSoup), data modeling and analysis, desktop GUIs (Tkinter), and parsing and converting between formats such as CSV, JSON, YAML, TOML, XML, INI, and SQL. Bash/Zsh for command-line tooling and shell workflows.",
    meta: {
        iconkey: "python",
        last_updated: "",
        hide: false,
        topickeys: [ "python", "toml", "markdown" ],
        links: []
    }
}
export const SKILL_DEVAUTOSCRIPT: SkillTemp = {
    name: "Automation & Process Scripting (PowerShell, Bash)",
    details: "Automated Active Directory administration (i.e. user/computer object management, access provisioning and de-provisioning), which cut turnaround time from 1 hour or more down to just minutes for certain tasks. Scripted BIOS updates & configuration (saved an average 15 minutes of configuration per device) allowing our team to sustain a rate of 120 configured devices per day and became a standard process for workstation setup. Also automated software updates & deployment, in addition to device metrics collection.",
    meta: {
        iconkey: "cmdline",
        last_updated: "",
        hide: false,
        topickeys: [ "powershell" ],
        links: []
    }
}
export const SKILL_DEVDATABASES: SkillTemp = {
    name: "Databases & Data Management",
    details: "SQL, SQLite, PostgreSQL, MySQL/MariaDB, DuckDB. Experience with data modeling and with integrating embedded and server-based datastores into applications.",
    meta: {
        iconkey: "databaseD",
        last_updated: "",
        hide: false,
        topickeys: [ "sqlite", "postgresql", "mysql", "mariadb", "duckdb" ],
        links: []
    }
}
export const SKILL_DEVVERSCTRL: SkillTemp = {
    name: "Version Control & Collaboration",
    details: "Git (CLI), GitHub, GitLab, GitButler, GitKraken, Tower. Built and administered self-hosted Git/GitLab servers for code, document, and media repositories.",
    meta: {
        iconkey: "versionctrl",
        last_updated: "",
        hide: false,
        topickeys: [ "git", "gitlab","github", "gitbutler" ],
        links: []
    }
}
export const SKILL_DEVDESIGN: SkillTemp = {
    name: "Software Design & Methodology",
    details: "Object-oriented programming, design patterns, MVC and MVVM architectures, Agile development.",
    meta: {
        iconkey: "softwaredes",
        last_updated: "",
        hide: false,
        topickeys: [ "sdlc" ],
        links: []
    }
};

//) SKILL DEFINITIONS ---------------------------------------------------------------------- //
// export const SKILL_RUST: SkillTemp = {
//     name: "Rust",
//     details: "Extensive knowledge of fundamental Rust concepts such as the ownership model, borrowing, the module/crate tree system, error handling, etc. Experience using for full-stack, native, cross-platform (i.e. desktop/mobile) application development built with Tauri (a Rust based app framework). Also, experienced using Cargo package manager and Crates, which include, but are not limited to SQLx (for embedded SQLite / PostgreSQL / DuckDB datastore interfacing), Tokio / Async-Std (for Asynchronous runtimes), Serde (for serialization and deserialization of types), and many more.",
//     experience_level: "Advanced",
//     meta: { 
//         iconkey: "rust", 
//         last_updated: "", 
//         hide: false, 
//         topickeys: ["tauri"], 
//         links: []
//     }
// };
// export const SKILL_PWRSHELL: SkillTemp = {
//     name: "PowerShell",
//     details: "Experience authoring scripts to automate Windows endpoint and Active Directory related tasks such as modifying user & computer objects, deploying software packages and updates, gathering device metrics and more.",
//     experience_level: "Advanced",
//     meta: { 
//         iconkey: "powershellL", 
//         last_updated: "", 
//         hide: false, 
//         topickeys: ["ad"], 
//         links: []
//     }
// };
// export const SKILL_PYTHON: SkillTemp = {
//     name: "Python",
//     details: "Experience using Python for tasks such as process automation, web scraping, data modeling / analysis, and parsing data into different formats (ex. CSV, MD, TOML, JSON, YAML, SQL, XML, INI, etc.). These tasks include usage of popular libraries like Pandas, NumPy, Tkinter (for building GUIs), BeautifulSoup (for web scraping), and more.",
//     experience_level: "Advanced",
//     meta: { 
//         iconkey: "python", 
//         last_updated: "", 
//         hide: false, 
//         topickeys: [], 
//         links: []
//     }
// };
// export const SKILL_TYPESCRIPT: SkillTemp = {
//     name: "TypeScript (JavaScript)",
//     details: "Experience with usage for both front and back-end web application development purposes (in combination with HTML and CSS). Experienced with front-end frameworks such at Svelte (SvelteKit), React and SolidJS, in addition to other web technologies which includes, but is not limited to Node.JS, Deno, Vite, PNPM, REST APIs, Web-sockets, TailwindCSS, and more.",
//     experience_level: "Advanced",
//     meta: { 
//         iconkey: "typescript", 
//         last_updated: "", 
//         hide: false, 
//         topickeys: ["javascript", "svelte", "deno", "node"], 
//         links: []
//     }
// };
// export const SKILL_JAVA: SkillTemp = {
//     name: "Java",
//     details: "First language, learned as high-school sophomore (2014). Experience using for cross-platform desktop application development (using JavaFX and SceneBuilder, JVM / JDK) and Android application development. Familiar with using tools such as IntelliJ, Netbeans, Eclipse, Android Studio IDE, VS Code, and others for Java app development.",
//     experience_level: "Intermediate",
//     meta: { 
//         iconkey: "java", 
//         last_updated: "", 
//         hide: false, 
//         topickeys: ["javafx", "scenebuilder"], 
//         links: []
//     }
// };
// export const SKILL_PHP: SkillTemp = {
//     name: "PHP",
//     details: "Experience building and deploying WAMP/LAMP stack (Windows/Linux, Apache HTTP Server, MySQL/MariaDB, and PHP) data-driven web applications. Experience and knowledge of related technologies and frameworks such as WordPress and Laravel.",
//     experience_level: "Intermediate",
//     meta: { 
//         iconkey: "php", 
//         last_updated: "", 
//         hide: false, 
//         topickeys: ["xamp", "apache", "mysql"], 
//         links: []
//     }
// };
// export const SKILL_OTHERLANG: SkillTemp = {
//     name: "Others",
//     details: "Bash / Zsh, Go (Golang), C# / .NET, Swift, Nim, and Elixir.",
//     experience_level: "Beginner",
//     meta: { 
//         iconkey: "programming", 
//         last_updated: "", 
//         hide: false, 
//         topickeys: ["dotnet"], 
//         links: []
//     }
// };


//% SKILLS ---------------------------------------------------------------------- //
export const DEV_SKILLS: SkillTemp[] = [
    SKILL_DEVLANGS,
    SKILL_DEVRUSTXPLAT,
    SKILL_DEVWEB,
    SKILL_DEVDESKMOB,
    SKILL_DEVSCRIPT,
    SKILL_DEVAUTOSCRIPT,
    SKILL_DEVDATABASES,
    SKILL_DEVVERSCTRL,
    SKILL_DEVDESIGN
];

// export const CODELANGS_SKILLS: SkillTemp[] = [

// ];

//& SUBSKILLSETS ------------------------------------------------------------------- //
// export const SUBSET_DEVGEN: SubSkillsetTemp = {
//     name: "Software Development Practices",
//     iconkey: "softwareeng",
//     skills: DEVGEN_SKILLS
// };
// export const SUBSET_CODELANGS: SubSkillsetTemp = {
//     name: "Languages",
//     iconkey: "codelang",
//     skills: CODELANGS_SKILLS
// };




