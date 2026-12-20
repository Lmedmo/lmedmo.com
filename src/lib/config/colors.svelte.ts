export interface AppPageColorSet {
    main: string;
    frameGradL: string;
    frameGradD: string;
    tabGradL: string;
    tabGradD: string;
    frameStroke: string;
    frameShad: string;
    txtcolor: string;
}

//> Theme text colors (from the v4 layout design: black on light, white on dark) ------------ */
import type { AppTheme } from "./app.svelte";

export function themetxt(theme: AppTheme): string {
    return theme === "dark" ? "#FFFFFF" : "#000000";
}
// Body/heading text in the v4 design: #202020 on light (h1 stays pure black), white on dark
export function themebodytxt(theme: AppTheme): string {
    return theme === "dark" ? "#FFFFFF" : "#202020";
}
// Quote text sits on its own card: dark-grey on the light card, white on the dark card
export function themequotetxt(theme: AppTheme): string {
    return theme === "dark" ? "#FFFFFF" : "#505050";
}
