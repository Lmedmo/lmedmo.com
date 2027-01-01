<!-- The glass pane with a row of tabs: in the tabs' own place on the page, and again in the dock -->
<script lang="ts">
    import type { Attachment } from 'svelte/attachments';
    import type { PageTabTemp } from './index';
    import SectionTab from './sectiontab.svelte';

    let {
        tabs,
        selected,
        pick,
        measure = undefined
    }: {
        tabs: PageTabTemp[],
        selected: string,
        pick: (label: string) => void,
        measure?: Attachment<HTMLElement> // on the row itself
    } = $props();
</script>


<div class="tabpane glasspane rim">
  <div class="tabrow" role="tablist" {@attach measure}>
    {#each tabs as tab (tab.label)}
        <SectionTab {tab} place="row" active={tab.label === selected} onclick={() => pick(tab.label)} />
    {/each}
  </div>
</div>


<style>
    /* The pane holding the tabs: the mobile bar's, 10px lower. Its glass is .glasspane in +layout.svelte. */
    .tabpane {
        --glass-blur: var(--pane-blur, 8px);
        display: flex;
        box-sizing: border-box;
        max-width: 100%;
        padding: 5px;
        border-radius: 18px; /* the tab's 13px plus the 5px around it */
    }
    .tabrow {
        display: flex;
        min-width: 0;
        align-items: center;
        gap: 4px;
    }
    /* --faded: how faded a tab that isn't selected is (sectiontab.svelte). About as low as it can go: below 0.62 (light)
       or 0.46 (dark) the contrast drops under 4.5:1, the minimum for readable text. */
    .tabrow { --faded: 0.65; }
    :global(.dark) .tabrow { --faded: 0.5; }

    /* Smooth corners, see sectiontab.svelte */
    @supports (corner-shape: superellipse(1.78)) {
        .tabpane { border-radius: 25px; corner-shape: superellipse(1.55); }
    }
</style>
