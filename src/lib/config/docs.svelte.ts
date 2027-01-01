import { asset } from "$app/paths";

//~ Models ------------------------------------------------------------- */
export interface AppDocObj {
    filepath: string;
    filename: string;
}


//~ Document Mappings ---------------------------------------------------------------- */
//$ Resume Variants
export const DOC_CV_EXT: AppDocObj = {
    filepath: asset("files/career/resumé/v4.2.1/v4.2.1e-logan-edmondson-resume.pdf"),
    filename: "v4.2.1e-logan-edmondson-resume.pdf"
}
export const DOC_CV_SLIM: AppDocObj = {
    filepath: asset("files/career/resumé/v4.2.1/v4.2.1s-logan-edmondson-resume.pdf"),
    filename: "v4.2.1s-logan-edmondson-resume.pdf"
}
export const DOC_CV_ULTRASLIM: AppDocObj = {
    filepath: asset("files/career/resumé/v4.2.1/v4.2.1u-logan-edmondson-resume.pdf"),
    filename: "v4.2.1u-logan-edmondson-resume.pdf"
}

//$ References
export const DOC_REF_ANOBLE_PDF: AppDocObj = {
    filepath: asset("files/career/references/ref--allen_noble.pdf"),
    filename: "cvref--allen_noble.pdf"
}
export const DOC_REF_BJING_PDF: AppDocObj = {
    filepath: asset("files/career/references/ref--bill_jing.pdf"),
    filename: "cvref--bill_jing.pdf"
}
export const DOC_REF_DDRIF_PDF: AppDocObj = {
    filepath: asset("files/career/references/ref--dustin_drifmeyer.pdf"),
    filename: "cvref--dustin_drifmeyer.pdf"
}

//$ Education
export const DOC_EDU_TRANSCRIPT_GCTC_PDF: AppDocObj = {
    filepath: asset("files/education/transcript-kctcs-logan_edmondson.pdf"),
    filename: "transcript-kctcs-logan_edmondson.pdf"
}

//$ Projects
export const DOC_PROJX_FINANCEAPP_SS_PNG: AppDocObj = {
    filepath: asset("files/projects/financeapp/v2/cover.png"),
    filename: "cover.png"
}
export const DOC_PROJX_FINANCEAPP_DB_PNG: AppDocObj = {
    filepath: asset("files/projects/financeapp/asset/dbschema.png"),
    filename: "dbschema.png"
}
export const DOC_PROJX_RPSAPP_DB_PNG: AppDocObj = {
    filepath: asset("files/projects/rpsapp/prototype.png"),
    filename: "prototype.png"
}

//$ Certificates
export const DOC_CERT_TESTOUT_SECPRO_PDF: AppDocObj = {
    filepath: asset("files/certs/testout/testout-sec-pro.pdf"),
    filename: "cvcert--testout_sec_pro.pdf"
}
export const DOC_CERT_TESTOUT_SECPRO_PNG: AppDocObj = {
    filepath: asset("files/certs/testout/testout-sec-pro.png"),
    filename: "cvcert--testout_sec_pro.png"
}
export const DOC_CERT_NOCTI_PNG: AppDocObj = {
    filepath: asset("files/certs/nocti/nocti-certificate-ss.png"),
    filename: "cvcert--nocti_computer_technology.png"
}
export const DOC_CERT_NOCTI_NCCRS_PDF: AppDocObj = {
    filepath: asset("files/certs/nocti/nocti-nccrs.pdf"),
    filename: "cvcert--nocti_nccrs_credit_report.pdf"
}
export const DOC_CERT_INSIDER_THREAT_PDF: AppDocObj = {
    filepath: asset("files/certs/threatawareness/insider-threat-awareness.pdf"),
    filename: "cvcert--insider_threat_awareness.pdf"
}
export const DOC_CERT_INSIDER_THREAT_PNG: AppDocObj = {
    filepath: asset("files/certs/threatawareness/insider-threat-awareness.png"),
    filename: "cvcert--insider_threat_awareness.png"
}
