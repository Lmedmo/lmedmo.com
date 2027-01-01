<!-- The bar's menu of all sections: three to a row, over the blurred page content. While it is open the bar moves into
     its layer, and stretches to the full width below the titlebar. -->
<script lang="ts">
    import { tick } from 'svelte';
    import { prefersReducedMotion } from 'svelte/motion';
    import { AppState, type AppIconTemp } from '#lib/config';
    import { barcutout } from '../cutout';
    import type { PageTabTemp } from './index';
    import { iconsrc, TITLEBAR } from './shared';
    import SectionTab from './sectiontab.svelte';

    let {
        tabs,
        selected,
        mobile,
        barel,
        barpane,
        gridbtn,
        open = $bindable(),
        barstyle = $bindable(),
        pick,
        onclosed
    }: {
        tabs: PageTabTemp[],
        selected: string,
        mobile: boolean,
        barel: HTMLElement | undefined,         // keeps the bar's place in the page
        barpane: HTMLElement | undefined,       // the bar itself
        gridbtn: HTMLButtonElement | undefined, // opens and closes the menu; it grows out of this
        open: boolean,                          // stays true until the menu is gone
        barstyle: string,                       // the bar's place in the layer
        pick: (label: string) => void,
        onclosed: () => void
    } = $props();

    let darkmode: boolean = $derived(AppState.theme === 'dark');
    let pageicon: AppIconTemp = $derived(AppState.page.iconset.std);

    let menubottom: number = $derived(mobile ? 84 : 24); // px at the bottom of the screen that the menu keeps clear of: the action bar
    const MENU_GAP = 8;     // px at least between bar and menu
    const GRIDBTN = 44;     // px; the grid button, 5px from the bar's right end
    const LABEL_H = 58;     // px; the label above the menu
    const LABEL_GAP = 30;   // px between label and menu, and at least 12 on a short screen
    const OPEN_MS = 280;
    const CLOSE_MS = 220;

    let layer: HTMLElement | undefined = $state();
    let shade: HTMLElement | undefined = $state();
    let menuel: HTMLElement | undefined = $state();
    let menugrid: HTMLElement | undefined = $state();   // the part of the menu that scrolls on a very low screen
    let labelel: HTMLElement | undefined = $state();
    let layershown: boolean = $state(false);
    let closing = false;
    let menutop: number = $state(0);        // px from the top of the screen where the menu's space starts
    let labelgap: number = $state(LABEL_GAP);
    let labelshown: boolean = $state(true);
    let shadecutout: string | undefined = $state();

    // Moves the menu's layer out of the page content to the layout's root, where it lies above the content but below
    // the titlebar and action bar (their z-index is higher). The section bar is part of the content and would be blurred
    // with it, so it moves into the layer while the menu is open (see openmenu).
    function toroot(node: HTMLElement) {
        node.closest(".f0")?.append(node);
        return () => node.remove();
    }

    // The bar when it sticks. Mobile: at the titlebar's width, 4px from the page's edges. Desktop: it keeps its width.
    function fullbar(): { left: number, width: number } {
        if (!mobile && barel) return barel.getBoundingClientRect();
        const page = barel?.parentElement?.getBoundingClientRect();
        return page ? { left: page.left + 4, width: page.width - 8 } : { left: 0, width: 0 };
    }

    // Puts the bar, at full width, right below the titlebar, where it also sticks, and the menu in the space between it and the action bar
    function placemenu() {
        if (!barel || !menugrid) return;
        const full = fullbar();
        barstyle = `left: ${full.left}px; top: ${TITLEBAR}px; width: ${full.width}px;`;
        menutop = TITLEBAR + barel.offsetHeight + MENU_GAP;
        // Too little room on a short screen: first the gap gets smaller, then the label is left out
        const height = window.innerHeight - menubottom - menutop;
        const gap = Math.min(height - LABEL_H - menugrid.scrollHeight, LABEL_GAP);
        labelshown = gap >= 12;
        labelgap = labelshown ? gap : 0;
        // Only the page content is blurred: the desktop sidebar gets an opening, where it can also be clicked
        const sidebar = mobile ? undefined : document.querySelector(".sidebarBox .buttonbar")?.getBoundingClientRect();
        shadecutout = sidebar && barcutout(sidebar, window.innerWidth, window.innerHeight, 32); // 32: its radius (sidebar-menu.svelte)
    }

    // Grows the menu and its label out of the grid button, or shrinks them back into it, while the blur behind it fades in or out.
    // The bar moves along: up from its place in the page to below the titlebar, stretching to full width, and back.
    function animatemenu(direction: "normal" | "reverse"): Animation | undefined {
        if (!shade || !menuel || !barel || !barpane) return;
        const bar = barel.getBoundingClientRect(); // its place in the page
        const btn = { width: GRIDBTN, x: bar.right - 5 - GRIDBTN / 2, y: bar.top + bar.height / 2 };
        const opening = direction === "normal";
        const options: KeyframeAnimationOptions = {
            duration: prefersReducedMotion.current ? 0 : (opening ? OPEN_MS : CLOSE_MS),
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            direction,
            fill: opening ? "none" : "forwards", // stays shrunk until the layer is hidden
        };
        // Played in reverse, the easing is too: it closes slowly at first, then snaps into the button
        shade.animate({ opacity: [0, 1] }, options);
        const fromgridbtn = (el: HTMLElement) => {
            const r = el.getBoundingClientRect();
            const dx = btn.x - (r.left + r.width / 2);
            const dy = btn.y - (r.top + r.height / 2);
            // Fades the two glass layers and the content each by themselves: fading the pane itself would switch off its blur
            const fade = { opacity: [0, 1, 1], offset: [0, 0.35, 1] };
            for (const pseudoElement of ["::before", "::after"]) el.animate(fade, { ...options, pseudoElement });
            for (const child of el.children) child.animate(fade, options);
            return el.animate({
                transform: [`translate(${dx}px, ${dy}px) scale(${btn.width / r.width})`, "none"],
            }, options);
        };
        const full = fullbar();
        barpane.animate({
            transform: [`translateY(${bar.top - TITLEBAR}px)`, "none"],
            left: [`${bar.left}px`, `${full.left}px`],
            width: [`${bar.width}px`, `${full.width}px`],
        }, options);
        if (labelel && labelshown) fromgridbtn(labelel);
        return fromgridbtn(menuel);
    }

    // Moves the bar into the menu's layer or back into the page
    function movebar(to: HTMLElement | undefined) {
        if (!to || !barpane) return;
        to.append(barpane);
        barpane.querySelectorAll(".gridbtn > *").forEach((el) => getComputedStyle(el).opacity); // or its icon won't cross-fade
    }

    async function openmenu() {
        if (layershown) return;
        layershown = true;
        await tick(); // the layer must be shown before it can be measured
        placemenu();
        movebar(layer);
        open = true;
        await tick();
        menuel?.querySelector<HTMLElement>(".active")?.focus({ preventScroll: true });
        animatemenu("normal");
    }

    function closemenu() {
        if (!open || closing) return;
        closing = true;
        const animation = animatemenu("reverse");
        if (animation) animation.onfinish = onmenuclosed;
        else onmenuclosed();
    }

    // The menu is gone: only now does the button go back to its unselected state
    async function onmenuclosed() {
        // Focus returns to the button, unless the click that closed the menu was on another control
        const refocus = layer?.contains(document.activeElement) || document.activeElement === document.body;
        for (const a of barpane?.getAnimations() ?? []) a.cancel();
        movebar(barel);
        barstyle = ""; // in the page it sizes itself; the page is narrower again once its scrollbar is back
        open = layershown = closing = false;
        await tick();
        onclosed();
        for (const a of layer?.getAnimations({ subtree: true }) ?? []) a.cancel();
        if (refocus) gridbtn?.focus({ preventScroll: true });
    }

    // A click anywhere but on the menu closes it; the bars around it still work. The grid button has its own handler.
    function onwindowclick(e: MouseEvent) {
        const target = e.target as Node;
        if (open && !menuel?.contains(target) && !gridbtn?.contains(target)) closemenu();
    }
    function onkeydown(e: KeyboardEvent) {
        if (e.key === "Escape") closemenu();
    }


    export function toggle() {
        if (layershown) closemenu();
        else openmenu();
    }

    // Shows the section behind the closing menu
    function picksection(label: string) {
        if (closing) return;
        closemenu();
        if (label !== selected) pick(label);
    }
