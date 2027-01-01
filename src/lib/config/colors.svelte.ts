import type { AppThemeOpt } from "./app.svelte";


export const BTN_GRADIENT_G = "linear-gradient(96deg, #86E500 9.18%, #5C0 52.2%, #00B22D 95.22%)";
export const BTN_GRADIENT_B = "linear-gradient(100deg, #4DB5FF 5%, #0080FF 50%, #05C 95%)";
export const BTN_GRADIENT_R = "linear-gradient(96deg, #F63 9.18%, #FF4314 52.2%, hsl(12deg 100% 46%) 95.22%)";
export const BTN_GRADIENT_O = "linear-gradient(96deg, hsl(34deg 100% 56%) 9.18%, #FF7300 52.2%, hsl(22deg 100% 46%) 95.22%)";
export const BTN_GRADIENT_Y = "linear-gradient(96deg, hsl(54deg 100% 62%) 9.18%, #FFD82D 52.2%, hsl(44deg 100% 52%) 95.22%)";
export const BTN_GRADIENT_P = "linear-gradient(96deg, #D22DFF 9.18%, #AA15FF 52.2%, hsl(275deg 100% 47%) 95.22%)";

export const VPANE_GRADIENT_G = "linear-gradient(97deg, #DCFFC0 2.36%, #4FB600 84.47%)";
export const VPANE_GRADIENT_B = "linear-gradient(97deg, #66CCFF 2.36%, #0080FF 84.47%)";
export const VPANE_GRADIENT_R = "linear-gradient(97deg, #FF8F8F 2.36%, #FF383C 84.47%)";
export const VPANE_GRADIENT_O = "linear-gradient(97deg, #FFB54C 2.36%, #FF7300 84.47%)";
export const VPANE_GRADIENT_Y = "linear-gradient(97deg, #FFF04C 2.36%, #FFD82D 84.47%)";
export const VPANE_GRADIENT_P = "linear-gradient(97deg, #D966FF 2.36%, #AA15FF 84.47%)";



export function themetxt(theme: AppThemeOpt): string {
    return theme === "dark" ? "#FFFFFF" : "#000000";
}
// Body/heading text in the v4 design: #202020 on light (h1 stays pure black), white on dark
export function themebodytxt(theme: AppThemeOpt): string {
    return theme === "dark" ? "#FFFFFF" : "#202020";
}
// Accent-colored text, e.g. list numbers. On light, bright accents such as the career yellow are toned
// down a little so they stand out from the white cards but stay vibrant; darker accents stay as they are.
export function themeaccenttxt(accentcolor: string, theme: AppThemeOpt): string {
    return theme === "dark" ? accentcolor : `oklch(from ${accentcolor} min(l, 0.84) c h)`;
}
// Quote text sits on its own card: dark-grey on the light card, white on the dark card
export function themequotetxt(theme: AppThemeOpt): string {
    return theme === "dark" ? "#FFFFFF" : "#505050";
}
