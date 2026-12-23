<script lang="ts">
    import type { Snippet } from "svelte";
    import type { AppPageSidebarCfgTemp, AppPageCfgTemp, SidebarDisplayOpt } from "#lib/config";
    import { innerWidth } from 'svelte/reactivity/window';
    import { AppConfig, AppState } from "#lib/config";
    import { SidebarMenu, MobileActionBar } from "#lib/ui";

    let {
        header,
        bodycontent,
        pagecfg,
        tileimgpath,
        sidebarcfg,
    }: {
        header: Snippet,
        bodycontent: Snippet,
        pagecfg: AppPageCfgTemp,
        tileimgpath?: string,
        sidebarcfg: AppPageSidebarCfgTemp
    } = $props();


    let pgcfg: AppPageCfgTemp = $derived(pagecfg);
    let theme = $derived(AppState.theme);

    // v4 viewpane layers, bottom to top:
    //   .viewpane       -> page gradient (pagecfg.colors.vpaneGrad)
    //   .contentcanvas  -> page tile pattern (overlay blend, 40%)
    //   .headerbox      -> top of the theme overlay gradient
    //   .bodybox        -> rest of the theme overlay gradient (seamless with the header's bottom stop)
    // Theme-specific overlay colors live in the CSS (.viewpane.dark).
    let panestyle = $derived(`--vp-grad: ${pgcfg.colors.vpaneGrad}; --vp-tile: url(${tileimgpath});`);

    let deskminwidth = AppConfig.desktopminwidth;
    let vfwidth: number = $derived(innerWidth.current ? innerWidth.current : deskminwidth);

    let sbtoggle: boolean = $state(false);
    let sbpages: AppPageCfgTemp[] = $derived(sidebarcfg.options);

    let mobileUIshown: boolean = $derived(vfwidth < deskminwidth);
    let desktopUIshown: boolean = $derived(!mobileUIshown);
    let sidebarShown: boolean = $derived(sbtoggle || desktopUIshown);
</script>


