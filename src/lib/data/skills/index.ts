import type { MainSkillsetTemp } from "./sets";
import { SKILLSET_PROJMGMT, SKILLSET_DBADMIN, SKILLSET_DESIGN, SKILLSET_SOFTDEV, SKILLSET_INFOSEC, SKILLSET_SYSADMIN, SKILLSET_NETADMIN } from "./sets";


export * from './sets';
export * from './softdev';
export * from './dbadmin';
export * from './sysadmin';
export * from './netadmin';
export * from './infosec';
export * from './projmgmt';
export * from './design';


export const SKILLS_INFO: MainSkillsetTemp[] = [ 
    SKILLSET_SOFTDEV,
    SKILLSET_DBADMIN,
    SKILLSET_SYSADMIN,
    SKILLSET_NETADMIN,
    SKILLSET_INFOSEC,
    SKILLSET_PROJMGMT,
    SKILLSET_DESIGN
];