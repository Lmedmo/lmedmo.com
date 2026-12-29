import type { SkillTemp } from "#lib/data";


export const SKILL_SECGEN: SkillTemp = {
    name: "General",
    details: "Experience and training related to identifying potential threat actors and attack vectors, performing security and risk management assessments, implementing PKI and Identity/Access management, enforcing wired and wireless network security best-practices, managing cloud security policies, and implementing mobile device security policies.",
    meta: { 
        iconkey: "security", 
        last_updated: "", 
        hide: false, 
        topickeys: [], 
        links: []
    }
};
export const SKILL_SECVULN: SkillTemp = {
    name: "Vulnerability Detection",
    details: "Experience using vulnerability scanning software like Tenable Nessus and Snort, as well as other relevant tools such like packet sniffers (e.g. Wireshark) and port scanners (nmap).",
    meta: { 
        iconkey: "vuldetect", 
        last_updated: "", 
        hide: false, 
        topickeys: ["nessus", "wireshark", "nmap"], 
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
        topickeys: [ "bigfix" ], 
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
export const SKILL_PHYSEC: SkillTemp = {
    name: "Physical Security",
    details: "Experience evaluating physical security requirements and configuring associated security devices which include biometric readers, smart door-locks, and NVR systems such as UniFi Protect for SOHO video surveillance purposes.",
    meta: { 
        iconkey: "physec", 
        last_updated: "", 
        hide: false, 
        topickeys: [ "unifiprotect" ], 
        links: []
    }
};


export const INFOSEC_SKILLS: SkillTemp[] = [
    SKILL_SECGEN,
    SKILL_SECVULN,
    SKILL_SECFIX,
    SKILL_PENTEST,
    SKILL_PHYSEC
];