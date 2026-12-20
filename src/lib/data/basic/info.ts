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
        { type: "Email",     displayname: "logan.edmondson09@outlook.com",  url: "mailto:logan.edmondson09@outlook.com" },
        { type: "GitHub",    displayname: "lmedmo",                         url: "https://github.com/lmedmo" },
        { type: "LinkedIn",  displayname: "logan-edmondson",                url: "https://www.linkedin.com/in/lmedmo" },
        { type: "X",         displayname: "@lmedmo",                        url: "https://x.com/lmedmo" }
    ]
}

export const BASIC_INFO: BasicInfoTemp = {
	  first_name: "Logan",
	  last_name: "Edmondson",
	  background: "Professional with 5+ years of experience in a wide range of fields such as Computer Programming, Systems Engineering/Administration, Process Automation & AI, IT Solutions Consulting and Precision Manufacturing. Certified to perform theduties of an IT Systems Administrator, Network Administrator, Database Administrator/Engineer, Linux Administrator, and IT Security Professional. Graduated on the Dean's List in Spring of 2023 with an Associates of Applied Science in Information Technology, specializing in Computer Programming and Software Development. Solving problems, learning new skills, andbuilding things are my passions. I'm always willing to go the extra step to achieve the best result and to grow as a person,as a professional, and as a teammate. Currently the recipient of a High Public Trust Security Clearance.",
	  meta: BASIC_INFO_METADATA
}
