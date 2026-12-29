<script lang="ts">
    import type { ProjectInfoTemp } from '#lib/data';
    import type { AppPageCfgTemp, AppPageSidebarCfgTemp } from '#lib/config';
    import { Viewpane } from '#lib/ui';
    import { Section, InfoCard, KVP, AsideBlock, TopicTag, MobileHeader, DesktopHeader, H1, MH1, H2, MH2, ImageCard } from '#lib/components';
    import { PROJ_PAGECFG, PROJX_TILE, setPage, ABOUT_PAGECFGS, findicon, AppConfig } from '#lib/config';
    import { PROJECTS_INFO } from '#lib/data';
    import type { AssetPath } from '$app/types';
    import { asset } from '$app/paths';
    import { innerWidth } from 'svelte/reactivity/window';

    let pagecfg: AppPageCfgTemp = PROJ_PAGECFG;
    let sidebarcfg: AppPageSidebarCfgTemp = {
        display: "left",
        options: ABOUT_PAGECFGS,
        shown: false
    };

    setPage(pagecfg, sidebarcfg);

    let deskminwidth = AppConfig.desktopminwidth;
    let vfwidth: number = $derived(innerWidth.current ? innerWidth.current : deskminwidth);
    let mobileUIshown: boolean = $derived(vfwidth < deskminwidth);

    let tileimgpath = PROJX_TILE;
    let accentcolor = pagecfg.colors.main;
    let headericon = pagecfg.iconset.std;
    let headericonsrc = $derived(asset(`${headericon.pack}/${headericon.key}.svg` as AssetPath));

    let prjx: ProjectInfoTemp[] = PROJECTS_INFO;

    let codeprjx = prjx.filter(p =>  p.category === "app" || p.category === "site");
    let sysprjx = prjx.filter(p => p.category === "lab");
</script>


<!--$ Page Formatter -->
<Viewpane {header} {bodycontent} {pagecfg} {tileimgpath} />


<!--& Canvas Contents -->
{#snippet header()}
  {#if mobileUIshown}
    <MobileHeader hdrtxt={pagecfg.name} imgpath={headericonsrc} />
  {:else}
    <DesktopHeader hdrtxt={pagecfg.name} imgpath={headericonsrc} />
  {/if}
{/snippet}

{#snippet bodycontent()}
    <Section content={sec_content_a} heading={sec_head_a} {accentcolor}
        showblockspan={true}
    />
    <Section content={sec_content_b} heading={sec_head_b} {accentcolor}
        showblockspan={true}
    />
{/snippet}


<!--) Section A ------------------------------------------------------------------>
{#snippet sec_head_a()}
  {#if mobileUIshown}
    <MH1 htxt={"Software Development"} />
  {:else}
    <H1 htxt={"Software Development"} eol={false} />
  {/if}
  <!-- <Heading htxt={"Software Development"} hlvl={"h1"} {accentcolor} {font} flovs={fc.hi ? fc.hi : fc.reg} /> -->
{/snippet}

{#snippet sec_content_a()}
  {#each codeprjx as codeprj}
    <InfoCard blocks={blocks} {accentcolor} htxtbox={htxtbox} />

    {#snippet htxtbox()}
      {#if mobileUIshown}
        <MH2 htxt={codeprj.name} icon={findicon(codeprj.meta.iconkey)} />
      {:else}
        <H2 htxt={codeprj.name} icon={findicon(codeprj.meta.iconkey)} eol={false} />
      {/if}
    {/snippet}

    {#snippet blocks()}
        <KVP keytxt={"Description"} valuetxt={codeprj.description} {accentcolor} bullet={"none"}
            sepchar={"-->"}
        />

      {#if codeprj.attachments.length > 0}
        <div class="imagerow">
          {#each codeprj.attachments as att}
            <ImageCard doc={att} alt={att.filename} />
          {/each}
        </div>
      {/if}

        <AsideBlock blocks={tags} labeltxt={"Technologies/Stack"} {accentcolor}
            labeliconkey={"info"}
        />

        {#snippet tags()}
          {#each codeprj.meta.topickeys as key}
            <TopicTag keyword={key} />
          {/each}
        {/snippet}
    {/snippet}
  {/each}
{/snippet}


<!--) Section B ------------------------------------------------------------------>
{#snippet sec_head_b()}
  {#if mobileUIshown}
    <MH1 htxt={"Systems, Networking, & Services"} />
  {:else}
    <H1 htxt={"Systems, Networking, & Services"} eol={false} />
  {/if}
    <!-- <Heading htxt={"Systems, Networking, & Services"} hlvl={"h1"} {accentcolor} {font} flovs={fc.hi ? fc.hi : fc.reg} /> -->
{/snippet}

{#snippet sec_content_b()}
  {#each sysprjx as sysprj}
    <InfoCard blocks={blocks} {accentcolor} htxtbox={htxtbox} />

    {#snippet htxtbox()}
      {#if mobileUIshown}
        <MH2 htxt={sysprj.name} icon={findicon(sysprj.meta.iconkey)} />
      {:else}
        <H2 htxt={sysprj.name} icon={findicon(sysprj.meta.iconkey)} eol={false} />
      {/if}
    {/snippet}

    {#snippet blocks()}
        <KVP keytxt={"Description"} valuetxt={sysprj.description} {accentcolor} bullet={"none"}
            sepchar={"-->"}
        />
        <AsideBlock blocks={tags} labeltxt={"Technologies/Stack"} {accentcolor}
            labeliconkey={"info"}
        />

        {#snippet tags()}
          {#each sysprj.meta.topickeys as key}
            <TopicTag keyword={key} />
          {/each}
        {/snippet}
    {/snippet}
  {/each}
{/snippet}



<style>
    /* Screenshots side by side, spanning the description's width. Each card grows by its
       image's aspect ratio (--imgratio from ImageCard), so all images share one height.
       Cards stop shrinking at ImageCard's min-width, and the row wraps instead (phones). */
    .imagerow {
        display: flex;
        flex-wrap: wrap;
        align-items: flex-start;
        align-self: stretch;
        gap: 0 20px; /* row gap (when cards wrap on phones; the cards' own 4px padding still spaces them), column gap */
        padding: 6px 0 0 8px; /* lines the leftmost card's border up with the text and the AsideBlock pane */
    }
    .imagerow > :global(.imagecard) {
        flex: var(--imgratio, 1) 1 0;
    }
</style>
