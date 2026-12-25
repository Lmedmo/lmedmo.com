import type { JobDutyTemp, InfoMetadataTemp, LocationInfo } from "#lib/data";
import { CDI_DUTIES, TLPG_DUTIES, ABB_DUTIES } from "./jobduties";

export type EmployerIndustry = "IT Consulting" | "Contractor" | "Horse Racing" | "Casino/Gaming" | "Optical (Manufacturing)";
export interface JobTenureTemp {
    start: string;
    is_current: boolean;
    end: string;
}
export interface JobTemp {
    employer: EmployerTemp;
    titles: string[];
    tenure: JobTenureTemp;
    salary: string;
    duties: JobDutyTemp[];
    meta: InfoMetadataTemp;
}
export interface EmployerTemp {
    companyname: string;
    industry: EmployerIndustry[];
    location: LocationInfo;
    phone: number;
}

// Employers
export const EMPLOYER_CDI: EmployerTemp = {
    companyname: "Churchill Downs Inc - Turfway Park + Newport Racing & Gaming",
    industry: [ "Horse Racing", "Casino/Gaming" ],
    location: { city: "Florence", state: "KY", country: "USA" },
    phone: 0, // Check #'s - 8593713000 ?
};
export const EMPLOYER_ABB: EmployerTemp = {
    companyname: "ABB Optical Group",
    industry: [ "Optical (Manufacturing)" ],
    location: { city: "Erlanger", state: "KY", country: "USA" },
    phone: 0, // Check #'s - 8593423800 ?
};
export const EMPLOYER_TLPG: EmployerTemp = {
    companyname: "The Linchpin Group LLC",
    industry: [ "IT Consulting", "Contractor" ],
    location: { city: "Erlanger", state: "KY", country: "USA" },
    phone: 0, // Check #'s - 8593423800 ?
};

// Jobs
export const JOBINFO_CDI: JobTemp = {
    employer: EMPLOYER_CDI,
    titles: [ "IT Specialist", "Systems Analyst" ],
    tenure: { start: "May 2024", is_current: false, end: "November 2025" },
    salary: "$XX,XXX.00 annually — Will provide upon request",
    duties: CDI_DUTIES,
    meta: { 
        iconkey: "turfwayD", 
        last_updated: "", 
        hide: false, 
        topickeys: [ "cisco" ], 
        links: []
    }
};

export const JOBINFO_TLPG: JobTemp = {
    employer: EMPLOYER_TLPG,
    titles: [ "IT Specialist", "Systems Engineer" ],
    tenure: { start: "October 2022", is_current: false, end: "July 2023" },
    salary: "$XX,XXX.00 annually — Will provide upon request",
    duties: TLPG_DUTIES,
    meta: { 
        iconkey: "tlpg", 
        last_updated: "", 
        hide: false, 
        topickeys: [ "sccm", "bigfix", "tenable", "cyberark", "forescout" ], 
        links: []
    }
};

export const JOBINFO_ABB: JobTemp = {
    employer: EMPLOYER_ABB,
    titles: [ "Lead Lab Technician" ],
    tenure: { start: "December 2019", is_current: false, end: "October 2022" },
    salary: "$XX,XXX.00 annually — Will provide upon request",
    duties: ABB_DUTIES,
    meta: { 
        iconkey: "abb", 
        last_updated: "", 
        hide: false, 
        topickeys: [ "cnc" ], 
        links: []
    }
};