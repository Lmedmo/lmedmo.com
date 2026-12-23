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


<!-- nestedinfocard (Figma 2435:27731): a card that sits inside another pane.
     Light = brighter white pane with a white rim, dark = smoked black pane with an inner highlight. -->
<div class="nestedinfocard" style={maxW}>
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
    .nestedinfocard {
        display: flex;
        min-width: 302px;
        flex-direction: column;
        align-items: center;
        gap: 6px;
        flex: 1 0 0; /* shares a row with sibling cards */
        align-self: stretch; /* fills the width when stacked in a column */
    }
    .headingbox {
        display: flex;
        align-items: center;
        align-self: stretch;
    }
    .blockpane {
        display: flex;
        box-sizing: border-box;
        padding: 15px;
        flex-direction: column;
        align-items: flex-start;
        align-self: stretch;
        border: 2px solid #FFFFFF;
        border-radius: 20px;
        background: linear-gradient(107.05deg, rgba(255, 255, 255, 0.80) 0%, rgba(255, 255, 255, 0.60) 100%);
        box-shadow: 4px 4px 15px 0 rgba(77, 77, 77, 0.05);
        backdrop-filter: blur(3.5px);
    }
    /* The design's dark pane has no border; 17px padding keeps the content where the light pane's border + padding put it */
    .blockpane.dark {
        border: none;
        padding: 17px;
        background: linear-gradient(107.05deg, rgba(0, 0, 0, 0.55) 0%, rgba(0, 0, 0, 0.35) 100%);
        box-shadow:
            4px 4px 10px 0 rgba(64, 64, 64, 0.10),
            2px 2px 5px 0 rgba(255, 255, 255, 0.35) inset,
            -2px -2px 5px 0 rgba(255, 255, 255, 0.35) inset;
        backdrop-filter: blur(2.5px);
    }
</style>
