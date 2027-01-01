<script lang="ts">
    import type { BasicInfoTemp, LinkTemp } from "#lib/data";
    import type { AppPageCfgTemp, AppPageSidebarCfgTemp, AppThemeOpt } from "#lib/config";
    import { asset } from '$app/paths';
    import { page } from "$app/state";
    import { innerWidth } from 'svelte/reactivity/window';
    import { AppConfig, NODEGRID_L_TILE, NODEGRID_D_TILE, AppState, ABOUT_PAGECFGS, getPageByUrl } from "#lib/config";
    import { BASIC_INFO } from "#lib/data";
    import { Titlebar, SidebarMenu, SidebarShade, MobileActionBar, PageScrollbar, SiteFooter } from "#lib/ui";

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
</script>

<svelte:head>
    <title>{`${info.first_name} ${info.last_name}`}</title>
    <meta name="description" content="Personal Website" />
	<link rel="stylesheet" href={fontpath} />
</svelte:head>

<div class="f0" class:dark={theme === "dark"} style={bg}>
    <Titlebar title={`${info.first_name} ${info.last_name}`} {pages} {links} />
    <div class="pagecontentbox" class:desktop={desktopUIshown}>
        {#if sidebarcfg.display !== "none" && mobileUIshown && sbtoggle}
            <SidebarShade onclose={() => (sbtoggle = false)} />
        {/if}
        {#if sidebarcfg.display !== "none" && sidebarShown}
            <div class="sidebarBox">
                <SidebarMenu pages={sbpages} currentpage={currentPage} normalposition={desktopUIshown}/>
            </div>
        {/if}

        {@render children()}
    </div>

    <SiteFooter />

  {#if mobileUIshown}
    <div class="actionbarbox">
        <MobileActionBar bind:sidebartoggle={sbtoggle} currentpage={currentPage} />
    </div>
  {/if}

    <PageScrollbar dark={theme === "dark"} />
</div>


<style>
    /* Scrollbars of anything that scrolls inside a page: only a see-through handle, no track. The page's own one is
       PageScrollbar. html's background shows where a browser lets the page be pulled past its ends. */
    :global(html) {
        scrollbar-color: rgba(48, 48, 48, 0.30) transparent;
        background: #EEEEEE;
    }
    /* (Not light-dark(): the build replaces it with something that doesn't see a color-scheme set by a script) */
    :global(html:has(.f0.dark)) {
        scrollbar-color: rgba(255, 255, 255, 0.28) transparent;
        background: #151515;
    }

    /* The fade between the light and dark themes (fadetotheme in app.svelte.ts) */
    :global(::view-transition-old(root)), :global(::view-transition-new(root)) {
        animation-duration: 350ms;
        animation-timing-function: ease-in-out;
    }

    /* The glass of the titlebar's, sidebar's, section bar's and action bar's panes: put class="glasspane" on a pane, and its own
       style sets the size, corners and --glass-blur. The pane itself stays empty, and two layers lie behind its content:
       one for the glass, one for its sides. (A backdrop-filter on the pane would switch off those of everything in it.) */
    :global(.glasspane) {
        position: relative;
        isolation: isolate; /* keeps the layers (z-index -1) inside the pane */
    }
    :global(.glasspane::before), :global(.glasspane::after) {
        content: "";
        position: absolute;
        inset: 0;
        z-index: -1;
        border-radius: inherit;
        corner-shape: inherit;
        pointer-events: none;
        opacity: var(--fade, 1); /* for panes that fade in and out: fading the pane itself would switch off the blur */
    }
    /* A thin dark fill. Light bends around the top and bottom edges: a sharp bright line, and a soft glow inside it. */
    :global(.glasspane::before) {
        background: var(--glass-fill);
        box-shadow: var(--glass-shadow), var(--glass-edges);
        -webkit-backdrop-filter: blur(var(--glass-blur, 3px)) saturate(1.3) brightness(var(--glass-light, 1));
        backdrop-filter: blur(var(--glass-blur, 3px)) saturate(1.3) brightness(var(--glass-light, 1));
    }
    /* The sides bend the page behind them instead: darker, denser and blurrier, gone --glass-sidewidth inward */
    :global(.glasspane::after) {
        --sides: linear-gradient(90deg, #000, transparent var(--glass-sidewidth), transparent calc(100% - var(--glass-sidewidth)), #000);
        background: var(--glass-sides);
        -webkit-backdrop-filter: blur(6px) saturate(1.6);
        backdrop-filter: blur(6px) saturate(1.6);
        -webkit-mask-image: var(--sides);
        mask-image: var(--sides);
    }
    /* Add class "rim" to a low pane on a plain background: on the light theme, those sides show there as straight gray bands.
       This darkens only a thin line along the pane's outline instead, which follows its round corners. */
    .f0:not(.dark) :global(.glasspane.rim::after) {
        background: none;
        box-shadow: inset 4px 0 5px -4px rgba(48, 48, 48, 0.22), inset -4px 0 5px -4px rgba(48, 48, 48, 0.22);
        -webkit-backdrop-filter: none;
        backdrop-filter: none;
        -webkit-mask-image: none;
        mask-image: none;
    }

    /* The states of the buttons on those panes, the same everywhere: put class="glassbtn" on the button and
       class="btnface" on what's in it (icon, label).
        - hover, keyboard focus and a finger's press: a clear piece of glass (--hover-*) fades in behind the face
        - hover: the face also grows a little; it sinks while pressed
        - selected: no hover glass. Add class "selected" if the button has its own selected look, or "raised" to keep the
          glass there, lifted by a drop shadow (--raise).
       What is already open (aria-current="page" or aria-selected) doesn't move.
       The button's own style sets the size and corners, and --press for a wide one: the same percentage moves its ends
       much further. */
    :global(.glassbtn) {
        position: relative;
        cursor: pointer;
        -webkit-tap-highlight-color: transparent;
    }
    :global(.glassbtn::before) {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: inherit;
        corner-shape: inherit;
        pointer-events: none;
        background: var(--hover-fill);
        /* Always two shadows before the edges, so raising can be animated */
        box-shadow: 0 0 0 0 transparent, 0 0 0 0 transparent, var(--hover-edges);
        opacity: 0;
        transform: scale(0.8);
        transition: opacity 90ms ease, transform 150ms var(--spring), box-shadow 160ms ease;
    }
    :global(.btnface) {
        position: relative; /* above the glass */
        transition: transform 130ms var(--spring);
    }
    /* Only with a real pointer: on touch screens hover would stick after a tap */
    @media (hover: hover) {
        :global(.glassbtn:not(.selected):hover::before) { opacity: 1; transform: none; }
        :global(.glassbtn:hover > .btnface) { transform: scale(1.04); }
    }
    :global(.glassbtn:not(.selected):focus-visible::before),
    :global(.glassbtn:not(.selected):active::before) { opacity: 1; transform: none; }
    :global(.glassbtn:focus-visible) {
        outline: 2px solid #0080FF;
        outline-offset: 2px;
    }
    :global(.glassbtn.raised::before) {
        opacity: 1;
        transform: none;
        box-shadow: var(--raise), var(--hover-edges);
    }
    /* After hover, to win over it */
    :global(.glassbtn:active > .btnface) {
        transform: scale(var(--press, 0.92));
        transition-duration: 60ms;
    }
    :global(.glassbtn:is([aria-current="page"], [aria-selected="true"])) { cursor: default; }
    :global(.glassbtn:is([aria-current="page"], [aria-selected="true"]) > .btnface) { transform: none; }
    /* Reduced motion: only the fades */
    @media (prefers-reduced-motion: reduce) {
        :global(.glassbtn::before) { transform: none; transition: opacity 160ms ease; }
        :global(.glassbtn > .btnface), :global(.glassbtn:hover > .btnface), :global(.glassbtn:active > .btnface) { transform: none; }
    }

    /* --hover-*: a clear piece of glass on the pane's glass, for its buttons. Almost only edges.
       --raise: the drop shadow of a selected button that keeps that glass. */
    .f0 {
        --glass-fill: rgba(255, 255, 255, 0.46);
        --glass-sides: rgba(160, 160, 160, 0.20);
        --glass-sidewidth: 12px;
        --glass-shadow: 2px 4px 12px 0 rgba(48, 48, 48, 0.13);
        --glass-edges:
            0 0 1.5px 0 rgba(48, 48, 48, 0.22),
            inset 0 1.5px 1px -0.5px #FFFFFF,
            inset 0 -1.5px 1px -0.5px #FFFFFF,
            inset 0 7px 7px -5px rgba(255, 255, 255, 0.80),
            inset 0 -7px 7px -5px rgba(255, 255, 255, 0.65);
        --hover-fill: rgba(255, 255, 255, 0.40);
        --hover-edges:
            0 1px 3px 0 rgba(48, 48, 48, 0.12),
            inset 0 1px 1px -0.5px #FFFFFF,
            inset 0 -1px 1px -0.5px #FFFFFF,
            inset 2px 0 3px -2px rgba(48, 48, 48, 0.20),
            inset -2px 0 3px -2px rgba(48, 48, 48, 0.20);
        --raise: 1px 2px 3px 0 rgba(85, 85, 85, 0.08), 2px 4px 10px 0 rgba(85, 85, 85, 0.13);
    }
    .f0.dark {
        --glass-fill: rgba(16, 16, 16, 0.34);
        --glass-sides: rgba(0, 0, 0, 0.55);
        --glass-sidewidth: 18px;
        --glass-shadow: 2px 4px 14px 0 rgba(0, 0, 0, 0.35);
        --glass-edges:
            inset 0 1.5px 1px -0.5px rgba(255, 255, 255, 0.42),
            inset 0 -1.5px 1px -0.5px rgba(255, 255, 255, 0.32),
            inset 0 7px 7px -5px rgba(255, 255, 255, 0.16),
            inset 0 -7px 7px -5px rgba(255, 255, 255, 0.12);
        --hover-fill: rgba(255, 255, 255, 0.05);
        --hover-edges:
            inset 0 1px 1px -0.5px rgba(255, 255, 255, 0.34),
            inset 0 -1px 1px -0.5px rgba(255, 255, 255, 0.24),
            inset 2px 0 3px -2px rgba(0, 0, 0, 0.50),
            inset -2px 0 3px -2px rgba(0, 0, 0, 0.50);
        --raise: 1px 2px 3px 0 rgba(0, 0, 0, 0.30), 2px 4px 10px 0 rgba(0, 0, 0, 0.45);
    }

    .f0 {
      /* Shared by the titlebar and sidebar buttons: goes just past the end, then settles.
         A higher 2nd number is springier; 1 has no bounce. */
        --spring: cubic-bezier(0.34, 1.2, 0.64, 1);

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
        z-index: 1;
    }
    /* Desktop: a little more room around the page pane, the same at the sides and below it */
    .pagecontentbox.desktop { padding: 0 7px 7px; }
    /* Sticks to the bottom of the window over the pane; at the end of the page it rests below it.
       The -5px margins cancel .pagecontentbox's side padding so the bar spans the full width, as in the design. */
    .actionbarbox {
        position: sticky;
        z-index: 10; /* like the titlebar: above the section menu's layer (9, sectionmenu.svelte) */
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
    /* Floats over the left edge of the page content, below the titlebar (66px), and stays
       vertically centered while the page scrolls. It takes no space in .pagecontentbox, so
       the page content keeps the full width. Clicks pass through to the content beneath. */
    .sidebarBox {
        position: fixed;
        z-index: 3;
        top: 66px;
        left: 0px;
        height: calc(100dvh - 66px);
        pointer-events: none;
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

</style>
