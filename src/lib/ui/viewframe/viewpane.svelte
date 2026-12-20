<script lang="ts">
    import type { Snippet } from "svelte";
    import type { AppPageSidebarCfgTemp, AppPageCfgTemp, SidebarDisplayOpt } from "#lib/config";
    import { innerWidth } from 'svelte/reactivity/window';
    import { AppConfig, AppState } from "#lib/config";
    import { SidebarMenu, MobileActionBar } from "#lib/ui";

    let {
        contents,
        pagecfg,
        tileimgpath,
        sidebarcfg,
    }: {
        contents: Snippet,
        pagecfg: AppPageCfgTemp,
        tileimgpath?: string,
        sidebarcfg: AppPageSidebarCfgTemp
    } = $props();


    let pgcfg: AppPageCfgTemp = $derived(pagecfg);
    let theme = $derived(AppState.theme);

    // Pane layers from the v4 viewpane design: page gradient (base) -> tile pattern (screen blend) -> vertical fade (light: near-white, dark: near-black)
    let panestyle = $derived.by(() => {
        const common = `
            --vf-tile: url(${tileimgpath});
            --vf-light: ${fgradL};
            --vf-dark: ${fgradD};
        `;
        if (theme === "dark") {
            return common + `
                --vf-angle: 97.03deg;
                --vf-canvas-bg: rgba(0, 0, 0, 0.05);
                --vf-canvas-blur: 3px;
                --vf-grad: linear-gradient(180deg,
                    rgba(48, 48, 48, 0.10) 0%,
                    rgba(32, 32, 32, 0.98) 20%,
                    rgba(16, 16, 16, 0.90) 60%,
                    rgba(16, 16, 16, 0.98) 95%,
                    #000 100%
                );
            `;
        } else {
            return common + `
                --vf-angle: 97.17deg;
                --vf-canvas-bg: rgba(255, 255, 255, 0.05);
                --vf-canvas-blur: 2.5px;
                --vf-grad: linear-gradient(180deg,
                    rgba(255, 255, 255, 0.10) 0%,
                    rgba(252, 252, 252, 0.98) 20%,
                    rgba(252, 252, 252, 0.90) 60%,
                    rgba(252, 252, 252, 0.98) 95%,
                    #fff 100%
                );
            `;
        }
    });

    let fgradL = $derived(pgcfg.colors.frameGradL);
    let fgradD = $derived(pgcfg.colors.frameGradD);

    let deskminwidth = AppConfig.desktopminwidth;
    let vfwidth: number = $derived(innerWidth.current ? innerWidth.current : deskminwidth);

    let sbtoggle: boolean = $state(false);
    let sbdisplay: SidebarDisplayOpt = $derived(sidebarcfg.display);
    let sbpages: AppPageCfgTemp[] = $derived(sidebarcfg.options);

    let mobileUIshown: boolean = $derived(vfwidth < deskminwidth);
    let desktopUIshown: boolean = $derived(!mobileUIshown);
    let sidebarShown: boolean = $derived(sbtoggle || desktopUIshown);
</script>


<div class="viewpane" style={panestyle}>
    {#if sidebarcfg.display === "left" && sidebarShown}
      <div class="sidebarBox-L">
          <SidebarMenu pages={sbpages} currentpage={pgcfg} normalposition={desktopUIshown}/>
      </div>
    {/if}

    <div class="contentcanvas">
    	{@render contents()}

      {#if mobileUIshown}
        <MobileActionBar bind:sidebartoggle={sbtoggle} sidebardisplay={sbdisplay} currentpage={pgcfg} />
      {/if}
    </div>

    {#if sidebarcfg.display === "right" && sidebarShown}
      <div class="sidebarBox-R">
          <SidebarMenu pages={sbpages} currentpage={pgcfg} normalposition={desktopUIshown}/>
      </div>
    {/if}
</div>


<style>
    .viewpane {
        position: relative;
        isolation: isolate;
        display: flex;
        box-sizing: border-box;
        align-items: flex-start;
        flex: 1 0 0;
        border-radius: 28px;
        overflow: clip;
        background: linear-gradient(var(--vf-angle), var(--vf-light) 2.36%, var(--vf-dark) 84.47%);
        box-shadow: 1px 2px 8px 2px rgba(112, 112, 112, 0.30);
    }
    /* Layer 1: page tile pattern, blended softly into the base gradient */
    .viewpane::before {
        content: "";
        position: absolute;
        inset: 0;
        z-index: -2;
        border-radius: inherit;
        pointer-events: none;
        background: var(--vf-tile) 0 0 / 143.36px 143.36px repeat;
        mix-blend-mode: screen;
    }
    /* Layer 2: dark vertical overlay (fades the gradient/tile to near-black toward the bottom) */
    .viewpane::after {
        content: "";
        position: absolute;
        inset: 0;
        z-index: -1;
        border-radius: inherit;
        pointer-events: none;
        background: var(--vf-grad);
    }
    .contentcanvas {
        display: flex;
        flex-direction: column;
        align-items: center;
        flex: 1 0 0;
        align-self: stretch;
        border-radius: 28px;
        background: var(--vf-canvas-bg);
        backdrop-filter: blur(var(--vf-canvas-blur));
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
    }
    .sidebarBox-L, .sidebarBox-R {
        /* Stick below the titlebar so the menu stays centered while the page scrolls.
           66px is the titlebar height. */
        position: sticky;
        /* Above .contentcanvas: its backdrop-filter makes it a stacking context that, being later in the DOM,
           would otherwise paint over the (mobile, fixed-position) menu */
        z-index: 2;
        top: 66px;
        height: calc(100dvh - 66px);
        display: flex;
        box-sizing: border-box;
        flex-direction: column;
        justify-content: center;
        align-items: flex-start;
        align-self: flex-start;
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
