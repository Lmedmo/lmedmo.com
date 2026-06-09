import { asset } from "$app/paths";
import type { AppIconTemp } from "$lib/config";


const VC_PATH: string = "/icons/_tech/_dev/_vercontrol";

export const VERSCTRL_ICON: AppIconTemp = {
    key: "versctrl",
    src: asset(`${VC_PATH}/vercontrol/v3.4.1-versctrl--3d-std-x1-195br-256p.png`),
    alt: "version_control_icon",
    color: "#FF8800"
}
export const GIT_ICON: AppIconTemp = {
    key: "git",
    src: asset(`${VC_PATH}/git/v3.4-git--3d-std-x1-195br-256p.png`),
    alt: "git-icon",
    color: "#FF6B30"
}
// export const GITBUTLER_ICON: AppIconTemp = {
//     key: "gitbutler",
//     src: asset(`${VC_PATH}/gitbutler/.png`),
//     alt: "gitbutler-icon",
//     color: "#000000"
// }
export const GITHUB_ICON: AppIconTemp = {
    key: "github",
    src: asset(`${VC_PATH}/github/github.png`),
    alt: "github-icon",
    color: "#000000"
}
export const GITLAB_ICON: AppIconTemp = {
    key: "gitlab",
    src: asset(`${VC_PATH}/gitlab/v3.4-gitlab--3d-std-x1-195br-256p.png`),
    alt: "gitlab-icon",
    color: "#085891"
}

export const VC_ICONS: AppIconTemp[] = [ 
    VERSCTRL_ICON,
    GIT_ICON,
    // GITBUTLER_ICON,
    // GITHUB_ICON,
    GITLAB_ICON 
];