<!-- All content comes from cv-references.md: "#" is a person, with their own section and card.
     Edit that file to change the page. -->
<script lang="ts">
    import type { AppPageCfgTemp, AppPageSidebarCfgTemp } from '#lib/config';
    import type { AssetPath } from '$app/types';
    import { asset } from '$app/paths';
    import { Viewpane } from '#lib/ui';
    import { setPage, ABOUT_PAGECFGS, REFS_PAGECFG, REFS_TILE, FONTCFG_MULISH, findicon, ismobile } from '#lib/config';
    import { Section, Heading, InfoCard, MdEntry, MdLinks, MobileHeader, DesktopHeader } from '#lib/components';
    import { CV_REFERENCES } from '#lib/data/cv/index.ts';

    let pagecfg: AppPageCfgTemp = REFS_PAGECFG;
    let sidebarcfg: AppPageSidebarCfgTemp = {
        display: "left",
        options: ABOUT_PAGECFGS,
        shown: false
    };

    setPage(pagecfg, sidebarcfg);

    let tileimgpath = REFS_TILE;
    let accentcolor = pagecfg.colors.main;
    let people = CV_REFERENCES.groups.flatMap((g) => g.entries);

    // Smaller on mobile, to leave room for the link buttons
    let namefont = { ...(FONTCFG_MULISH.hi ?? FONTCFG_MULISH.reg), msz: 32 };

    let headericon = pagecfg.iconset.std;
    let headingicon = findicon(pagecfg.iconset.alt.key);
    let headericonsrc = $derived(asset(`${headericon.pack}/${headericon.key}.svg` as AssetPath));
</script>


<!--$ Page Formatter -->
<Viewpane {header} {bodycontent} {pagecfg} {tileimgpath} />


<!--& Canvas Contents -->
{#snippet header()}
  {#if ismobile()}
    <MobileHeader hdrtxt={pagecfg.name} imgpath={headericonsrc} />
  {:else}
    <DesktopHeader hdrtxt={pagecfg.name} imgpath={headericonsrc} />
  {/if}
{/snippet}

{#snippet bodycontent()}
  {#each people as person}
    <Section {heading} {content} {accentcolor} showblockspan={true} />

    {#snippet heading()}
        <Heading htxt={person.name} hlvl="alt_h1" font="Mulish" flovs={namefont}
            icon={headingicon} sepchar="arrowcap" {accentcolor} {buttons}
        />
    {/snippet}

    {#snippet buttons()}
        <MdLinks entry={person} />
    {/snippet}

    {#snippet content()}
        <InfoCard {blocks} {accentcolor} />
    {/snippet}

    {#snippet blocks()}
        <MdEntry entry={person} {accentcolor} />
    {/snippet}
  {/each}
{/snippet}
