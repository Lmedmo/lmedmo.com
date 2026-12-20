<script lang="ts">
    import type { Snippet } from "svelte";
    import { AppState } from "#lib/config";

    let { 
        htxtbox,
        blocks,
        accentcolor,
    }: { 
        htxtbox?: Snippet,
        blocks: Snippet,
        accentcolor: string,
    } = $props();

    // Glass pane from the v4 layout: light = frosted white, dark = smoked black. Same inner-highlight rim on both.
    let panestyle = $derived(
        AppState.theme === "dark"
            ? "background: linear-gradient(99.29deg, rgba(0, 0, 0, 0.55) 0%, rgba(0, 0, 0, 0.35) 100%);"
            : "background: linear-gradient(99.29deg, rgba(250, 250, 250, 0.60) 0%, rgba(250, 250, 250, 0.50) 100%);"
    );
</script>


<div class="infoblock">
  {#if htxtbox}
    <div class="headingbox">
        {@render htxtbox()}
    </div>
  {/if}

    <div class="blockpane" style={panestyle}>
        {@render blocks()}
    </div>
</div>


<style>
    .infoblock {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 8px;
        align-self: stretch;
    }
    .headingbox {
        display: flex;
        align-items: flex-end;
        align-self: stretch;
    }
    .blockpane {
        display: flex;
        padding: 20px;
        flex-direction: column;
        align-items: flex-start;
        align-self: stretch;
        border-radius: 22px;
        box-shadow:
            4px 4px 10px 0 rgba(64, 64, 64, 0.10),
            2px 2px 5px 0 rgba(255, 255, 255, 0.35) inset,
            -2px -2px 5px 0 rgba(255, 255, 255, 0.35) inset;
        backdrop-filter: blur(2.5px);
    }
</style>