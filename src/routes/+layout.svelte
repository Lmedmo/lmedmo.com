<script lang="ts">
    import type { BasicInfoTemp, LinkTemp } from "#lib/data";
    import type { AppPageCfgTemp, AppPageSidebarCfgTemp, AppThemeOpt } from "#lib/config";
    import type { AssetPath } from "$app/types";
    import { asset } from '$app/paths';
    import { page } from "$app/state";
    import { innerWidth } from 'svelte/reactivity/window';
    import { AppConfig, NODEGRID_L_TILE, NODEGRID_D_TILE, LMEDMO_GRAD_ICON, AppState, ABOUT_PAGECFGS, getPageByUrl } from "#lib/config";
    import { BASIC_INFO } from "#lib/data";
    import { Titlebar, SidebarMenu, MobileActionBar } from "#lib/ui";

	let { children } = $props();

    let pages: AppPageCfgTemp[] = AppConfig.pages;
    let currentPage: AppPageCfgTemp = $derived(getPageByUrl(page.url.pathname));

    let info: BasicInfoTemp = BASIC_INFO;
    let links: LinkTemp[] = $derived(BASIC_INFO.meta.links);

    let sidebarcfg: AppPageSidebarCfgTemp = $derived(AppState.page.sidebar ?? { display: "none", shown: false, options: ABOUT_PAGECFGS });

    let styleL = `
        background:
            url(${NODEGRID_L_TILE}) 0% 0% / 2% auto repeat,
            linear-gradient(97deg, #FAFAFA 3%, #EEE 85%);
        background-blend-mode: plus-lighter, normal;
    `;
    let styleD = `
        background:
            url(${NODEGRID_D_TILE}) 0% 0% / 2% auto repeat,
            linear-gradient(97deg, #252525 3%, #151515 85%);
    `;
    
    let theme: AppThemeOpt = $derived(AppState.theme);

    let bg = $derived(theme === "light" ? styleL : styleD);
    
    let deskminwidth = AppConfig.desktopminwidth;
    let vfwidth: number = $derived(innerWidth.current ? innerWidth.current : deskminwidth);
    let mobileUIshown: boolean = $derived(vfwidth < deskminwidth);
    let desktopUIshown: boolean = $derived(!mobileUIshown);
    
    let sbtoggle: boolean = $derived(sidebarcfg.shown);
    let sbpages: AppPageCfgTemp[] = $derived(sidebarcfg.options);
    let sidebarShown: boolean = $derived(sbtoggle || desktopUIshown);
    
    let fontpath = $derived(asset('fonts/fonts.css'));
    const faviconpath = asset(`${LMEDMO_GRAD_ICON.pack}/${LMEDMO_GRAD_ICON.key}.svg` as AssetPath);
</script>

<svelte:head>
    <title>{`${info.first_name} ${info.last_name}`}</title>
    <link rel="icon" href={faviconpath} />
    <meta name="description" content="Personal Website" />
	<link rel="stylesheet" href={fontpath} />
</svelte:head>

<div class="f0" style={bg}>
    <Titlebar title={`${info.first_name} ${info.last_name}`} {pages} {links} />
    <div class="pagecontentbox">
        {#if sidebarcfg.display !== "none" && sidebarShown}
            <div class="sidebarlayer" class:right={sidebarcfg.display === "right"}>
                <div class="sidebarBox">
                    <SidebarMenu pages={sbpages} currentpage={currentPage} normalposition={desktopUIshown}/>
                </div>
            </div>
        {/if}

        {@render children()}
    </div>

  {#if mobileUIshown}
    <div class="actionbarbox">
        <MobileActionBar bind:sidebartoggle={sbtoggle} currentpage={currentPage} />
    </div>
  {/if}
</div>


<style>
    .f0 {
      /* Positioning */
        position: absolute;
		z-index: 0;
		top: 0px;
		right: 0px;
		min-height: 100%;
		left: 0px;

      /* Layout */
		display: flex;
		box-sizing: border-box;
		flex-direction: column;
		align-items: center;
        align-self: stretch;
        flex: 1 0 0;
    }
    .pagecontentbox {
        display: flex;
        padding: 0 5px;
        align-items: flex-start;
        flex: 1 0 0;
        align-self: stretch;
        box-sizing: border-box;
    }
    /* Sticks to the bottom of the window over the pane; at the end of the page it rests below it.
       The -5px margins cancel .pagecontentbox's side padding so the bar spans the full width, as in the design. */
    .actionbarbox {
        position: sticky;
        z-index: 3;
        bottom: 0;
        left: 0px;
        right: 0px;
        display: flex;
        align-self: stretch;
        /* margin: 0 -5px; */
    }
    .actionbarbox > :global(*) {
        flex: 1 0 0;
    }
    /* Full-height layer over the pane's edge. -5px cancels .pagecontentbox's side padding so the
       sidebar lines up with the window edge, as in the design. Clicks pass through to the pane. */
    .sidebarlayer {
        position: absolute;
        z-index: 2;
        top: 0;
        bottom: 0;
        left: -5px;
        pointer-events: none;
    }
    .sidebarlayer.right {
        left: auto;
        right: -5px;
    }
    .sidebarBox {
    /* Stick below the titlebar so the menu stays centered while the page scrolls.
       66px is the titlebar height. */
        position: sticky;
        top: 66px;
        height: calc(100dvh - 66px);
        display: flex;
        box-sizing: border-box;
        flex-direction: column;
        justify-content: center;
        align-items: flex-start;
    }
    /* Only the button bar takes clicks (the menu's wrapper stretches to the full height) */
    .sidebarBox :global(.buttonbar) {
        pointer-events: auto;
    }
    .sidebarlayer.right .sidebarBox {
        align-items: flex-end;
    }
</style>
