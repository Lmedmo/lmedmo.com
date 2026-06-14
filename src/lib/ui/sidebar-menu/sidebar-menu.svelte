<script lang="ts">
    import { blur, fly } from "svelte/transition";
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


<div class="sidebarnav" {style} transition:fly={{ x: -100, duration: 100 }} >
    <div class="buttonbar" transition:blur={{ duration: 50 }}>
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
        padding: 10px 5px;
        align-items: flex-start;
        gap: 25px;
        border-radius: 18px;
        background: rgba(208, 208, 208, 0.60);
        box-shadow:
            -3px -3px 4px 0 rgba(255, 255, 255, 0.40) inset,
            3px 2px 4px 0 rgba(255, 255, 255, 0.55) inset,
            5px 6px 15px 0 rgba(0, 0, 0, 0.25);
        backdrop-filter: blur(10px);
    }
</style>
