import type { InfoMetadataTemp } from "$lib/data";
import { DEVGEN_SKILLS, CODELANGS_SKILLS } from "./softdev";
import { DBADMIN_SKILLS } from "./dbadmin";
import { SYSADMIN_SKILLS } from "./sysadmin";
import { NETADMIN_SKILLS } from "./netadmin";
import { INFOSEC_SKILLS } from "./infosec";
import { PROJMGMT_SKILLS } from "./projmgmt";
import { DESIGN_SKILLS } from "./design";


export interface SkillTemp {
    name: string;
    details: string;
    experience_level?: "Beginner" | "Intermediate" | "Advanced" | string;
    meta: InfoMetadataTemp;
}

export interface SubSkillsetTemp {
    name: string;
    iconkey: string;
    skills: SkillTemp[];
}

export interface MainSkillsetTemp {
    name: string;
    iconkey: string;
    skills: SkillTemp[];
    subsets: SubSkillsetTemp[];
}


//& SUBSKILLSETS ------------------------------------------------------------------- //
export const SUBSET_DEVGEN: SubSkillsetTemp = {
    name: "Software Development Practices",
    iconkey: "softweng",
    skills: DEVGEN_SKILLS
};
export const SUBSET_CODELANGS: SubSkillsetTemp = {
    name: "Languages",
    iconkey: "codelang",
    skills: CODELANGS_SKILLS
};


//$ MAIN SKILLSETS ------------------------------------------------------------------- //
export const SKILLSET_PROJMGMT: MainSkillsetTemp = {
    name: "Project Management",
    iconkey: "projmgmt",
    skills: PROJMGMT_SKILLS,
    subsets: []
};
export const SKILLSET_DESIGN: MainSkillsetTemp = {
    name: "Design",
    iconkey: "design",
    skills: DESIGN_SKILLS,
    subsets: []
};
export const SKILLSET_SOFTDEV: MainSkillsetTemp = {
    name: "Software Development",
    iconkey: "softdev",
    skills: [],
    subsets: [ SUBSET_DEVGEN, SUBSET_CODELANGS ]
};
export const SKILLSET_INFOSEC: MainSkillsetTemp = {
    name: "Information Security",
    iconkey: "infosec",
    skills: INFOSEC_SKILLS,
    subsets: []
};
export const SKILLSET_SYSADMIN: MainSkillsetTemp = {
    name: "System Administration",
    iconkey: "sysadmin",
    skills: SYSADMIN_SKILLS,
    subsets: []
};
export const SKILLSET_NETADMIN: MainSkillsetTemp = {
    name: "Network Administration",
    iconkey: "netadmin",
    skills: NETADMIN_SKILLS,
    subsets: []
};
export const SKILLSET_DBADMIN: MainSkillsetTemp = {
    name: "Database Administration",
    iconkey: "dbadmin",
    skills: DBADMIN_SKILLS,
    subsets: []
};