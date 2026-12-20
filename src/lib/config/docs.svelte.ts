import { asset } from "$app/paths";

//~ Models ------------------------------------------------------------- */
export interface AppDocObj {
    filepath: string;
    filename: string;
}


//$ Document Mappings ---------------------------------------------------------------- */
export const DOC_CV_EXT: AppDocObj = {
    filepath: asset("files/resumé/v4.2.1/v4.2.1e-logan-edmondson-resume.pdf"),
    filename: "v4.2.1e-logan-edmondson-resume.pdf"
}
export const DOC_CV_SLIM: AppDocObj = {
    filepath: asset("files/resumé/v4.2.1/v4.2.1s-logan-edmondson-resume.pdf"),
    filename: "v4.2.1s-logan-edmondson-resume.pdf"
}
export const DOC_CV_ULTRASLIM: AppDocObj = {
    filepath: asset("files/resumé/v4.2.1/v4.2.1u-logan-edmondson-resume.pdf"),
    filename: "v4.2.1u-logan-edmondson-resume.pdf"
}
export const DOC_REF_ANOBLE_PDF: AppDocObj = {
    filepath: asset("files/references/ref--allen_noble.pdf"),
    filename: "cvref--allen_noble.pdf"
}
export const DOC_REF_BJING_PDF: AppDocObj = {
    filepath: asset("files/references/ref--bill_jing.pdf"),
    filename: "cvref--bill_jing.pdf"
}
export const DOC_REF_DDRIF_PDF: AppDocObj = {
    filepath: asset("files/references/ref--dustin_drifmeyer.pdf"),
    filename: "cvref--dustin_drifmeyer.pdf"
}
