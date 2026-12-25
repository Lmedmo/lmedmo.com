<script lang="ts">
    import type { Snippet } from "svelte";
    import { AppConfig, AppState } from "#lib/config";

    let {
        htxtbox,
        blocks,
        accentcolor,
    }: {
        htxtbox?: Snippet,
        blocks: Snippet,
        accentcolor: string,
    } = $props();

    let maxW = `max-width: ${AppConfig.contentmaxwidth}px;`;
</script>


<!-- infocard (Figma 2383:38273): optional heading over a glass pane. Light = frosted white, dark = smoked black. -->
<div class="infocard" style={maxW}>
  {#if htxtbox}
    <div class="headingbox">
        {@render htxtbox()}
    </div>
  {/if}

    <div class="blockpane" class:dark={AppState.theme === "dark"} style={maxW}>
        {@render blocks()}
    </div>
</div>


<style>
    .infocard {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 8px;
        align-self: stretch;
    }
    .headingbox {
        display: flex;
        align-items: center;
        align-self: stretch;
    }
    .blockpane {
        display: flex;
        box-sizing: border-box;
        padding: 20px;
        flex-direction: column;
        align-items: flex-start;
        align-self: stretch;
        border-radius: 22px;
        background: linear-gradient(95.44deg, rgba(250, 250, 250, 0.60) 0%, rgba(250, 250, 250, 0.50) 100%);
        box-shadow:
            4px 4px 10px 0 rgba(64, 64, 64, 0.10),
            2px 2px 5px 0 rgba(255, 255, 255, 0.35) inset,
            -2px -2px 5px 0 rgba(255, 255, 255, 0.35) inset;
        backdrop-filter: blur(2.5px);
    }
    .blockpane.dark {
        background: linear-gradient(95.44deg, rgba(0, 0, 0, 0.40) 0%, rgba(0, 0, 0, 0.25) 100%);
        box-shadow:
            4px 4px 10px 0 rgba(85, 85, 85, 0.10),
            2px 2px 3px 0 rgba(255, 255, 255, 0.08) inset,
            -2px -2px 3px 0 rgba(255, 255, 255, 0.05) inset;
    }
</style>
