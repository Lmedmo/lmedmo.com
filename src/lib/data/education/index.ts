import { type AppDocObj, DOC_EDU_TRANSCRIPT_GCTC_PDF } from "#lib/config";
import type { InfoMetadataTemp, LocationInfo } from "#lib/data";

export type EducationLevel = "High School" | "Post-Secondary" | string;
export type AcademicCredentialOpt = "Diploma" | "Degree" | string;

export interface SchoolInfoTemp {
    name: string;
    location: LocationInfo;
    level: EducationLevel;
    meta: InfoMetadataTemp;
}
export interface AcademicCredentialTemp {
    type: AcademicCredentialOpt;
    description: string;
    date_received: string;
}
export interface EducationInfoTemp {
    school: SchoolInfoTemp;
    date_enrolled: string;
    graduated: boolean;
    date_graduated: string;
    grade: number;
    credential: AcademicCredentialTemp;
    major?: string;
    focus?: string | null;
    attachments: AppDocObj[];
}


//$ Schools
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

//$ Academic Records
export const EDU_COLLEGE: EducationInfoTemp = {
    school: SCHOOL_GCTC,
    date_enrolled: "August 2020",
    graduated: true,
    date_graduated: "May 2023",
    grade: 3.33,
    credential: {
        type: "Degree",
        description: "Associate of Applied Science",
        date_received: "May 16, 2023"
    },
    major: "Computer and Information Technology",
    focus: "Computer Programming",
    attachments: [DOC_EDU_TRANSCRIPT_GCTC_PDF]
}
export const EDU_HS: EducationInfoTemp = {
    school: SCHOOL_BCHS,
    date_enrolled: "August 2012",
    graduated: true,
    date_graduated: "May 2017",
    grade: 3.44,
    credential: {
        type: "Diploma",
        description: "General Education",
        date_received: "May 16, 2017"
    },
    attachments: []
};


export const EDU_INFO: EducationInfoTemp[] = [ EDU_HS, EDU_COLLEGE ];