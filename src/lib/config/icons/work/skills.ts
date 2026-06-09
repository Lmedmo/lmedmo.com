import { asset } from "$app/paths";
import type { AppIconTemp } from "$lib/config";


const SKILLS_PATH: string = "/icons/_work/_skills";

export const ASSETMGMT_ICON: AppIconTemp = {
    key: "assetmgmt",
    src: asset(`${SKILLS_PATH}/assetmgmt/v3.4.1-asset_mgmt--3d-std-x1-195br-256p.png`),
    alt: "asset_mgmt-icon",
    color: "#17CE63"
}
export const DESIGN_ICON: AppIconTemp = {
    key: "design",
    src: asset(`${SKILLS_PATH}/design/v3.4-design--3d-std-x1-195br-256p.png`),
    alt: "design-icon",
    color: "#95DB00"
}
export const DOCS_ICON: AppIconTemp = {
    key: "docs",
    src: asset(`${SKILLS_PATH}/docs/v3.4-docs--3d-std-x1-195br-256p.png`),
    alt: "docs-icon",
    color: "#0080FF"
}
export const TEAMWORK_ICON: AppIconTemp = {
    key: "teamwork",
    src: asset(`${SKILLS_PATH}/teamwork/v3.4.1-teamwork--3d-std-x1-195br-256p.png`),
    alt: "teamwork-icon",
    color: "#A413EC"
}

export const SKILL_ICONS: AppIconTemp[] = [ 
    ASSETMGMT_ICON,
    DESIGN_ICON,
    DOCS_ICON,
    TEAMWORK_ICON
];