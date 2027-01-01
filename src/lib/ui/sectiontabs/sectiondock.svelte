<!-- Desktop: a second row of tabs, docked at the bottom of the window once the first row has scrolled off the top, with
     buttons to the previous and next section, and back to the top. Must be inside .pagetabs, whose parent is the page
     content it moves itself to the end of. -->
<script lang="ts">
    import { tick } from 'svelte';
    import { prefersReducedMotion } from 'svelte/motion';
    import { AppConfig, AppState } from '#lib/config';
    import type { PageTabTemp } from './index';
    import { TITLEBAR } from './shared';
    import { neighbors, type SectionStop } from './sectionorder';
    import SectionNavBtn from './sectionnavbtn.svelte';
    import TabPane from './tabpane.svelte';

    let {
        tabs,
        selected,
        homeel,
        opentab,
        fallbackfocus,
        docked = $bindable()
    }: {
        tabs: PageTabTemp[],
        selected: string,
        homeel: HTMLElement | undefined, // the row in its own place; none when the bar is shown instead
        opentab: (label: string) => void,
        fallbackfocus: () => void        // for the keyboard, when there is no row
        docked: boolean                  // the docked tabs are shown
    } = $props();

    let darkmode: boolean = $derived(AppState.theme === 'dark');

    //~ Dock ------------------------------------------------------------- */
    // `position: sticky` holds it at the bottom of the window until the end of the content scrolls into view; there it
    // comes to rest. It shows while the first row is off the screen.
    const DOCK_BOTTOM = 20; // px between the docked tabs and the bottom of the window
    const DOCK_HEIGHT = 50;
    const DOCK_GAP = 43;    // px above the dock at rest: 70px below the last card, which has 27px of space under it (section.svelte)
    const GONE = 32;        // px from the top: the row counts as gone once the titlebar covers it this far

    let dockel: HTMLElement | undefined = $state();
    let atend: boolean = $state(false);     // the dock has come to rest
    let dockfill: number = $state(0);       // 0 to 1: how strong the fill behind the docked tabs is
    let dockless: boolean = $state(false);  // short page: the first row is still on the screen at the end, so only the buttons show

    let around = $derived(neighbors(AppState.page.url, tabs.map((t) => t.label), selected));
    let showstops: boolean = $derived(atend && (docked || dockless));

    function updatedock() {
        if (!dockel) return;
        // With the bar, which never leaves the screen, there are no docked tabs, only the buttons
        const bottom = homeel?.getBoundingClientRect().bottom ?? Infinity;
        const left = document.documentElement.scrollHeight - window.innerHeight - window.scrollY; // still to scroll
        docked = bottom <= GONE;
        dockless = bottom - left > GONE;
        // How far the dock still is from its resting place, below the content's last element
        const content = dockel.previousElementSibling?.getBoundingClientRect().bottom ?? 0;
        const torest = content + DOCK_GAP + DOCK_HEIGHT - (window.innerHeight - DOCK_BOTTOM);
        atend = torest < -1;
        // At rest there is nothing left to fade out behind it: the fill goes away as the last card moves clear of the tabs
        dockfill = docked ? Math.min(Math.max(torest / 70, 0), 1) : 0;
    }

    // Moves the dock from the tabs to the end of the page content, and follows that content's height
    function toend(node: HTMLElement) {
        const body = node.closest(".pagetabs")?.parentElement;
        if (!body) return;
        body.append(node);
        const observer = new ResizeObserver(updatedock);
        observer.observe(body);
        return () => { observer.disconnect(); node.remove(); };
    }

    // A docked tab. From the dock the reader is far down the page: go back up to the tabs, so the new section is read from its start
    async function pickfromdock(label: string) {
        if (label === selected || !homeel) return;
        const refocus = dockel?.contains(document.activeElement);
        const top = homeel.getBoundingClientRect().top;
        if (top < TITLEBAR) window.scrollBy({ top: top - TITLEBAR - 12, behavior: "instant" });
        opentab(label);
        updatedock();
        await tick();
        // The dock is gone now; the keyboard carries on from the same tab in the first row
        if (refocus) homeel?.querySelector<HTMLElement>(".active")?.focus({ preventScroll: true });
    }

    // The buttons to the previous and next section: these go to the very top of the page, as they do for another page.
    // That is a plain link, and so is a click that opens a new tab or window.
    async function pickstop(e: MouseEvent, stop: SectionStop) {
        if (!stop.section || e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        const keyboard = e.detail === 0;
        window.scrollTo({ top: 0, behavior: "instant" });
        opentab(stop.section);
        updatedock();
        await tick();
        // The button is gone now; the keyboard carries on from the tabs at the top, or the bar's menu button
        if (keyboard) {
            const active = homeel?.querySelector<HTMLElement>(".active");
            if (active) active.focus({ preventScroll: true });
            else fallbackfocus();
        }
    }

    // The button back to the top. It goes away on the way up; then the keyboard carries on from the tabs in the first row.
    let refocus = false;
    function totop(e: MouseEvent) {
        refocus = e.detail === 0; // pressed with the keyboard
        window.scrollTo({ top: 0, behavior: prefersReducedMotion.current ? "instant" : "smooth" });
    }
    $effect(() => {
        if (docked || !refocus) return;
        refocus = false;
        homeel?.querySelector<HTMLElement>(".active")?.focus({ preventScroll: true });
    });
</script>

<svelte:window onscroll={updatedock} onresize={updatedock} />


{#snippet stopbtn(direction: "prev" | "next", stop: SectionStop)}
    <SectionNavBtn {direction} label={stop.title} href={stop.href} onclick={(e) => pickstop(e, stop)} />
{/snippet}

<div class="dock" class:dark={darkmode} style="bottom: {DOCK_BOTTOM}px; height: {DOCK_HEIGHT}px; margin-top: {DOCK_GAP}px; --fill: {dockfill};" bind:this={dockel} {@attach toend}>
    <div class="stops" style:max-width="{AppConfig.contentmaxwidth}px">
        <div>
          {#if showstops && around.prev}
            {@render stopbtn("prev", around.prev)}
          {/if}
        </div>
        <div>
          {#if showstops && around.next}
            {@render stopbtn("next", around.next)}
          {/if}
        </div>
    </div>
  {#if !dockless}
    <div class="docktabs" class:docked inert={!docked}>
        <TabPane {tabs} {selected} pick={pickfromdock} />
        <div class="topbtn"><SectionNavBtn direction="top" label="Back to top" onclick={totop} /></div>
    </div>
  {/if}
</div>


<style>
    /* The second row of tabs, see "Desktop dock" in the script.
       It always has its full height; only what's in it comes and goes. */
    .dock {
        position: sticky;
        z-index: 5; /* above the content that scrolls under it */
        display: flex;
        box-sizing: border-box;
        flex-shrink: 0;
        justify-content: center;
        align-items: center;
        align-self: stretch;
        pointer-events: none; /* the content beside the panes can still be clicked */
    }
    /* The page fades into the bottom of the window behind the tabs: the mobile action bar's fill (mobileactionbar.svelte),
       and about as high: 96px in dark, of which 20px below the tabs */
    .dock::before {
        --bar: 255 255 255;
        content: "";
        position: absolute;
        z-index: -1;
        inset: -26px 0 -20px 0;
        background: linear-gradient(180deg, rgb(var(--bar) / 0), rgb(var(--bar) / 0.75) 50%, rgb(var(--bar)));
        opacity: var(--fill);
        transition: opacity 200ms ease;
    }
    .dock.dark::before { --bar: 34 34 34; }
    /* Light: the same glass as the action bar's panes, so the page shows through it: their 3px blur, and a fill that starts as far above the pane as theirs (18px). With more of either, the pane
       is plain white. */
    .dock:not(.dark) { --pane-blur: 3px; }
    .dock:not(.dark)::before { top: -18px; }
    /* Each has its own fixed place, whether the others are there or not: the tabs in the middle of the page, the button back
       to the top 6px to their right, and the previous and next buttons at the left edge of the page header and the right
       edge of the cards. `measure` in the script keeps room for all of them. */
    .stops {
        /* As wide as .desktopheader's and .section's content: the same side padding and max-width (in the markup), centered */
        position: absolute;
        left: 85px;
        right: 25px;
        display: flex;
        box-sizing: border-box;
        margin: 0 auto;
        padding-right: 10px; /* the cards' */
        justify-content: space-between;
    }
    .topbtn { position: absolute; left: calc(100% + 6px); }
    /* Slides up from below the window, and back down */
    .docktabs {
        position: relative;
        display: flex;
        min-width: 0;
        visibility: hidden;
        transform: translateY(90px);
        transition: transform 180ms ease-in, visibility 0s 180ms;
    }
    .docktabs.docked {
        visibility: visible;
        transform: none;
        pointer-events: auto;
        transition: transform 300ms var(--spring);
    }

    @media (prefers-reduced-motion: reduce) {
        .docktabs, .docktabs.docked { transform: none; transition: none; }
    }
</style>
