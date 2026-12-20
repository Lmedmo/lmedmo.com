<script lang="ts">
    import { asset } from '$app/paths';
    import type { AssetPath } from '$app/types';
    import type { AppIconTemp, AppPageCfgTemp, AppTheme } from "#lib/config";
    import type { LinkTemp } from "#lib/data";
    import { page } from "$app/state";
    import { innerWidth } from 'svelte/reactivity/window';
    import { AppConfig, getPageByUrl, AppState } from "#lib/config";
    import { Iconblock } from '#lib/components';
    import { TbarNavBtn, TbarLinkBtn, TbarBtnDrawer } from "#lib/ui";

    let {
        title,
        pages,
        links
    }: {
        title: string,
        pages: AppPageCfgTemp[],
        links: LinkTemp[]
    } = $props();

    let deskminwidth = AppConfig.desktopminwidth;
    let theme: AppTheme = $derived(AppState.theme);
    let appicon = $derived(theme === "light" ? AppConfig.iconLight : AppConfig.iconDark);
    let appiconsrc = $derived(asset(`${appicon.pack}/${appicon.key}.svg` as AssetPath));
    let tbwidth = $derived(innerWidth.current);
    let showdesktopstyle = $derived(tbwidth && tbwidth >= deskminwidth);
    let style = $derived(showdesktopstyle ? "justify-content: space-between;" : "justify-content: flex-start;");
    let darkmode: boolean = $derived(theme === "dark");

    let url = $derived(page.url.pathname);
    
    let currentPage: AppPageCfgTemp = $derived(getPageByUrl(url));
    let pagecolor: string = $derived(currentPage.colors.main);
    let pageicon: AppIconTemp = $derived(currentPage.iconset.alt);

    let mainpgs: AppPageCfgTemp[] = $derived(pages.filter((pg) => pg.parent === 0));
</script>


<div class="titlebar" class:dark={darkmode} class:desktop={showdesktopstyle} {style}>
    <div class="pane titleboxpane" class:withtxt={currentPage.id === 0}>
        <img class="icon" src={appiconsrc} alt={appicon.alt} />

        <div class="separatorbox">
            <div class="separator"></div>
        </div>

        {#if (currentPage.id !== 0)}
            <Iconblock icon={pageicon} style={"tbar"} />
        {:else}
            <span class="titletxt">{title}</span>
        {/if}
    </div>

  {#if showdesktopstyle}
    <div class="pane tbarnavpane">
        {#each mainpgs as p}
            <TbarNavBtn tabpagecfg={p} activpgcfg={currentPage} />
        {/each}
    </div>


    <div class="rightgroup">
        <TbarBtnDrawer />
        <div class="pane tbarlinkpane">
            {#each links as link}
                <TbarLinkBtn type={link.type} displayname={link.displayname} url={link.url}
                    icon={link.icon}
                    hovicon={link.hovicon}
                    accentcolor={pagecolor}
                />
            {/each}
        </div>
    </div>
  {/if}
</div>


<style>
    .titlebar {
    /* Positioning */
        position: sticky;
        z-index: 10; /* stay above the scrolling page content */
        top: 0px;
        left: 0px;
        right: 0px;
    /* Layout (mobile: 9 / 9 / 7 / 9, desktop: 8 / 9) */
        display: flex;
        box-sizing: border-box;
        align-items: center;
        align-self: stretch;
        padding: 9px 9px 7px;
    }
    .titlebar.desktop { padding: 8px 9px; }

    /* Shared glass pane (titleboxpane, tbarnavpane, tbarlinkpane). Light = frosted white, dark = grey glass. */
    .pane {
        position: relative;
        display: flex;
        box-sizing: border-box;
        justify-content: center;
        align-items: center;
        border-radius: 28px;
        background: radial-gradient(
            50% 50% at 50% 50%,
            rgba(255, 255, 255, 0.855) 35%,
            rgba(255, 255, 255, 0.72) 90%,
            rgba(255, 255, 255, 0.675) 100%
        );
        box-shadow:
            4px 3px 10px 0 rgba(128, 128, 128, 0.20),
            inset 3px 2px 5px 0 rgba(255, 255, 255, 0.60),
            inset -3px -2px 5px 0 rgba(255, 255, 255, 0.60);
        backdrop-filter: blur(1.5px);
    }
    .titlebar.dark .pane {
        background: radial-gradient(
            50% 50% at 50% 50%,
            rgba(85, 85, 85, 0.57) 35%,
            rgba(85, 85, 85, 0.48) 90%,
            rgba(85, 85, 85, 0.45) 100%
        );
        box-shadow:
            3px 3px 12px 0 rgba(85, 85, 85, 0.30),
            inset 2px 2px 2px 0 rgba(255, 255, 255, 0.18),
            inset -2px -2px 2px 0 rgba(255, 255, 255, 0.18);
        backdrop-filter: blur(2.5px);
    }

    /* titleboxpane: app icon | separator | page icon (or title text on the home page) */
    .titleboxpane {
        padding: 4px 15px;
        gap: 8px;
    }
    .titleboxpane.withtxt {
        padding: 4px 12px;
        gap: 10px;
    }
    .titletxt {
        color: #404040;
        font-family: 'Mulish', sans-serif;
        font-size: 18px;
        font-weight: 490;
        letter-spacing: 0.01em;
        font-feature-settings: "case" 1, "liga" 0;
        white-space: nowrap;
    }
    .titlebar.dark .titletxt { color: #FFFFFF; }

    /* tbarnavpane */
    .tbarnavpane {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        padding: 4px 5px;
        gap: 10px;
    }

    /* Right side: button drawer + link pane */
    .rightgroup {
        display: flex;
        align-items: flex-start;
        gap: 12px;
    }
    .tbarlinkpane {
        padding: 4px 10px;
        gap: 10px;
    }

    .icon {
        display: flex;
        width: 40px;
        height: 40px;
        box-sizing: border-box;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        flex-shrink: 0;
    }
    /* 1px divider with a 2px trailing gutter (3px wide in the design) */
    .separatorbox {
        display: flex;
        padding: 4px 2px 4px 0;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        align-self: stretch;
    }
    .separator {
        display: flex;
        width: 1px;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        flex: 1 0 0;
        border-radius: 0.5px;
        background: #888888;
        box-shadow:
            1px 1px 1.5px 0 rgba(0, 0, 0, 0.20),
            inset 0.25px 0.25px 0.3px 0 rgba(248, 248, 248, 0.60),
            inset -0.25px -0.25px 0.3px 0 rgba(48, 48, 48, 0.32);
    }
    .titlebar.dark .separator { box-shadow: none; }
</style>
