import type { SkillTemp } from "$lib/data";


export const SKILL_SECGEN: SkillTemp = {
    name: "General",
    details: "Experience and training related to identifying potential threat actors and attack vectors; performing security and risk management assessments; implementing PKI and Identity/Access management; evaluating physical security requirements and configuring associated security devices; enforcing wired and wireless network security best-practices; managing cloud security policies; and implementing mobile device security policies.",
    meta: { 
        iconkey: "infosec", 
        last_updated: "", 
        hide: false, 
        topickeys: [], 
        links: []
    }
};
export const SKILL_SECVULN: SkillTemp = {
    name: "Vulnerability Detection",
    details: "Experience using vulnerability scanning software like Tenable Nessus and Snort, as well as other relevant tools such as packet sniffers like Wireshark.",
    meta: { 
        iconkey: "vulndetect", 
        last_updated: "", 
        hide: false, 
        topickeys: [], 
        links: []
    }
};
export const SKILL_SECFIX: SkillTemp = {
    name: "Remediation",
    details: "Experience using HCL BigFix (IBM BigFix) to generate compliance reports and push vulnerability patches or Fixlets.",
    meta: { 
        iconkey: "secfix", 
        last_updated: "", 
        hide: false, 
        topickeys: ["bigfix"], 
        links: []
    }
};
export const SKILL_PENTEST: SkillTemp = {
    name: "Penetration Testing",
    details: "Experience which includes performing SQL injections, ARP poisoning, DNS poisoning, SYS-Flooding, Man-in-the-Middle attacks using Ettercap, and password cracking using tools like Rainbow Tables and John the Ripper.",
    meta: { 
        iconkey: "pentest", 
        last_updated: "", 
        hide: false, 
        topickeys: [], 
        links: []
    }
};


export const INFOSEC_SKILLS: SkillTemp[] = [
    SKILL_SECGEN,
    SKILL_SECVULN,
    SKILL_SECFIX,
    SKILL_PENTEST
];