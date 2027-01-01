<script lang="ts">
    import type { AppIconTemp, AppPageCfgTemp } from "#lib/config";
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

    let isActive = $derived(linkpagecfg.id === activepagecfg.id);
    let indicatorcolor = $derived(isActive ? `background: ${color}` : "background: transparent");

    // let style = $derived(`
    //     background: ${color};
    //     border: none;
    //     box-shadow: 0.5px 0.5px 5px 0 #ffffff59 inset, -0.6px -0.6px 1.5px 0 #00000059 inset, -1px 0 4px 0 ${color}a6, 1px 0 4px 0 ${color}a6;
    // `);
</script>



<!-- One element for both states, so the animation carries on when a click makes this the active page.
     Hover, focus and press are .glassbtn in +layout.svelte; the indicator stays still, so it keeps to the edge. -->
<a class="menubutton glassbtn" class:selected={isActive} href={link} aria-label={txt} aria-current={isActive ? "page" : undefined}>
    <div class="iconbox btnface">
        <Iconblock icon={icon} style={"side"} />
    </div>

  {#if isActive}
    <div class="indicatorbox">
        <div class="indicator" style={indicatorcolor}></div>
    </div>
  {/if}
</a>


<style>
    .menubutton {
        display: flex;
        box-sizing: border-box;
        padding: 4px;
        align-items: center;
        gap: 2px;
        align-self: stretch;
        border-radius: 14px;
    }
    /* Active button: no right padding, the indicator sits flush on the pane edge */
    .menubutton:has(.indicatorbox) { padding-right: 0; }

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