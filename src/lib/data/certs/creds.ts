import type { InfoMetadataTemp } from "$lib/data";

//$ MODELS ------------------------------------------------------------------------------------- //
export type CredentialTypeOpt = "Industry Certificate" | "Educational Certificate" | "Government Credential" | string;

export interface CertificateInfoTemp {
    name: string;
    type: CredentialTypeOpt;
    description: string;
    meta: InfoMetadataTemp;
}

//) DATA ------------------------------------------------------------------------------------- //
export const CRED_SECPRO: CertificateInfoTemp = {
    name: "TestOut Security Pro",
    type: "Industry Certificate",
    description: "Demonstrates ability to perform tasks commonly performed by IT security professionals (Network administrators, Systems administrators and IT security specialists). These tasks include the ability to implement layered security through group policy objects, access control lists, wireless and wired local area network security measures, workstation and mobile device security measures, and maintain security protocols and best practices.",
    meta: { 
        iconkey: "testoutsecpro", 
        last_updated: "", 
        hide: false, 
        topickeys: [],
        links: []
    }
}
export const CRED_NOCTI: CertificateInfoTemp = {
    name: "NOCTI Workforce Competency Credential in Computer Technology",
    type: "Industry Certificate",
    description: "Demonstrates competency in Professional Standards, Ethics, and Business Practices; General Computer Knowledge and Concepts; Hardware and Software Knowledge; Networking and Data Communications; and Security.",
    meta: {
        iconkey: "nocti",
        last_updated: "",
        hide: false,
        topickeys: [],
        links: []
    }
}
export const CRED_USGOVOPM: CertificateInfoTemp = {
    name: "High Public Trust",
    type: "Government Credential",
    description: "Indicates no criminal record, illegal drug involvements, financial delinquencies, mental health concerns, alcohol related incidents, civil court actions, misuse of computer systems, or subversive activities for the past seven to ten years.",
    meta: {
        iconkey: "usgovopm",
        last_updated: "",
        hide: false,
        topickeys: [],
        links: []
    }
}
export const CRED_KCTCS: CertificateInfoTemp = {
    name: "Gateway / KCTCS Certificates",
    type: "Educational Certificate",
    description: "Demonstrates possession of the knowledge and skillset needed to earn a CompTIA certification through the completion of coursework designed to prepare for a specific exam / exam-set. The following CompTIA certification preparatory credentials have been earned: \n - A+ Prep Certification \n - Network+ Prep Certification \n - Security+ Prep Certification \n - Linux+ Prep Certification",
    meta: {
        iconkey: "kctcscert",
        last_updated: "",
        hide: false,
        topickeys: [],
        links: []
    }
}