import type { SkillTemp } from "./sets";


//) SKILL DEFINITIONS ---------------------------------------------------------------------- //
export const SKILL_TEAMWORK: SkillTemp = {
    name: "Teamwork & Leadership",
    details: "Experience leading teams of 10+ people. Generated and evaluated performance metrics to coordinate objectives that would ensure production goals were met or exceeded. Communicated proactively with peers and other departments, trained new and existing employees, etc.",
    meta: { 
        iconkey: "teamwork", 
        last_updated: "", 
        hide: false, 
        topickeys: [], 
        links: []
    }
};
export const SKILL_DOCWRITING: SkillTemp = {
    name: "Document Creation",
    details: "Experience with developing comprehensive, but understandable documentation to be used as reference/training material, a knowledge base resource, a Standard Operating Procedure (SOP), or to report research conclusions and test findings.",
    meta: { 
        iconkey: "docs", 
        last_updated: "", 
        hide: false, 
        topickeys: [], 
        links: []
    }
};
export const SKILL_ASSETMGMT: SkillTemp = {
    name: "Asset Management",
    details: "Experience with optimizing processes relating to each phase in the life-cycle of an IT asset or device (ex. Desktops, Laptops, Mobile Phones, etc.). This includes the acquisition, inventorying, imaging & configuration, deployment, post-deployment tracking, health monitoring, and decommissioning phases of a device's life and involved designing/implementing systems and procedures related to device processing, progress tracking, order/ticket tracking, and quality assurance. For example: Developing a database for record keeping and gathering metrics; Creating process check-sheets and SOPs; Implementing a barcode system for updating production status; Optimizing workstations to improve throughput and maximize productivity",
    meta: { 
        iconkey: "assetmgmt", 
        last_updated: "", 
        hide: false, 
        topickeys: [], 
        links: []
    }
};


//% SKILLS ---------------------------------------------------------------------- //
export const PROJMGMT_SKILLS: SkillTemp[] = [
    SKILL_TEAMWORK,
    SKILL_DOCWRITING,
    SKILL_ASSETMGMT
];