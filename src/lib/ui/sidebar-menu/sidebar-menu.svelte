<script lang="ts">
    import type { AppPageCfgTemp } from "$lib/config";
    import MenuButton from "./sidebar-button.svelte";

    let { 
        pages,
        currentpage,
        normalposition
    }: {
        pages: AppPageCfgTemp[];
        currentpage: AppPageCfgTemp;
        normalposition: boolean;
    } = $props();

    let activepagecfg: AppPageCfgTemp = $derived(currentpage);

    let style: string = $derived.by(() => {
        let s = "";
        if (normalposition) {
            s = `
                position: relative;
                left: 0px;
                top: 50%;
                transform: translateY(-50%);
                padding-left: 8px;
                padding-right: 10px;
            `;
        } else {
            s = `
                position: absolute;
                left: 0px;
                top: 50%;
                transform: translateY(-50%);
                padding-left: 16px;
                z-index: 1;
            `;
        }
        return s
    });
</script>


<div class="sidebarnav" {style}>
    <div class="buttonbar">
      {#each pages as pg}
        <MenuButton linkpagecfg={pg} {activepagecfg} />
      {/each}
    </div>
</div>


<style>
    .sidebarnav {
        display: flex;
        box-sizing: border-box;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        flex: 1 0 0;
    }
    .buttonbar {
        display: flex;
        box-sizing: border-box;
        flex-direction: column;
        justify-content: center;
        align-items: flex-start;
        padding: 10px 5px;
        gap: 30px;
        border-radius: 15px;
        background: rgba(80, 80, 80, 0.90);
        box-shadow: 
            -2px -2px 3px 0 rgba(0, 0, 0, 0.16) inset,
            2px 2px 3px 0 rgba(255, 255, 255, 0.30) inset,
            3px 4px 4px 0 rgba(0, 0, 0, 0.25);
        backdrop-filter: blur(2.5px);
    }
</style>