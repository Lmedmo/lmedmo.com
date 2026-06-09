import { asset } from "$app/paths";
import type { AppIconTemp } from "$lib/config";


const DEVTOOL_PATH: string = "/icons/_tech/_dev/_tools";

export const VSCODE_ICON: AppIconTemp = {
    key: "vscode",
    src: asset(`${DEVTOOL_PATH}/vscode/v3.4-vscode--3d-alt_lt-x1-195br-256p.png`),
    alt: "vscode-icon",
    color: "#156AF3"
}
export const COMMANDLINE_ICON: AppIconTemp = {
    key: "commandline",
    src: asset(`${DEVTOOL_PATH}/commandline/v3.4-commandline--3d-std-x1-195br-256p.png`),
    alt: "commandline-icon",
    color: "#000000"
}

export const DEVTOOL_ICONS: AppIconTemp[] = [ VSCODE_ICON, COMMANDLINE_ICON ];