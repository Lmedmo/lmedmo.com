<script lang="ts">
    import type { Snippet } from "svelte";
    import { AppState } from "#lib/config";

    let {
        iconnavbuttons,
        accentcolor = "#808080",
    }: {
        iconnavbuttons: Snippet,
        accentcolor?: string, // tints the glass; neutral grey when not given
    } = $props();

    let dark: boolean = $derived(AppState.theme === "dark");
</script>


<div class="canvasnavblock">
    <div class="navpane" class:dark style="--tint: {accentcolor};">
        <div class="buttonbox">
            {@render iconnavbuttons()}
        </div>
    </div>
</div>


<style>
    .canvasnavblock {
        display: flex;
        flex-direction: column;
        align-items: center;
        align-self: stretch;
        padding-top: 30px;
    }

    /* Glossy tinted glass: a soft top-down sheen over a light wash of the accent color,
       a thin bright rim, a crisp top highlight, and gentle (not deep) inner shading. */
    .navpane {
        display: flex;
        box-sizing: border-box;
        padding: 28px 12px 18px 12px;
        justify-content: center;
        align-items: center;
        border-radius: 40px;
        border: 1px solid rgba(255, 255, 255, 0.65);
        background:
            linear-gradient(180deg,
                rgba(255, 255, 255, 0.55) 0%,
                rgba(255, 255, 255, 0.20) 45%,
                rgba(255, 255, 255, 0.10) 70%,
                rgba(255, 255, 255, 0.25) 100%),
            linear-gradient(140deg,
                color-mix(in srgb, var(--tint) 16%, transparent) 10%,
                color-mix(in srgb, var(--tint) 7%, transparent) 55%,
                color-mix(in srgb, var(--tint) 13%, transparent) 95%);
        box-shadow:
            inset 0 1px 1px 0 rgba(255, 255, 255, 0.85),
            inset 0 -1px 3px 0 rgba(0, 0, 0, 0.04),
            inset 1px 1px 6px 0 rgba(255, 255, 255, 0.35),
            0 2px 6px 0 rgba(0, 0, 0, 0.04),
            6px 8px 20px 0 rgba(0, 0, 0, 0.07);
        backdrop-filter: blur(8px) saturate(160%);
    }
    /* Dark: smoked glass with the same tint, a faint rim and a soft top highlight */
    .navpane.dark {
        border-color: rgba(255, 255, 255, 0.14);
        background:
            linear-gradient(180deg,
                rgba(255, 255, 255, 0.15) 0%,
                rgba(255, 255, 255, 0.05) 45%,
                rgba(255, 255, 255, 0.00) 70%,
                rgba(255, 255, 255, 0.05) 100%),
            linear-gradient(140deg,
                color-mix(in srgb, var(--tint) 11%, rgba(28, 28, 28, 0.55)) 10%,
                color-mix(in srgb, var(--tint) 4%, rgba(28, 28, 28, 0.55)) 55%,
                color-mix(in srgb, var(--tint) 8%, rgba(28, 28, 28, 0.55)) 95%);
        box-shadow:
            inset 0 1px 1px 0 rgba(255, 255, 255, 0.22),
            inset 0 -1px 3px 0 rgba(0, 0, 0, 0.20),
            0 2px 6px 0 rgba(0, 0, 0, 0.20),
            6px 8px 22px 0 rgba(0, 0, 0, 0.35);
    }
    .buttonbox {
        display: flex;
        justify-content: center;
        align-items: flex-start;
        align-content: flex-start;
        gap: 20px 0;
        flex: 1 0 0;
        flex-wrap: wrap;
    }
</style>
