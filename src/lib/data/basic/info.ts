import type { InfoMetadataTemp } from "#lib/data";


export interface BasicInfoTemp {
    first_name: string;
    last_name: string;
    background: string;
    meta: InfoMetadataTemp;
}

export const BASIC_INFO_METADATA: InfoMetadataTemp = {
    iconkey: "default_user",
    last_updated: "",
    hide: false,
    topickeys: [],
    links: [
        { type: "Email",        displayname: "logan.edmondson09@outlook.com",  url: "mailto:logan.edmondson09@outlook.com" },
        { type: "Phone",        displayname: "(859) 412-1820",                 url: "tel:+18594121820" },
        { type: "GitHub",       displayname: "lmedmo",                         url: "https://github.com/lmedmo" },
        { type: "LinkedIn",     displayname: "logan-edmondson",                url: "https://www.linkedin.com/in/lmedmo" },
        { type: "Hugging Face", displayname: "lmedmo",                         url: "https://huggingface.co/lmedmo" },
        // { type: "X",         displayname: "@lmedmo",                        url: "https://x.com/lmedmo" }
    ]
}

export const BASIC_INFO: BasicInfoTemp = {
	  first_name: "Logan",
	  last_name: "Edmondson",
	  background: "Full-stack IT Professional with a technical skillset that is broad and deep. Obtained through 9+ years of combined experience that spans fields of Precision Optical CNC Manufacturing, Software Development, IT Systems Engineering & Administration, Network & Security Administration, Database Design & Administration, IT Solutions Consulting, and most recently Process Automation & AI Engineering. While working, I attended Gateway Community & Technical College, where I graduated on the Dean's List in the Spring of 2023, earning my Associate of Applied Science Degree in Computer and Information Technology specializing in Computer Programming. I hold a High Public Trust Security Clearance from previous roles, in addition to professional credentials such as the TestOut Security Pro certification and the NOCTI Workforce Competency Credential in Computer Technology. Solving problems, learning new skills, and creating things are my passions. I am continuously building and deploying real-world projects including a cross-platform personal finance application and my personal portfolio website. I'm always willing to go the extra step to achieve the best result and to grow as a person, as a professional, and as a teammate.",
	  meta: BASIC_INFO_METADATA
}
