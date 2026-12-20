import type { InfoMetadataTemp, LocationInfo } from "#lib/data";


export type EducationLevel = "High School" | "Post-Secondary" | string;

export interface SchoolInfoTemp {
    name: string;
    location: LocationInfo;
    level: EducationLevel;
    meta: InfoMetadataTemp;
}


export const SCHOOL_GCTC: SchoolInfoTemp = {
    name: "Gateway Community and Technical College",
    location: { city: "Florence", state: "KY", country: "USA" },
    level: "Post-Secondary",
    meta: {
        iconkey: "kctcs",
        last_updated: "",
        hide: false,
        topickeys: [],
        links: []
    }
};

export const SCHOOL_BCHS: SchoolInfoTemp = {
    name: "Boone County High School",
    location: { city: "Florence", state: "KY", country: "USA" },
    level: "High School",
    meta: {
        iconkey: "bchs",
        last_updated: "",
        hide: false,
        topickeys: [],
        links: []
    }
};