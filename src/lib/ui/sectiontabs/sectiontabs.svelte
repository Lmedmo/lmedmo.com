<!-- Switches between the sections of a page.
     Desktop: a row of tabs, docked at the bottom of the window once it has scrolled off the top (desktoptabs.svelte).
     Mobile, and desktop windows too narrow for the row: a bar with a menu of all sections (sectionbar.svelte). -->
<script lang="ts">
    import { untrack } from 'svelte';
    import { goto } from '$app/navigation';
    import { page } from '$app/state';
    import { ismobile } from '#lib/config';
    import type { PageTabTemp } from './index';
    import { tabhash } from './sectionorder';
    import SectionBar from './sectionbar.svelte';
    import DesktopTabs from './desktoptabs.svelte';

    let {
        tabs,
        selected = $bindable(tabs[0]?.label ?? '')
    }: {
        tabs: PageTabTemp[],
        selected?: string
    } = $props();

    //~ Link to a tab ------------------------------------------------------------- */
    // The open tab is in the URL ("/resume/projects#systems"), so it can be linked to and is kept on reload.
    // No hash, or one that matches no tab (say, after a rename), opens the first tab.

    // URL to tab: when the page opens, and when the hash changes while it is open. Runs before the first
    // render, so a linked page doesn't show the first tab for a moment.
    $effect.pre(() => {
        const hash = page.url.hash.toLowerCase();
        untrack(() => (selected = (tabs.find((t) => tabhash(t.label) === hash) ?? tabs[0])?.label ?? ""));
    });

    // Tab to URL. Replaces the history entry, so Back leaves the page instead of going through every tab.
    // `reset: false` keeps the scroll position and focus.
    function opentab(label: string) {
        selected = label;
        goto(tabhash(label), { replace: true, reset: false });
    }

    let mobile: boolean = $derived(ismobile());
    let compact: boolean = $state(false); // desktop, but too narrow for the row of tabs
    let bar: SectionBar | undefined = $state();
</script>


{#if mobile || compact}
    <SectionBar bind:this={bar} {tabs} {selected} {mobile} {opentab} />
{/if}

{#if !mobile}
    <DesktopTabs {tabs} {selected} bind:compact {opentab} fallbackfocus={() => bar?.focus()} />
{/if}