</script>

<svelte:window onclick={onwindowclick} {onkeydown} onresize={() => { if (layershown) placemenu(); }} />


<!-- Moved to the layout's root by toroot -->
<div class="menulayer" class:dark={darkmode} class:open={layershown} style:padding={mobile ? `${menutop}px 0 ${menubottom}px 0` : `${menutop}px 25px ${menubottom}px 85px`} style:gap="{labelgap}px"
    bind:this={layer} {@attach toroot}
>
<div class="shade" style:clip-path={shadecutout} bind:this={shade}></div>
<div class="menulabelpane glasspane" class:hidden={!labelshown} id="menulabel" style:height="{LABEL_H}px" bind:this={labelel}>
    <img class="pageicon" src={iconsrc(pageicon)} alt="" />
    <span>All Sections</span>
</div>
<div class="menu glasspane" class:textonly={!tabs.some((t) => t.icon)} role="dialog" aria-labelledby="menulabel" bind:this={menuel}>
<div class="menugrid" bind:this={menugrid}>
  {#each tabs as tab (tab.label)}
    <SectionTab {tab} place="menu" active={tab.label === selected} onclick={() => picksection(tab.label)} />
  {/each}
</div>
</div>
</div>


<style>
    /* Fills the screen, above the page content and the titlebar's fill (9), and below the action bar and titlebar (10) of +layout.svelte.
       Its padding, set in the markup, keeps the menu between the section bar and the action bar. */
    .menulayer {
        position: fixed;
        inset: 0;
        z-index: 9;
        display: none;
        box-sizing: border-box;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        pointer-events: none; /* the shade below takes the clicks, except in its opening */
    }
    .menulayer > :global(*) { pointer-events: auto; }
    .menulayer.open { display: flex; }
    .menulayer > :global(.barpane) { position: absolute; }
    /* Blurs the page content like the image preview's backdrop (imagecard.svelte), but darkens it less, so the panes'
       edges stand out. When changing it, check --glass-light below too. */
    .shade {
        position: absolute;
        inset: 0;
        background: rgba(32, 32, 32, 0.11);
        -webkit-backdrop-filter: blur(6px);
        backdrop-filter: blur(6px);
    }
    .dark .shade { background: rgba(0, 0, 0, 0.30); }
    /* The menu and its label are a bit more see-through than the other panes (.glasspane in +layout.svelte).
       Little blur and fill, and what's behind is brightened to make up for the shade around the menu: otherwise the glass
       looks matte. Dark needs more brightening, as its shade is darker. */
    .menu, .menulabelpane {
        --glass-blur: 6px;
        --glass-light: 1.04;
        --glass-fill: rgba(255, 255, 255, 0.12);
    }
    .dark .menu, .dark .menulabelpane {
        --glass-light: 1.35;
        --glass-fill: rgba(16, 16, 16, 0.12);
    }
    /* The menu itself floats higher, so it has a larger shadow */
    .menu { --glass-shadow: 2px 4px 8px 0 rgba(32, 32, 32, 0.12), 3px 12px 34px 2px rgba(32, 32, 32, 0.30); }
    .dark .menu { --glass-shadow: 2px 4px 8px 0 rgba(0, 0, 0, 0.40), 3px 12px 36px 4px rgba(0, 0, 0, 0.75); }
    /* Its sides: the same dark tint, and beneath it a slightly stronger blur that reaches further in */
    .menu::after {
        --tint: linear-gradient(90deg, var(--glass-sides), transparent var(--glass-sidewidth),
            transparent calc(100% - var(--glass-sidewidth)), var(--glass-sides));
        --sides: linear-gradient(90deg, #000 10px, transparent 30px, transparent calc(100% - 30px), #000 calc(100% - 10px));
        background: var(--tint);
        -webkit-backdrop-filter: blur(10px) saturate(1.6);
        backdrop-filter: blur(10px) saturate(1.6);
    }
    /* What the menu is, floating above it. As tall as the action bar's panes. */
    .menulabelpane {
        --shadow: 1.5px 2px 3px rgba(48, 48, 48, 0.34); /* of the text and the icon */
        display: flex;
        box-sizing: border-box;
        flex-shrink: 0;
        align-items: center;
        gap: 14px;
        padding: 0 20px 0 9px;
        border-radius: 20px; /* 40px icon with 9px around it */
        color: #202020;
        font-family: 'Mulish', sans-serif;
        font-size: 32px;
        font-weight: 350;
        letter-spacing: -0.02em;
        line-height: 40px; /* the icon's height */
        white-space: nowrap;
        text-shadow: var(--shadow);
    }
    .dark .menulabelpane {
        --shadow: 1.5px 2px 3px rgba(0, 0, 0, 0.75);
        color: #FFFFFF;
        font-weight: 200; /* light text on dark looks bolder */
        letter-spacing: -0.01em;
    }
    .menulabelpane.hidden { display: none; }
    .pageicon { display: block; width: 40px; height: 40px; filter: drop-shadow(var(--shadow)); }

    /* Keep the page from scrolling under the open menu */
    :global(html:has(.menulayer.open)) { overflow: hidden; }

    /* About 50px from each side of the screen. Square tiles, three to a row, so nine sections make a
       square; a row that isn't full starts on the left.
       A tile is filled from top to bottom: --pad, icon, --pad, 3px, 18px label. The icons scale with the menu so that
       the empty space around the icons and labels is --space on all four sides. Across, the menu is that space twice,
       two tiles with their gaps, and one icon, because the outer icons sit in the middle of their tiles. */
    .menu {
        --space: 42px;
        --gap: 7px;     /* between tiles */
        --pad: 6px;     /* between an icon and the edge of the pane behind it */
        --noticon: calc(2 * var(--pad) + 3px + 18px); /* the part of a tile's height that isn't the icon */
        --width: clamp(290px, 100vw - 100px, 460px); /* at least wide enough for the labels; at most a sensible icon size */
        --tile: calc((var(--width) - 2 * var(--space) - 2 * var(--gap) + var(--noticon)) / 3);
        --icon: calc(var(--tile) - var(--noticon));
        display: flex;
        flex-direction: column;
        width: var(--width);
        min-height: 0;
        border-radius: calc(0.266 * var(--icon) + var(--space));
    }
    /* The tiles. On a very low screen they scroll, while the glass around them stays. */
    .menugrid {
        display: grid;
        grid-template-columns: repeat(3, var(--tile));
        justify-content: center;
        align-content: start;
        gap: var(--gap);
        min-height: 0;
        padding: calc(var(--space) - var(--pad)) 0 var(--space) 0;
        border-radius: inherit;
        overflow-y: auto;
        overscroll-behavior: contain;
        scrollbar-width: none; /* it would stick out of the round corners */
    }
    /* No icons: three equal columns, or wider where a label needs it, in low tiles. The pane is behind the label. */
    .menu.textonly { --width: clamp(306px, 100vw - 100px, 460px); }
    .textonly .menugrid {
        grid-template-columns: repeat(3, minmax(max-content, 1fr));
        column-gap: 0; /* the labels have their own side padding */
        padding: var(--space) 6px;
    }

    /* Smooth corners, see sectiontab.svelte */
    @supports (corner-shape: superellipse(1.78)) {
        .menulabelpane                  { border-radius: 29px; corner-shape: superellipse(1.62); }
        .menu                           { border-radius: calc(1.6 * (0.266 * var(--icon) + var(--space))); corner-shape: superellipse(1.78); }
        .menu.textonly                  { border-radius: 64px; corner-shape: superellipse(1.31); }
        .menugrid                       { corner-shape: inherit; }
    }
</style>