<!-- The sidebar sits outside the viewpane and floats over its edge (v4-layout design) -->
<div class="viewlayout">
    {#if sidebarcfg.display !== "none" && sidebarShown}
      <div class="sidebarlayer" class:right={sidebarcfg.display === "right"}>
          <div class="sidebarBox">
              <SidebarMenu pages={sbpages} currentpage={pgcfg} normalposition={desktopUIshown}/>
          </div>
      </div>
    {/if}

  <div class="viewpane" class:dark={theme === "dark"} class:mobile={mobileUIshown} style={panestyle}
       class:inset-l={desktopUIshown && sidebarcfg.display === "left"}
       class:inset-r={desktopUIshown && sidebarcfg.display === "right"}>
    <div class="contentcanvas">
        <div class="headerbox">
            {@render header()}
        </div>
        <div class="bodybox">
            {@render bodycontent()}
        </div>
    </div>
  </div>

  <!-- Like the sidebar, the action bar sits outside the viewpane (v4-layout design) -->
  {#if mobileUIshown}
    <div class="actionbarbox">
        <MobileActionBar bind:sidebartoggle={sbtoggle} currentpage={pgcfg} />
    </div>
  {/if}
</div>


<style>
    /* Theme overlay colors: header fades from --vp-hdr-top to --vp-base, body continues from --vp-base */
    .viewpane {
        --vp-hdr-top: rgba(255, 255, 255, 0.10);
        --vp-base: rgb(252, 252, 252);
        --vp-body: linear-gradient(180deg, var(--vp-base) 0%, var(--vp-base) 10%, rgba(252, 252, 252, 0.90) 60%, rgba(252, 252, 252, 0.98) 95%, #fff 100%);
        --vp-shadow: 1px 2px 8px 2px rgba(112, 112, 112, 0.30);
        --vp-rim: inset -2px -2px 3px 0 rgba(255, 255, 255, 0.50), inset 2px 2px 3px 0 rgba(255, 255, 255, 0.50);
    }
    .viewpane.dark {
        --vp-hdr-top: rgba(48, 48, 48, 0.10);
        --vp-base: rgb(32, 32, 32);
        --vp-body: linear-gradient(180deg, var(--vp-base) 0%, var(--vp-base) 10%, rgba(32, 32, 32, 0.90) 60%, rgba(16, 16, 16, 0.98) 95%, #000 100%);
    }
    .viewpane.mobile {
        --vp-shadow: 1px 1px 10px 2px rgba(255, 255, 255, 0.30);
        --vp-rim: inset 1px -1px 2px 0 rgba(255, 255, 255, 0.50), inset -2px 2px 3px 0 rgba(255, 255, 255, 0.45);
    }

    /* Layer 1: page gradient */
    .viewpane {
        position: relative;
        isolation: isolate;
        display: flex;
        box-sizing: border-box;
        align-items: flex-start;
        flex: 1 0 0;
        border-radius: 28px;
        overflow: clip;
        background: var(--vp-grad);
        box-shadow: var(--vp-shadow);
    }
    /* Inner white rim, drawn over the content */
    .viewpane::after {
        content: "";
        position: absolute;
        inset: 0;
        z-index: 1;
        border-radius: inherit;
        pointer-events: none;
        box-shadow: var(--vp-rim);
    }
    .contentcanvas {
        position: relative;
        z-index: 1;
        isolation: isolate;
        display: flex;
        flex-direction: column;
        align-items: center;
        flex: 1 0 0;
        min-width: 0;
        align-self: stretch;
        border-radius: 28px;
    }
    /* Layer 2: page tile pattern */
    .contentcanvas::before {
        content: "";
        position: absolute;
        inset: 0;
        z-index: -1;
        border-radius: inherit;
        pointer-events: none;
        background: var(--vp-tile) 0 0 / 204.8px 204.8px repeat;
        mix-blend-mode: overlay;
        opacity: 0.4;
    }
    /* Layer 3: theme overlay, split across header and body */
    .headerbox {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        align-self: stretch;
        background: linear-gradient(180deg, var(--vp-hdr-top), var(--vp-base));
        backdrop-filter: blur(4px);
    }
    .bodybox {
        display: flex;
        flex-direction: column;
        align-items: center;
        align-self: stretch;
        flex: 1 0 auto;
        padding-bottom: 80px;
        background: var(--vp-body);
        backdrop-filter: blur(2.5px);
    }
    /*
    	box-shadow: 1px -1px 2px 0 rgba(255, 255, 255, 0.50) inset, -2px 2px 3px 0 rgba(255, 255, 255, 0.45) inset;
     	backdrop-filter: blur(2.5px);
        border-radius: 20px;
        overflow-x: clip;
        overflow-y: scroll;
        scrollbar-width: none;
        scrollbar-gutter: stable;
        scrollbar-color: rgba(0, 0, 0, 0.05) transparent;
    */
    /* On desktop the sidebar overlaps the pane by 68px (15px gap + 58px bar - 5px page padding);
       inset the content by that much so nothing sits under it, while the overlay backgrounds stay full width */
    .viewpane.inset-l :is(.headerbox, .bodybox) { padding-left: 68px; }
    .viewpane.inset-r :is(.headerbox, .bodybox) { padding-right: 68px; }

    /* Wraps the pane and the floating sidebar; takes the pane's old place in .pagecontentbox */
    .viewlayout {
        position: relative;
        display: flex;
        flex-direction: column;
        flex: 1 0 0;
        align-self: stretch;
        /* Don't let wide content (e.g. the section tabs on narrow phones) widen the layout past the screen */
        min-width: 0;
    }
    .viewlayout > .viewpane {
        align-self: stretch;
        flex: 1 0 auto;
    }
    /* Sticks to the bottom of the window over the pane; at the end of the page it rests below it.
       The -5px margins cancel .pagecontentbox's side padding so the bar spans the full width, as in the design. */
    .actionbarbox {
        position: sticky;
        z-index: 3;
        bottom: 0;
        display: flex;
        margin: 0 -5px;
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

    /* .page-viewframe {
        display: flex;
        box-sizing: border-box;
        flex-direction: column;
        align-items: center;
        flex: 1 0 0;
        align-self: stretch;
        border-radius: 20px;
        overflow: hidden;
    } */
    /* .content-canvas {
        display: flex;
        flex-direction: column;
        align-items: center;
        flex: 1 0 0;
        align-self: stretch;
        backdrop-filter: blur(32.5px);
        overflow: auto;
        scrollbar-width: none;
        scrollbar-gutter: stable;
        scrollbar-color: rgba(0, 0, 0, 0.05) transparent;
    } */


    /* Experimenting (webkit-scrollbars) */
    /*
        .content-canvas::-webkit-scrollbar {
            width: 10px;  ~ sets thickness of the whole vertical scrollbar
            background-color: rgba(0, 0, 0, 0.0);  ~ sets background of the whole scrollbar area
        }
        .content-canvas::-webkit-scrollbar-track {
            background-color: rgba(0, 0, 0, 0.0);  ~ color of the track
            border-radius: 5px;
        }
        .content-canvas::-webkit-scrollbar-thumb {
            background-color: rgba(0, 0, 0, 0.05);  ~ color of the draggable handle
            border-radius: 5px;  ~ rounds the corners of the handle
        }
        .content-canvas::-webkit-scrollbar-thumb:hover {
            background-color: rgba(0, 0, 0, 0.1);
        }
    */
</style>
