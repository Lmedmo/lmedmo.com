import { tick } from "svelte";
import { innerWidth } from 'svelte/reactivity/window';
import {
    ABOUT_PAGECFGS,
    ALL_PAGECFGS,
    APP_BASELINE_FONTSIZE,
    APP_FONTS,
    APP_TEXT_LEVELS,
    LE_NOFILL_D_ICON,
    LE_NOFILL_L_ICON
} from "#lib/config";
import type {
    AppIconTemp,
    AppFontDefinitionTemp,
    AppTextCfgTemp,
    AppPageCfgTemp,
    AppRoutingPageCfgTemp,
    AppPageSidebarCfgTemp
} from "#lib/config";


//> Models ------------------------------------------------------- */
export type AppThemeOpt = "light" | "dark" | "none";

export interface AppStateTemp {
    page: AppPageCfgTemp;
    theme: AppThemeOpt;
    // The mobile section bar while it is at, or close to, the titlebar. The titlebar's fill then extends behind it.
    sectionbar?: { left: number, right: number, top: number, bottom: number };
}

export interface AppConfigTemp {
    iconLight: AppIconTemp;
    iconDark: AppIconTemp;
    contentmaxwidth: number;
    desktopminwidth: number;
    theme: AppThemeOpt
    text: AppTextCfgTemp;
    fonts: AppFontDefinitionTemp[];
    pages: AppPageCfgTemp[];
    rt_pages: AppRoutingPageCfgTemp[];
}

export const AppConfig: AppConfigTemp = {
    iconLight: LE_NOFILL_D_ICON,
    iconDark: LE_NOFILL_L_ICON,
    contentmaxwidth: 1300,
    desktopminwidth: 720,
    theme: "light",
    text: {
        baselinefontsize: APP_BASELINE_FONTSIZE,
        levels: APP_TEXT_LEVELS
    },
    fonts: APP_FONTS,
    pages: ALL_PAGECFGS,
    rt_pages: [
        {
            id: 0,
            page_id: 1,
            default_redirect_page_id: 2
        }
    ]
};

/** True on screens narrower than the desktop layout. Reactive: use it inside $derived or markup. */
export function ismobile(): boolean {
    return (innerWidth.current || AppConfig.desktopminwidth) < AppConfig.desktopminwidth;
}

export function defaultAppPage(): AppPageCfgTemp {
    let p = AppConfig.pages[0];
    return p
}

//> Theme persistence ------------------------------------------------------- */
// A saved choice (localStorage) wins; otherwise follow the OS/browser color scheme.
const THEME_STORAGE_KEY = "lmedmo-theme";
const inBrowser = typeof window !== "undefined";

function readSavedTheme(): AppThemeOpt | null {
    if (!inBrowser) return null;
    try {
        const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
        return saved === "light" || saved === "dark" ? saved : null;
    } catch {
        return null; // storage blocked (private mode, etc.)
    }
}

function systemTheme(): AppThemeOpt {
    if (inBrowser && window.matchMedia("(prefers-color-scheme: dark)").matches) return "dark";
    return "light";
}

function applyColorScheme(theme: AppThemeOpt) {
    // Lets native UI (scrollbars, form controls) match the chosen theme
    if (inBrowser) document.documentElement.style.colorScheme = theme === "dark" ? "dark" : "light";
}

// Waits until the page's images are ready to draw, but never longer than `limit` ms
function imagesready(limit: number): Promise<unknown> {
    const images = [...document.images].filter((img) => !img.complete).map((img) => img.decode().catch(() => {}));
    return Promise.race([Promise.all(images), new Promise((done) => setTimeout(done, limit))]);
}

// Changes the theme with one smooth fade over the whole page: a View Transition takes a picture of the old theme
// and fades it into the new one. That also covers what CSS can't animate itself, like gradients and icons.
// The fade's time is set in +layout.svelte. Browsers without View Transitions change at once.
function fadetotheme(theme: AppThemeOpt) {
    const change = () => {
        AppState.theme = theme;
        applyColorScheme(theme);
    };
    if (!inBrowser || !document.startViewTransition) return change();

    const fade = document.startViewTransition(async () => {
        change();
        await tick(); // the page now has the new theme's icons...
        await imagesready(200); // ...which may still be loading: don't fade to empty spots
    });
    // Rejects when the fade is skipped (a hidden tab, or a quick second switch). The theme still changes.
    fade.ready.catch(() => {});
}

export const AppState: AppStateTemp = $state({
    page: defaultAppPage(),
    theme: readSavedTheme() ?? systemTheme(),
});

applyColorScheme(AppState.theme);

// While the user hasn't picked a theme explicitly, track live OS theme changes
if (inBrowser) {
    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
        if (readSavedTheme() === null) fadetotheme(systemTheme());
    });
}

export function setTheme(theme: AppThemeOpt) {
    console.log("[fn]: setTheme, [arg]: 'theme' = ", theme);

    if (theme !== AppState.theme) fadetotheme(theme);

    if (inBrowser && (theme === "light" || theme === "dark")) {
        try { window.localStorage.setItem(THEME_STORAGE_KEY, theme); } catch { /* storage blocked: choice lasts for this session only */ }
    }
}

export function setPage(p: AppPageCfgTemp, s: AppPageSidebarCfgTemp) {
    console.log("[fn]: setPage, [arg]: 'p' = ", p);

    AppState.page.id = p.id;
    AppState.page.url = p.url;
    AppState.page.name = p.name;
    AppState.page.iconset = p.iconset;
    AppState.page.parent = p.parent;
    AppState.page.sidebar = s;

    console.log("[fn]: setPage, [updated-state]: 'AppState' = ", $state.snapshot(AppState));
}