<script lang="ts">
    import { blur, fly } from "svelte/transition";
    import type { AppPageCfgTemp } from "#lib/config";
    import { AppState } from "#lib/config";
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

    let darkmode = $derived(AppState.theme === "dark");

    let style: string = $derived.by(() => {
        let s = "";
        if (normalposition) {
            s = `
                position: relative;
                padding-left: 15px;
                padding-bottom: 15px;
            `;
        } else {
            s = `
                position: fixed;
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
    <div class="buttonbar" class:dark={darkmode} transition:blur={{ duration: 50 }}>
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
        padding: 18px 5px;
        align-items: flex-start;
        gap: 20px;
        border-radius: 28px;
        background: rgba(224, 224, 224, 0.45);
        box-shadow:
            10px 6px 35px 0 rgba(85, 85, 85, 0.20),
            2px 2px 5px 0 rgba(255, 255, 255, 0.60) inset,
            -2px -2px 5px 0 rgba(255, 255, 255, 0.60) inset;
        backdrop-filter: blur(11px);
    }
    .buttonbar.dark {
        background: rgba(85, 85, 85, 0.50);
        box-shadow:
            10px 6px 35px 0 rgba(85, 85, 85, 0.20),
            3px 2px 4px 0 rgba(255, 255, 255, 0.20) inset,
            -3px -2px 3px 0 rgba(255, 255, 255, 0.16) inset;
    }
</style>
