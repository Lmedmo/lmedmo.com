<script lang="ts">
    import type { ProjectInfoTemp } from '#lib/data';
    import type { AppPageCfgTemp, AppPageSidebarCfgTemp } from '#lib/config';
    import { Viewpane } from '#lib/ui';
    import { Section, InfoBlock, KVP, AsideBlock, TopicTag, MobileHeader, DesktopHeader, H1, MH1, H2, MH2 } from '#lib/components';
    import { PROJ_PAGECFG, PROJX_TILE, setPage, ABOUT_PAGECFGS, FONTCFG_MULISH, findicon, AppConfig } from '#lib/config';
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

    let font = "Mulish";
    let fc = FONTCFG_MULISH;

  //~ Layer/Component Background Styles ~//
    // let framebgstyle = $derived(`
    //     box-shadow: 6px 6px 20px 0 rgba(77, 77, 77, 0.20) inset, -6px -6px 20px 0 ${pageshadcolor}66 inset;
    //     background:
    //         linear-gradient(180deg, rgba(255, 255, 255, 0.00) 80%, #FFF 98%),
    //         linear-gradient(97deg, ${pagegradDark} 2.36%, ${pagegradLight} 84.47%);
    // `);
    // let canvasbgstyle = $derived(`
    //     background: url(${PROJX_TILE}) 0px 0px / 4% auto repeat;
    //     backdrop-filter: blur(32.5px);
    // `);
    // let hdr_bg = $derived(`
    //     background: linear-gradient(180deg, #ffffff00 0%, #FFF 65%);
    // `);
    // let body_bg = $derived(`
    //     background:
    //         url(${NODEGRID_TILEPATH}) 0px 0px / 2% auto repeat,
    //         linear-gradient(180deg, #FFF 0%, #fffffff5 30%, #fffffff5 60%, #FFF 100%);
    //     background-blend-mode: plus-lighter, normal;
    // `);

    let prjx: ProjectInfoTemp[] = PROJECTS_INFO;

    let codeprjx = prjx.filter(p =>  p.category === "app" || p.category === "site");
    let sysprjx = prjx.filter(p => p.category === "lab");
</script>


<!--$ Page Formatter -->
<Viewpane {header} {bodycontent} {pagecfg} {tileimgpath} {sidebarcfg} />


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
    <InfoBlock blocks={blocks} {accentcolor} htxtbox={htxtbox} />

    {#snippet htxtbox()}
      {#if mobileUIshown}
        <MH2 htxt={codeprj.name} icon={findicon(codeprj.meta.iconkey)} />
      {:else}
        <H2 htxt={codeprj.name} icon={findicon(codeprj.meta.iconkey)} eol={false} />
      {/if}
    {/snippet}

    {#snippet blocks()}
        <KVP keytxt={"Description"} valuetxt={codeprj.full_description} {accentcolor}
            sepchar={"-->"}
        />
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
    <InfoBlock blocks={blocks} {accentcolor} htxtbox={htxtbox} />

    {#snippet htxtbox()}
      {#if mobileUIshown}
        <MH2 htxt={sysprj.name} icon={findicon(sysprj.meta.iconkey)} />
      {:else}
        <H2 htxt={sysprj.name} icon={findicon(sysprj.meta.iconkey)} eol={false} />
      {/if}
    {/snippet}

    {#snippet blocks()}
        <KVP keytxt={"Description"} valuetxt={sysprj.full_description} {accentcolor}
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
