<!-- All content comes from cv-career.md: each T1 line starts a job (T2: the employer), "####" the parts of its card.
     Edit that file to change the page. -->
<script lang="ts">
    import type { AppPageCfgTemp, AppPageSidebarCfgTemp } from '#lib/config';
    import type { AssetPath } from '$app/types';
    import { asset } from '$app/paths';
    import { Viewpane } from '#lib/ui';
    import { setPage, ABOUT_PAGECFGS, CAREER_PAGECFG, CAREER_TILE, findicon, ismobile } from '#lib/config';
    import { Section, DualTierHeading, InfoCard, MdEntry, MobileHeader, DesktopHeader } from '#lib/components';
    import { CV_CAREER } from '#lib/data/cv/index.ts';

    let pagecfg: AppPageCfgTemp = CAREER_PAGECFG;
    let sidebarcfg: AppPageSidebarCfgTemp = {
        display: "left",
        options: ABOUT_PAGECFGS,
        shown: false
    };

    setPage(pagecfg, sidebarcfg);

    let tileimgpath = CAREER_TILE;
    let accentcolor = pagecfg.colors.main;

    let jobs = CV_CAREER.groups.flatMap((g) => g.entries);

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
  {#each jobs as job}
    <Section {heading} {content} {accentcolor} showblockspan={true} />

    {#snippet heading()}
        <DualTierHeading t1={job.tier1} t2={job.tier2} iconkey={job.iconkey} {accentcolor} />
    {/snippet}

    {#snippet content()}
        <InfoCard {blocks} {accentcolor} />
    {/snippet}

    {#snippet blocks()}
        <MdEntry entry={job} {accentcolor} />
    {/snippet}
  {/each}
{/snippet}
