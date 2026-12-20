<script lang="ts">
    import type { AppIconTemp, AppPageCfgTemp } from "#lib/config";
    import { AppState } from "#lib/config";
    import { Iconblock } from "#lib/components";

    let { 
        linkpagecfg,
        activepagecfg
    }: { 
        linkpagecfg: AppPageCfgTemp;
        activepagecfg: AppPageCfgTemp;
    } = $props();

    let txt = $derived(linkpagecfg.name);
    let link = $derived(linkpagecfg.url);
    let icon: AppIconTemp = $derived(linkpagecfg.iconset.std);
    let color = $derived(linkpagecfg.colors.main);

    let darkmode = $derived(AppState.theme === "dark");

    let isActive = $derived(linkpagecfg.id === activepagecfg.id);
    let indicatorcolor = $derived(isActive ? `background: ${color}` : "background: transparent");

    // let style = $derived(`
    //     background: ${color};
    //     border: none;
    //     box-shadow: 0.5px 0.5px 5px 0 #ffffff59 inset, -0.6px -0.6px 1.5px 0 #00000059 inset, -1px 0 4px 0 ${color}a6, 1px 0 4px 0 ${color}a6;
    // `);
</script>



{#if isActive}
    <a class="menubutton" class:dark={darkmode} href={link}>
        <div class="iconbox">
            <Iconblock icon={icon} style={"side"} />
        </div>

        <div class="indicatorbox">
            <div class="indicator" style={indicatorcolor}></div>
        </div>
    </a>
{:else}
    <a class="menubutton" class:dark={darkmode} href={link}>
        <div class="iconbox" id="normal">
            <Iconblock icon={icon} style={"side"} />
        </div>
    </a>
{/if}


<style>
    .menubutton {
        display: flex;
        box-sizing: border-box;
        padding: 4px;
        align-items: center;
        gap: 2px;
        align-self: stretch;
        border-radius: 11px;
    }
    /* Hover pill: frosted light grey on light, smoked grey on dark (slightly rounder than resting state) */
    /* Active button: no right padding, the indicator sits flush on the pane edge */
    .menubutton:has(.indicatorbox) { padding-right: 0; }
    .menubutton:hover {
        border-radius: 14px;
        background: rgba(250, 250, 250, 0.50);
        box-shadow: 3px 1.5px 5px 0 rgba(77, 77, 77, 0.11);
    }
    .iconbox {
        display: flex;
        box-sizing: border-box;
        justify-content: center;
        align-items: center;
    }
    .indicatorbox {
        display: flex;
        width: 2px;
        padding: 8px 0;
        align-items: center;
        align-self: stretch;
    }
    .indicator {
        display: flex;
        width: 2px;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        flex-shrink: 0;
        align-self: stretch;
        border-radius: 1px;
        background: #0080FF;
        box-shadow:
            0 0 5px 1px rgba(48, 48, 48, 0.35),
            0.5px 0.5px 2px 0 rgba(240, 240, 240, 0.35) inset,
            -0.5px -0.5px 2px 0 rgba(17, 17, 17, 0.35) inset;
        /* box-shadow: 
            0.5px 0.5px 2px 0 rgba(240, 240, 240, 0.35) inset,
            -0.5px -0.5px 2px 0 rgba(17, 17, 17, 0.35) inset,
            0 0 5px 1px rgba(48, 48, 48, 0.35); */
    }
</style>