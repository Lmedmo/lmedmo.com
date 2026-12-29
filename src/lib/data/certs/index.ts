import type { InfoMetadataTemp } from "#lib/data";
import type { AppDocObj } from "#lib/config";
import { DOC_CERT_NOCTI_NCCRS_PDF, DOC_CERT_NOCTI_PNG, DOC_CERT_TESTOUT_SECPRO_PDF } from "#lib/config/docs.svelte.ts";

//$ MODELS ------------------------------------------------------------------------------------- //
export type CredentialTypeOpt = "Industry Certificate" | "Educational Certificate" | "Government Credential" | string;

export interface CertificateInfoTemp {
    name: string;
    type: CredentialTypeOpt;
    description: string;
    attachments: AppDocObj[]; // Certificate first, then any supporting documents
    meta: InfoMetadataTemp;
}


//~ DATA ------------------------------------------------------------------------------------- //
export const CRED_SECPRO: CertificateInfoTemp = {
    name: "TestOut Security Pro",
    type: "Industry Certificate",
    description: "Demonstrates ability to perform the essential duties of an IT security professional. This includes the ability to implement layered security through group policy objects, access control lists, wireless and wired local area network security measures, workstation and mobile device security measures, and maintain security protocols and best practices.",
    attachments: [DOC_CERT_TESTOUT_SECPRO_PDF],
    meta: { 
        iconkey: "testoutsecpro", 
        last_updated: "", 
        hide: false, 
        topickeys: [],
        links: []
    }
}
export const CRED_NOCTI: CertificateInfoTemp = {
    name: "NOCTI Workforce Competency in IT",
    type: "Industry Certificate",
    description: "Demonstrates competency in Professional Standards, Ethics, and Business Practices; General Computer Knowledge and Concepts; Hardware and Software Knowledge; Networking and Data Communications; and Information Security.",
    attachments: [DOC_CERT_NOCTI_PNG, DOC_CERT_NOCTI_NCCRS_PDF],
    meta: {
        iconkey: "nocticert",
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
    attachments: [],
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
    description: `Demonstrates knowledge and skills needed to earn a CompTIA certification through the completion of coursework designed to prepare for a specific exam / exam-set. The following CompTIA certification preparatory credentials have been earned:
    - A+ Prep Certification
    - Network+ Prep Certification
    - Security+ Prep Certification
    - Linux+ Prep Certification`,
    attachments: [],
    meta: {
        iconkey: "kctcs",
        last_updated: "",
        hide: false,
        topickeys: [],
        links: []
    }
}


export const CERTS_INFO: CertificateInfoTemp[] = [ CRED_SECPRO, CRED_NOCTI, CRED_USGOVOPM, CRED_KCTCS ];