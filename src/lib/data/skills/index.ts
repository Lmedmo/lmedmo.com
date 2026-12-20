import type { AppIconTemp } from "#lib/config";
import type { InfoMetadataTemp } from "#lib/data";
import {
    DATABASE_FUCHSIA_ICON,
    DESIGN_ICON,
    ETHERNET_ICON,
    SECURITY_ICON,
    SYSTEMADMIN_ICON,
    BUSINESS_ICON,
    AI_ENGINEER_ICON,
    SOFTWAREDEV_ICON,
} from "#lib/config";
import {
    AIENGR_SKILLS,
    DBADMIN_SKILLS,
    DESIGN_SKILLS,
    DEV_SKILLS,
    INFOSEC_SKILLS,
    NETADMIN_SKILLS,
    PROJMGMT_SKILLS,
    SYSADMIN_SKILLS
} from "#lib/data";


export * from './softdev';
export * from './dbadmin';
export * from './sysadmin';
export * from './netadmin';
export * from './infosec';
export * from './business';
export * from './design';
export * from './aiengr';


export interface SkillTemp {
    name: string;
    details: string;
    experience_level?: "Beginner" | "Intermediate" | "Advanced" | string;
    meta: InfoMetadataTemp;
}

export interface MainSkillsetTemp {
    name: string;
    tabname: string
    icon: AppIconTemp;
    skills: SkillTemp[];
}


export const SKILLSET_BUSINESS: MainSkillsetTemp = {
    name: "Business & Productivity",
    tabname: "Business",
    icon: BUSINESS_ICON,
    skills: PROJMGMT_SKILLS
};
export const SKILLSET_AIENGR: MainSkillsetTemp = {
    name: "AI Engineering",
    tabname: "AI",
    icon: AI_ENGINEER_ICON,
    skills: AIENGR_SKILLS
};
export const SKILLSET_SOFTDEV: MainSkillsetTemp = {
    name: "Software Development",
    tabname: "Software",
    icon: SOFTWAREDEV_ICON,
    skills: DEV_SKILLS
};
export const SKILLSET_DESIGN: MainSkillsetTemp = {
    name: "Design",
    tabname: "Design",
    icon: DESIGN_ICON,
    skills: DESIGN_SKILLS
};
export const SKILLSET_SYSADMIN: MainSkillsetTemp = {
    name: "System Administration",
    tabname: "Systems",
    icon: SYSTEMADMIN_ICON,
    skills: SYSADMIN_SKILLS
};
export const SKILLSET_DBADMIN: MainSkillsetTemp = {
    name: "Database Administration",
    tabname: "Databases",
    icon: DATABASE_FUCHSIA_ICON,
    skills: DBADMIN_SKILLS
};
export const SKILLSET_NETADMIN: MainSkillsetTemp = {
    name: "Network Administration",
    tabname: "Network",
    icon: ETHERNET_ICON,
    skills: NETADMIN_SKILLS
};
export const SKILLSET_INFOSEC: MainSkillsetTemp = {
    name: "Information Security",
    tabname: "Security",
    icon: SECURITY_ICON,
    skills: INFOSEC_SKILLS
};

export const SKILLS_INFO: MainSkillsetTemp[] = [ 
    SKILLSET_BUSINESS,
    SKILLSET_DESIGN,
    SKILLSET_SOFTDEV,
    SKILLSET_AIENGR,
    SKILLSET_DBADMIN,
    SKILLSET_SYSADMIN,
    SKILLSET_NETADMIN,
    SKILLSET_INFOSEC
];