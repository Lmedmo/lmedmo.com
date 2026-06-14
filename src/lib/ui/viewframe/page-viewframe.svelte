<script lang="ts">
    import type { Snippet } from "svelte";
    import type { AppPageSidebarCfgTemp, AppPageCfgTemp, SidebarDisplayOpt } from "$lib/config";
    import { innerWidth } from 'svelte/reactivity/window';
    import { AppConfig } from "$lib/config";
    import { SidebarMenu, MobileActionBar } from "$lib/ui";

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

    let framecolor = $derived(pgcfg.colors.frameStroke);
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

    let framestyle = $derived.by(() => {
        let style = `
            border-radius: 20px;
            border: 3px solid ${framecolor};
            background:
                linear-gradient(180deg,
                    rgba(255, 255, 255, 0.00) 0%,
                    #FFF 10%,
                    rgba(255, 255, 255, 0.94) 50%,
                    rgba(255, 255, 255, 0.96) 95%,
                    #FFF 100%
                ),
                url(${tileimgpath}) 0px 0px / 4% auto repeat,
                linear-gradient(97deg, ${fgradD} 5%, ${fgradL} 85%);
            box-shadow: 6px 6px 20px 0 #4D4D4D33 inset, -6px -6px 20px 0 ${framecolor}59 inset;
        `;

        return style
    });
</script>


<div class="viewframe" style={framestyle}>
  {#if sidebarcfg.display === "left" && sidebarShown}
    <div class="sidebarBox-L">
        <SidebarMenu pages={sbpages} currentpage={pgcfg} normalposition={desktopUIshown}/>
    </div>
  {/if}

    <div class="contentbox">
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
    .viewframe {
        display: flex;
        box-sizing: border-box;
        align-items: flex-start;
        align-self: stretch;
        flex: 1 0 0;
        overflow: hidden;
    }
    .contentbox {
        display: flex;
        flex-direction: column;
        align-items: center;
        flex: 1 0 0;
        align-self: stretch;
        border-radius: 20px;
        overflow-x: clip;
        overflow-y: scroll;
        scrollbar-width: none;
        scrollbar-gutter: stable;
        scrollbar-color: rgba(0, 0, 0, 0.05) transparent;
    }
    .sidebarBox-L {
        display: flex;
        box-sizing: border-box;
        flex-direction: column;
        justify-content: center;
        align-items: flex-start;
        align-self: stretch;
    }
    /* .page-viewBox {
        display: flex;
        flex-direction: column;
        align-items: center;
        flex: 1 0 0;
        align-self: stretch;
    } */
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
