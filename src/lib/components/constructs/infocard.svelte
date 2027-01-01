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
        /* Edges like the glass panes' (--glass-edges and --glass-shadow in +layout.svelte), and a thin shaded line down the sides */
        box-shadow:
            var(--glass-shadow),
            var(--glass-edges),
            inset 4px 0 5px -4px rgba(48, 48, 48, 0.16),
            inset -4px 0 5px -4px rgba(48, 48, 48, 0.16);
        backdrop-filter: blur(2.5px);
    }
    .blockpane.dark {
        background: linear-gradient(95.44deg, rgba(0, 0, 0, 0.40) 0%, rgba(0, 0, 0, 0.25) 100%);
        box-shadow:
            var(--glass-shadow),
            var(--glass-edges),
            inset 8px 0 10px -7px rgba(0, 0, 0, 0.55),
            inset -8px 0 10px -7px rgba(0, 0, 0, 0.55);
    }

    /* Figma's corner smoothing at 60%: 1.6x the radius above, see "Smooth corners" in sectiontabs.svelte */
    @supports (corner-shape: superellipse(1.78)) {
        .blockpane { border-radius: 35.2px; corner-shape: superellipse(1.78); }
    }
</style>
