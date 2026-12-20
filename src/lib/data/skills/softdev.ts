import type { MainSkillsetTemp, SkillTemp, SubSkillsetTemp } from "./sets";


//) SKILL DEFINITIONS ---------------------------------------------------------------------- //
export const SKILL_SOFTWDES: SkillTemp = {
    name: "Design Patterns and Core Concepts",
    details: "Solid understanding of fundamental software design patterns and other core development concepts such as object-oriented programming, Model-View-Controller (MVC) architecture, Model-View-ViewModel (MVVM) architecture, the Agile Method, and more.",
    meta: { 
        iconkey: "softwaredes", 
        last_updated: "", 
        hide: false, 
        topickeys: [ "sdlcL" ],
        links: []
    }
};

export const SKILL_VERSCTRL: SkillTemp = {
    name: "Version Control",
    details: "Experienced using Git (CLI) and Git based tools / services, most notably GitHub, GitLab, GitButler, GitKraken, and Tower. Additional experience with building self-hosted Git / GitLab servers for use with document, media, and code repositories.",
    meta: { 
        iconkey: "versionctrl", 
        last_updated: "", 
        hide: false, 
        topickeys: ["git", "gitlab"], 
        links: []
    }
};

export const SKILL_RUST: SkillTemp = {
    name: "Rust",
    details: "Extensive knowledge of fundamental Rust concepts such as the ownership model, borrowing, the module/crate tree system, error handling, etc. Experience using for full-stack, native, cross-platform (i.e. desktop/mobile) application development built with Tauri (a Rust based app framework). Also, experienced using Cargo package manager and Crates, which include, but are not limited to SQLx (for embedded SQLite / PostgreSQL / DuckDB datastore interfacing), Tokio / Async-Std (for Asynchronous runtimes), Serde (for serialization and deserialization of types), and many more.",
    experience_level: "Advanced",
    meta: { 
        iconkey: "rust", 
        last_updated: "", 
        hide: false, 
        topickeys: ["tauri"], 
        links: []
    }
};

export const SKILL_PWRSHELL: SkillTemp = {
    name: "PowerShell",
    details: "Experience authoring scripts to automate Windows endpoint and Active Directory related tasks such as modifying user & computer objects, deploying software packages and updates, gathering device metrics and more.",
    experience_level: "Advanced",
    meta: { 
        iconkey: "powershellL", 
        last_updated: "", 
        hide: false, 
        topickeys: ["ad"], 
        links: []
    }
};

export const SKILL_PYTHON: SkillTemp = {
    name: "Python",
    details: "Experience using Python for tasks such as process automation, web scraping, data modeling / analysis, and parsing data into different formats (ex. CSV, MD, TOML, JSON, YAML, SQL, XML, INI, etc.). These tasks include usage of popular libraries like Pandas, NumPy, Tkinter (for building GUIs), BeautifulSoup (for web scraping), and more.",
    experience_level: "Advanced",
    meta: { 
        iconkey: "python", 
        last_updated: "", 
        hide: false, 
        topickeys: [], 
        links: []
    }
};

export const SKILL_TYPESCRIPT: SkillTemp = {
    name: "TypeScript (JavaScript)",
    details: "Experience with usage for both front and back-end web application development purposes (in combination with HTML and CSS). Experienced with front-end frameworks such at Svelte (SvelteKit), React and SolidJS, in addition to other web technologies which includes, but is not limited to Node.JS, Deno, Vite, PNPM, REST APIs, Web-sockets, TailwindCSS, and more.",
    experience_level: "Advanced",
    meta: { 
        iconkey: "typescript", 
        last_updated: "", 
        hide: false, 
        topickeys: ["javascript", "svelte", "deno", "node"], 
        links: []
    }
};

export const SKILL_JAVA: SkillTemp = {
    name: "Java",
    details: "First language, learned as high-school sophomore (2014). Experience using for cross-platform desktop application development (using JavaFX and SceneBuilder, JVM / JDK) and Android application development. Familiar with using tools such as IntelliJ, Netbeans, Eclipse, Android Studio IDE, VS Code, and others for Java app development.",
    experience_level: "Intermediate",
    meta: { 
        iconkey: "java", 
        last_updated: "", 
        hide: false, 
        topickeys: ["javafx", "scenebuilder"], 
        links: []
    }
};

export const SKILL_PHP: SkillTemp = {
    name: "PHP",
    details: "Experience building and deploying WAMP/LAMP stack (Windows/Linux, Apache HTTP Server, MySQL/MariaDB, and PHP) data-driven web applications. Experience and knowledge of related technologies and frameworks such as WordPress and Laravel.",
    experience_level: "Intermediate",
    meta: { 
        iconkey: "php", 
        last_updated: "", 
        hide: false, 
        topickeys: ["xamp", "apache", "mysql"], 
        links: []
    }
};

export const SKILL_OTHERLANG: SkillTemp = {
    name: "Others",
    details: "Bash / Zsh, Go (Golang), C# / .NET, Swift, Nim, and Elixir.",
    experience_level: "Beginner",
    meta: { 
        iconkey: "programming", 
        last_updated: "", 
        hide: false, 
        topickeys: ["dotnet"], 
        links: []
    }
};


//% SKILLS ---------------------------------------------------------------------- //
export const DEV_SKILLS: SkillTemp[] = [
    SKILL_SOFTWDES,
    SKILL_VERSCTRL,
    SKILL_RUST,
    SKILL_PWRSHELL,
    SKILL_PYTHON,
    SKILL_TYPESCRIPT,
    SKILL_JAVA,
    SKILL_PHP,
    SKILL_OTHERLANG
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




