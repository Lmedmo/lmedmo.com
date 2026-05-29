import type { LocationInfo } from "$lib/data";


export type EmployerIndustry = "IT Consulting" | "Contractor" | "Horse Racing" | "Casino/Gaming" | "Optical (Manufacturing)";


export interface EmployerTemp {
    companyname: string;
    industry: EmployerIndustry[];
    location: LocationInfo;
    phone: number;
}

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