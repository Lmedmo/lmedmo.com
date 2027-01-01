<!-- Desktop: the row of tabs in its own place on the page, and the dock. A row too wide for the window sets `compact`
     instead, so the bar is shown. -->
<script lang="ts">
    import { flushSync } from 'svelte';
    import { AppState } from '#lib/config';
    import type { PageTabTemp } from './index';
    import TabPane from './tabpane.svelte';
    import SectionDock from './sectiondock.svelte';

    let {
        tabs,
        selected,
        compact = $bindable(),
        opentab,
        fallbackfocus
    }: {
        tabs: PageTabTemp[],
        selected: string,
        compact: boolean,
        opentab: (label: string) => void,
        fallbackfocus: () => void
    } = $props();

    let darkmode: boolean = $derived(AppState.theme === 'dark');

    //~ Fit ------------------------------------------------------------- */
    // Too many tabs for the window? They don't shrink or scroll: the mobile bar takes their place (`compact`).
    // px to keep free on each side of the docked tabs, which are in the middle of the page. The right side needs the most:
    // a gap (6), the button to the top (50), another gap, the button to the next section, and the space beside the cards (35).
    const BESIDE = 6 + 50 + 6 + 50 + 35;
    let needed = 0; // px the page must be wide for that; both rows switch at the same width

    let pagetabsel: HTMLElement | undefined = $state(); // always there on desktop, also without tabs in it
    let fontsready: boolean = $state(false);

    const fits = () => (pagetabsel?.clientWidth ?? 0) >= needed;

    // On the first row: measures the tabs, and again when another one is picked (the selected label is bolder, so wider)
    // or the fonts have loaded. Before the row is painted, so it doesn't show for a moment.
    function measure(row: HTMLElement) {
        void [selected, fontsready];
        const observer = new ResizeObserver(() => {
            needed = row.scrollWidth + 10 + 2 * BESIDE; // 10: the pane's padding
            if (!fits()) flushSync(() => (compact = true));
        });
        observer.observe(row.closest(".pagetabs")!);
        return () => observer.disconnect();
    }

    // Back from the bar to the tabs once there is room for them, and once the fonts have loaded, to measure them again
    function watchroom(node: HTMLElement) {
        const observer = new ResizeObserver(() => { if (fits()) compact = false; });
        observer.observe(node);
        let gone = false;
        document.fonts.ready.then(() => {
            if (gone) return;
            compact = false;
            fontsready = true;
        });
        return () => { gone = true; observer.disconnect(); };
    }

    let homeel: HTMLElement | undefined = $state(); // the row in its own place
    let docked: boolean = $state(false);            // the docked tabs are shown
</script>


<div class="pagetabs" class:dark={darkmode} class:compact bind:this={pagetabsel} {@attach watchroom}>
  {#if !compact}
    <div class="home" inert={docked} bind:this={homeel}>
        <TabPane {tabs} {selected} pick={opentab} {measure} />
    </div>
  {/if}

    <!-- Moved to the end of the page content -->
    <SectionDock {tabs} {selected} {homeel} {opentab} {fallbackfocus} bind:docked />
</div>


<style>
    /* Desktop: same side padding as .section (85px clears the floating sidebar), with the tab pane
       centered in what's left, so it lines up with the section headings and cards */
    .pagetabs {
        display: flex;
        box-sizing: border-box;
        flex-direction: column;
        align-items: center;
        align-self: stretch;
        padding: 20px 25px 10px 85px;
    }

    .pagetabs.compact { padding-top: 0; padding-bottom: 0; } /* the bar is there instead */

    .home { display: flex; max-width: 100%; }
</style>
