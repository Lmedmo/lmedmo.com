import type { SchoolInfoTemp } from "./schools";
import { SCHOOL_GCTC, SCHOOL_BCHS } from "./schools";

export type AcademicCredentialOpt = "Diploma" | "Degree" | string;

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
}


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
    focus: "Computer Programming"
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
    }
};