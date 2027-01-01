<script lang="ts">
    import { cubicOut } from "svelte/easing";
    import { prefersReducedMotion } from "svelte/motion";
    import type { AppPageCfgTemp } from "#lib/config";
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
                padding-left: 17px; /* 10px inside the page pane (+layout.svelte) */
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

    // Slides in from the left edge while it grows and fades in, goes just past its place and settles:
    // the same curve as --spring in +layout.svelte. It slides out without the spring, and a bit faster.
    // Closing it halfway turns it around from where it is.
    const springout = (t: number) => 1 + 1.6 * (t - 1) ** 3 + 0.6 * (t - 1) ** 2;

    function slidein(_node: Element) {
        return (options?: { direction: string }) => {
            const opening = options?.direction === "in";
            return {
                duration: prefersReducedMotion.current ? 0 : opening ? 240 : 180,
                easing: opening ? springout : cubicOut,
                // 16px: the gap between the sidebar and the edge of the screen
                css: (t: number, u: number) => `
                    transform: translateX(calc(${-u} * (100% + 16px))) scale(${0.9 + 0.1 * t});
                    --fade: ${Math.min(t, 1)};
                `,
            };
        };
    }
</script>


<div class="sidebarnav" class:desktop={normalposition} {style}>
    <!-- Its glass and its buttons fade each by themselves (--fade): a half-transparent pane would switch off its blur -->
    <div class="buttonbar glasspane" transition:slidein>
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
    /* Its glass is .glasspane in +layout.svelte */
    .buttonbar {
        --glass-blur: 8px;
        display: flex;
        box-sizing: border-box;
        flex-direction: column;
        justify-content: center;
        padding: 18px 5px;
        align-items: flex-start;
        gap: 20px;
        border-radius: 28px;
        transform-origin: left center; /* for slidein */
    }
    .buttonbar > :global(*) { opacity: var(--fade, 1); }
    /* Desktop: a bit wider, with more room around the icons for the hover glass and the indicator of the open page */
    .desktop .buttonbar { padding: 20px 6px; border-radius: 32px; } /* half its width: round ends */
    .desktop .buttonbar > :global(.menubutton) { padding: 6px; border-radius: 16px; }
    .desktop .buttonbar > :global(.menubutton.selected) { padding-right: 0; }
    .desktop .buttonbar > :global(.menubutton > .indicatorbox) { margin-left: auto; }
</style>
