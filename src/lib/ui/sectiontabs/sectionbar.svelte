<!-- Mobile, and desktop windows too narrow for the row of tabs: a bar with the open section on the left and a grid button
     on the right that opens the menu. It sticks below the titlebar while the page scrolls. -->
<script lang="ts">
    import {
        AppState, GRIDMENU_L_NOFILL_ICON, GRIDMENU_D_NOFILL_ICON, GRIDMENU_L_ICON, GRIDMENU_D_ICON
    } from '#lib/config';
    import { BAR_RADIUS } from '../cutout';
    import type { PageTabTemp } from './index';
    import { iconsrc, TITLEBAR } from './shared';
    import SectionTab from './sectiontab.svelte';
    import SectionMenu from './sectionmenu.svelte';

    let {
        tabs,
        selected,
        mobile,
        opentab
    }: {
        tabs: PageTabTemp[],
        selected: string,
        mobile: boolean,
        opentab: (label: string) => void
    } = $props();

    let darkmode: boolean = $derived(AppState.theme === 'dark');
    let current: PageTabTemp | undefined = $derived(tabs.find((t) => t.label === selected));

    // The grid, and on a square of the other color while the menu is open: light ones on the dark theme
    let gridicon = $derived(darkmode ? GRIDMENU_L_NOFILL_ICON : GRIDMENU_D_NOFILL_ICON);
    let gridselicon = $derived(darkmode ? GRIDMENU_L_ICON : GRIDMENU_D_ICON);

    let startel: HTMLElement | undefined = $state();    // its bottom edge is where the bar sits when not stuck
    let barel: HTMLElement | undefined = $state();      // keeps the bar's place in the page
    let barpane: HTMLElement | undefined = $state();    // the bar itself; in the menu's layer while that is shown
    let gridbtn: HTMLButtonElement | undefined = $state();
    let menu: SectionMenu | undefined = $state();
    let menuopen: boolean = $state(false);  // also the button's selected state
    let barstyle: string = $state("");      // the bar's place in the menu's layer

    export function focus() {
        gridbtn?.focus({ preventScroll: true });
    }

    // Runs on scroll. Widens the bar on its way up, from the page content's width at home to the titlebar's width once
    // it sticks, and tells the titlebar where the bar is once it comes near, so the titlebar's fill can extend behind it.
    function updatebar() {
        if (barel && startel) {
            const travel = startel.getBoundingClientRect().bottom + window.scrollY - TITLEBAR; // home to sticking
            const grow = Math.min(Math.max(window.scrollY / travel, 0), 1);
            barel.style.setProperty("--grow", String(grow)); // set directly: the bar is measured right after
        }
        if (!barel || !startel) return;
        // Where the bar is comes from .start, which doesn't stick: while the page scrolls, Safari can report a sticky
        // element where it was a moment ago, and the opening in the titlebar's fill would trail behind the bar
        const { left, right, height } = barel.getBoundingClientRect();
        const top = Math.max(startel.getBoundingClientRect().bottom, TITLEBAR);
        AppState.sectionbar = top < TITLEBAR + 40 ? { left, right, top, bottom: top + height } : undefined;
    }
    $effect(() => {
        updatebar();
        return () => (AppState.sectionbar = undefined);
    });

    // When the bar is stuck, goes back up to where it starts, so a new section is read from its beginning
    function tobarstart() {
        const top = startel?.getBoundingClientRect().bottom ?? TITLEBAR;
        if (top < TITLEBAR) window.scrollBy({ top: top - TITLEBAR, behavior: "instant" });
    }

    function picksection(label: string) {
        tobarstart();
        opentab(label);
    }
</script>

<svelte:window onscroll={updatebar} onresize={updatebar} />


<div class="start" class:desktop={!mobile} bind:this={startel}></div>
<div class="sectionbar" class:dark={darkmode} class:desktop={!mobile} style:--stick="{TITLEBAR}px" bind:this={barel}>
    <div class="barpane glasspane" style="--radius: {BAR_RADIUS}px; {barstyle}" bind:this={barpane}>
      {#if current}
        <SectionTab tab={current} place="bar" />
      {/if}
        <button class="gridbtn glassbtn" type="button" aria-label="All sections" aria-haspopup="dialog" aria-expanded={menuopen}
            class:selected={menuopen} bind:this={gridbtn} onclick={() => menu?.toggle()}
        >
            <span class="gridicons btnface">
                <img class="icon resticon" src={iconsrc(gridicon)} alt="" />
                <img class="icon selicon" src={iconsrc(gridselicon)} alt="" />
            </span>
        </button>
    </div>

    <SectionMenu bind:this={menu} {tabs} {selected} {mobile} {barel} {barpane} {gridbtn}
        bind:open={menuopen} bind:barstyle pick={picksection} onclosed={updatebar}
    />
</div>


<style>
    /*~ Bar ------------------------------------------------------------- */
    /* Space above the bar. Doesn't stick, so its bottom edge is where the bar starts. */
    .start { height: 14px; }
    .start.desktop { height: 20px; }

    /* At home (--grow: 0) as wide as the page content: 15px margin for the header icon's left edge (.mobileheader's
       padding), 10px for the cards' right edge (.section's container padding). Stuck (--grow: 1) as wide as the
       titlebar: 4px. Updated on scroll, see updatebar. */
    .sectionbar {
        position: sticky;
        top: var(--stick);
        z-index: 5; /* above the sections that scroll under it */
        align-self: stretch;
        height: 54px; /* the bar's, also while the bar is in the menu's layer */
        margin: 0 calc(10px - 6px * var(--grow, 0)) 0 calc(15px - 11px * var(--grow, 0));
    }
    /* In a narrow desktop window: always as wide as the headings and cards, clear of the floating sidebar (see .pagetabs) */
    .sectionbar.desktop { margin: 0 25px 0 85px; }
    /* Corners: the icons' own corner radius is 0.266 of their size. Every pane around an icon has that radius plus the
       space between the two, so the curves run parallel. */
    /* 44px buttons with 5px around them. Its radius is in cutout.ts. */
    .barpane {
        --glass-blur: 8px; /* its glass is .glasspane in +layout.svelte; blurred more here, as text scrolls right behind it */
        display: flex;
        box-sizing: border-box;
        height: 54px;
        border-radius: var(--radius);
        padding: 5px;
        justify-content: space-between;
        align-items: center;
    }
    .icon { display: block; width: 36px; height: 36px; flex-shrink: 0; }

    /* Grid button: a square as tall as the tab, with the tab's corners and the same 5px to the bar's edges. Its icon is
       36px, in the middle. The selected icon (menu open) has its own fill. */
    .gridbtn {
        display: flex;
        flex-shrink: 0;
        justify-content: center;
        align-items: center;
        width: 44px;
        height: 44px;
        margin-left: auto;
        padding: 0;
        border: none;
        border-radius: 14px;
        background: transparent;
    }
    /* The two icons lie on top of each other and cross-fade */
    .resticon, .selicon { position: relative; transition: opacity 180ms ease; }
    .selicon { position: absolute; inset: 0; opacity: 0; }
    .gridbtn.selected .resticon { opacity: 0; }
    .gridbtn.selected .selicon { opacity: 1; }

    /* Smooth corners, see sectiontab.svelte */
    @supports (corner-shape: superellipse(1.78)) {
        .barpane { border-radius: 25px; corner-shape: superellipse(1.54); }
        .gridbtn { border-radius: 22px; corner-shape: superellipse(1.67); }
    }

    @media (prefers-reduced-motion: reduce) {
        .resticon, .selicon { transition: none; }
    }
</style>
