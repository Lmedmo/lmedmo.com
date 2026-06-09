import { asset } from "$app/paths";
import type { AppIconTemp } from "$lib/config";


const HEALTH_PATH: string = "/icons/_health";

export const HEALTH_ICON: AppIconTemp = {
    key: "health",
    src: asset(`${HEALTH_PATH}/health/health.png`),
    alt: "health-icon",
    color: "#000000"
};

export const HEALTH_ICONS: AppIconTemp[] = [ 
    HEALTH_ICON
];