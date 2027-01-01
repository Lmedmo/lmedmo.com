<!-- Arrow button in its own pane, beside the docked section tabs: to the previous or next section or page, or back to the top.
     The same round pane and button as the mobile action bar's. -->
<script lang="ts">
    import { cubicOut } from 'svelte/easing';
    import { prefersReducedMotion } from 'svelte/motion';
    import {
        AppState,
        ARROWLEFT_D_NOFILL_ICON, ARROWLEFT_L_NOFILL_ICON, ARROWLEFT_DOL_ICON, ARROWLEFT_LOD_ICON,
        ARROWRIGHT_D_NOFILL_ICON, ARROWRIGHT_L_NOFILL_ICON, ARROWRIGHT_DOL_ICON, ARROWRIGHT_LOD_ICON,
        ARROWCAPUP_D_NOFILL_ICON, ARROWCAPUP_L_NOFILL_ICON, ARROWCAPUP_DOL_ICON, ARROWCAPUP_LOD_ICON
    } from '#lib/config';
    import ActionbarButton from '../mobileui/actionbarbutton.svelte';

    let {
        direction,
        label,
        href = undefined,
        onclick
    }: {
        direction: "prev" | "next" | "top",
        label: string,
        href?: string, // makes it a link
        onclick: (e: MouseEvent) => void
    } = $props();

    // The arrow, and while pressed a round 3D icon: black on the light theme and white on the dark one
    const ICONS = {
        prev: { light: [ARROWLEFT_D_NOFILL_ICON, ARROWLEFT_LOD_ICON], dark: [ARROWLEFT_L_NOFILL_ICON, ARROWLEFT_DOL_ICON] },
        next: { light: [ARROWRIGHT_D_NOFILL_ICON, ARROWRIGHT_LOD_ICON], dark: [ARROWRIGHT_L_NOFILL_ICON, ARROWRIGHT_DOL_ICON] },
        top: { light: [ARROWCAPUP_D_NOFILL_ICON, ARROWCAPUP_LOD_ICON], dark: [ARROWCAPUP_L_NOFILL_ICON, ARROWCAPUP_DOL_ICON] },
    };
    let [iconA, iconB] = $derived(ICONS[direction][AppState.theme === "dark" ? "dark" : "light"]);

    // Slides outward into its place at the edge of the page: the curve of --spring in +layout.svelte. The glass and the icon fade each by
    // themselves (--fade): a half-transparent pane would switch off its blur. "top" moves along with the tabs instead.
    const springout = (t: number) => 1 + 1.6 * (t - 1) ** 3 + 0.6 * (t - 1) ** 2;
    function emerge(_node: Element) {
        return (options?: { direction: string }) => {
            if (direction === "top") return { duration: 0 };
            const opening = options?.direction === "in";
            const still = prefersReducedMotion.current;
            const from = direction === "prev" ? 46 : -46; // px, from the middle of the page
            return {
                duration: opening ? 280 : 180,
                easing: opening ? springout : cubicOut,
                css: (t: number, u: number) => `
                    --fade: ${Math.min(t, 1)};
                    ${still ? "" : `transform: translateX(${u * from}px) scale(${0.7 + 0.3 * t});`}
                `,
            };
        };
    }
</script>


<div class="navpane glasspane rim" transition:emerge>
    <ActionbarButton {iconA} {iconB} iconstyle="tbar" {label} {href} {onclick} momentary />
</div>


<style>
    /* The action bar's .pane.circle (mobileactionbar.svelte), as high as the tabs next to it: 50px */
    .navpane {
        flex-shrink: 0;
        padding: 5px;
        border-radius: 30px;
        pointer-events: auto;
    }
    .navpane > :global(.btn) { opacity: var(--fade, 1); }
</style>
