import type { AppStateTemp, AppPageCfgTemp } from "$lib/config";
import { defaultAppPage } from "$lib/config";


//) State ------------------------------------------ */
export const AppState: AppStateTemp = $state({
    page: defaultAppPage(),
});

export function setPage(p: AppPageCfgTemp) {
    console.log("[fn]: setPage, [arg]: 'p' = ", p);

    AppState.page.id = p.id;
    AppState.page.url = p.url;
    AppState.page.name = p.name;
    AppState.page.iconset = p.iconset;
    AppState.page.parent = p.parent;

    console.log("[fn]: setPage, [updated-state]: 'AppState' = ", $state.snapshot(AppState));
}