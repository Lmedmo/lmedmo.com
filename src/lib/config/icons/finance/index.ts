import { asset } from "$app/paths";
import type { AppIconTemp } from "$lib/config";


const FINANCE_PATH: string = "/icons/_finance";

export const CASH_ICON: AppIconTemp = {
    key: "cash",
    src: asset(`${FINANCE_PATH}/cash/cash.png`),
    alt: "cash-icon",
    color: "#000000"
};

export const FINANCE_ICONS: AppIconTemp[] = [ 
    CASH_ICON
];