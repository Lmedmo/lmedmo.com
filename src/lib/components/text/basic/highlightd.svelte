<!-- Highlights whatever is inside it -->
<script lang="ts">
    import type { Snippet } from "svelte";
    import type { CvHighlight } from "#lib/data/cv/types.ts";
    import { AppState } from "#lib/config";

    let { color = "yellow", children }: { color?: CvHighlight, children: Snippet } = $props();

    const COLORS: Record<CvHighlight, string> = {
        red: "#FF4D4D",
        orange: "#FF9A3D",
        yellow: "#FFD60A",
        green: "#3DD65C",
        blue: "#4DA3FF",
        purple: "#B36BFF"
    };

    // Translucent, so the text keeps its own color and stays readable in both themes
    let strength = $derived(AppState.theme === "dark" ? 40 : 45);
    let background = $derived(`color-mix(in srgb, ${COLORS[color]} ${strength}%, transparent)`);
</script>


<mark style:background>{@render children()}</mark>


<style>
    mark {
        padding: 1px 3px;
        border-radius: 4px;
        color: inherit;
        box-decoration-break: clone;
        -webkit-box-decoration-break: clone;
    }
</style>
