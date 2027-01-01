<!-- All content comes from cv-education.md: "#" is a section, "##" a school with its own card.
     Edit that file to change the page. -->
<script lang="ts">
    import type { AppPageCfgTemp, AppPageSidebarCfgTemp } from '#lib/config';
    import type { AssetPath } from '$app/types';
    import { asset } from '$app/paths';
    import { Viewpane } from '#lib/ui';
    import { setPage, ABOUT_PAGECFGS, EDU_PAGECFG, EDUCATION_TILE, findicon, ismobile } from '#lib/config';
    import { Section, InfoCard, MdBlocks, MdEntry, MobileHeader, DesktopHeader, H1, H2 } from '#lib/components';
    import { CV_EDUCATION } from '#lib/data/cv/index.ts';

    let pagecfg: AppPageCfgTemp = EDU_PAGECFG;
    let sidebarcfg: AppPageSidebarCfgTemp = {
        display: "left",
        options: ABOUT_PAGECFGS,
        shown: false
    };

    setPage(pagecfg, sidebarcfg);

    let tileimgpath = EDUCATION_TILE;
    let accentcolor = pagecfg.colors.main;

    let headericon = pagecfg.iconset.std;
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
  {#each CV_EDUCATION.groups as group}
    <Section {heading} {content} {accentcolor} showblockspan={true} />

    {#snippet heading()}
        <H1 htxt={group.title} eol={false} />
    {/snippet}

    {#snippet content()}
        <MdBlocks blocks={group.blocks} {accentcolor} />

      {#each group.entries as school}
        <InfoCard {htxtbox} {blocks} {accentcolor} />

        {#snippet htxtbox()}
            <H2 htxt={school.name} icon={school.iconkey ? findicon(school.iconkey) : undefined} eol={false} />
        {/snippet}

        {#snippet blocks()}
            <MdEntry entry={school} {accentcolor} />
        {/snippet}
      {/each}
    {/snippet}
  {/each}
{/snippet}
