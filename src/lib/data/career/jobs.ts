import type { JobDutyTemp, EmployerTemp, InfoMetadataTemp } from "#lib/data";
import { EMPLOYER_CDI, EMPLOYER_TLPG, EMPLOYER_ABB } from "./employers";
import { CDI_DUTIES, TLPG_DUTIES, ABB_DUTIES } from "./jobduties";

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