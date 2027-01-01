<!-- Blurs the page content behind the open sidebar on mobile. Strongest at the sidebar's middle, and weaker and weaker
     toward the top, the bottom and the other side of the screen. No fill: the blur alone sets the sidebar apart. -->
<script lang="ts">
    import { prefersReducedMotion } from "svelte/motion";

    let { onclose }: { onclose: () => void } = $props();

    // A mask can only fade a blur out, which shows the sharp page through it; it can't make the blur itself smaller.
    // So several blurs lie on top of each other, each about twice as strong as the one before and ending sooner:
    // the blur grows slowly at first, then faster and faster toward the sidebar. In % of the way out
    // from the sidebar's middle, where 100% is the ellipse in the mask below.
    const LAYERS = [
        { blur: 0.75, solid: 50, end: 100 },
        { blur: 1.5, solid: 32, end: 74 },
        { blur: 3, solid: 20, end: 53 },
        { blur: 7, solid: 8, end: 38 },
    ];

    // On each layer, not on a box around them: a half-transparent box would switch off the blurs inside it.
    // Same times as the sidebar's own animation.
    function fadelayer(_node: Element) {
        return (options?: { direction: string }) => ({
            duration: prefersReducedMotion.current ? 0 : options?.direction === "in" ? 240 : 180,
            css: (t: number) => `opacity: ${t};`,
        });
    }
</script>

<svelte:window onkeydown={(e) => { if (e.key === "Escape") onclose(); }} />


<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
<div class="shade" onclick={onclose}>
  <!-- |global: without it, a transition inside an each block only plays when the list itself changes -->
  {#each LAYERS as { blur, solid, end } (blur)}
    {@const mask = `radial-gradient(100% 65% at 0% 50%, #000 ${solid}%, transparent ${end}%)`}
    <div class="layer" transition:fadelayer|global
        style="-webkit-backdrop-filter: blur({blur}px); backdrop-filter: blur({blur}px); -webkit-mask-image: {mask}; mask-image: {mask};"
    ></div>
  {/each}
</div>


<style>
    /* Fills the screen, above the page content and below the sidebar (3) of +layout.svelte */
    .shade {
        position: fixed;
        z-index: 2;
        inset: 0;
    }
    .layer {
        position: absolute;
        inset: 0;
    }
</style>
