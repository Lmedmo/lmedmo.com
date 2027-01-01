<!-- All content comes from cv-projects.md: "#" is a tab, "##" a project with its own card.
     Edit that file to change the page. -->
<script lang="ts">
    import type { AppPageCfgTemp, AppPageSidebarCfgTemp } from '#lib/config';
    import type { AssetPath } from '$app/types';
    import { asset } from '$app/paths';
    import { Viewpane, SectionTabs } from '#lib/ui';
    import { setPage, ABOUT_PAGECFGS, PROJ_PAGECFG, PROJX_TILE, findicon, ismobile } from '#lib/config';
    import { Section, InfoCard, MdBlocks, MdEntry, MdLinks, MobileHeader, DesktopHeader, H1, H2 } from '#lib/components';
    import { CV_PROJECTS } from '#lib/data/cv/index.ts';

    let pagecfg: AppPageCfgTemp = PROJ_PAGECFG;
    let sidebarcfg: AppPageSidebarCfgTemp = {
        display: "left",
        options: ABOUT_PAGECFGS,
        shown: false
    };

    setPage(pagecfg, sidebarcfg);

    let tileimgpath = PROJX_TILE;
    let accentcolor = pagecfg.colors.main;

    // One tab per group, all marked <!--TAB--> in the file. An icon in the heading (:ci-KEY:) shows on its tab.
    let tabs = CV_PROJECTS.groups.map((g) => ({ label: g.label, icon: g.iconkey ? findicon(g.iconkey) : undefined }));
    let activetab: string = $state(tabs[0].label);
    let shown = $derived(CV_PROJECTS.groups.filter((g) => g.label === activetab));

    let headericon = pagecfg.iconset.std;
    let headericonsrc = $derived(asset(`${headericon.pack}/${headericon.key}.svg` as AssetPath));
</script>


<!--$ Page Formatter -->
<Viewpane {header} {bodycontent} {pagecfg} {tileimgpath} fxkey={activetab} />


<!--& Canvas Contents -->
{#snippet header()}
  {#if ismobile()}
    <MobileHeader hdrtxt={pagecfg.name} imgpath={headericonsrc} />
  {:else}
    <DesktopHeader hdrtxt={pagecfg.name} imgpath={headericonsrc} />
  {/if}
{/snippet}

{#snippet bodycontent()}
    <SectionTabs {tabs} bind:selected={activetab} />

  {#each shown as group (group.label)}
    <Section {heading} {content} {accentcolor} showblockspan={true} />

    {#snippet heading()}
        <H1 htxt={group.title} eol={false} />
    {/snippet}

    {#snippet content()}
        <MdBlocks blocks={group.blocks} {accentcolor} />

      {#each group.entries as project}
        <InfoCard {htxtbox} {blocks} {accentcolor} />

        {#snippet htxtbox()}
            <H2 htxt={project.name} icon={project.iconkey ? findicon(project.iconkey) : undefined} eol={false} />
            <MdLinks entry={project} />
        {/snippet}

        {#snippet blocks()}
            <MdEntry entry={project} {accentcolor} />
        {/snippet}
      {/each}
    {/snippet}
  {/each}
{/snippet}
