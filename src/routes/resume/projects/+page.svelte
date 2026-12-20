<script lang="ts">
    import type { ProjectInfoTemp } from '#lib/data';
    import type { AppPageCfgTemp, AppPageSidebarCfgTemp } from '#lib/config';
    import { Viewpane } from '#lib/ui';
    import { PageHeader, Section, Heading, InfoBlock, KVP, AsideBlock, TopicTag } from '#lib/components';
    import { PROJ_PAGECFG, PROJX_TILE, setPage, ABOUT_PAGECFGS, FONTCFG_MULISH, findicon } from '#lib/config';
    import { PROJECTS_INFO } from '#lib/data';
    import type { AssetPath } from '$app/types';
    import { asset } from '$app/paths';

    let pagecfg: AppPageCfgTemp = PROJ_PAGECFG;

    setPage(pagecfg);

    let tileimgpath = PROJX_TILE;
    let accentcolor = pagecfg.colors.main;
    let textcolor = pagecfg.colors.txtcolor;
    let headericon = pagecfg.iconset.std;
    let headericonsrc = $derived(asset(`${headericon.pack}/${headericon.key}.svg` as AssetPath));

    let font = "Mulish";
    let fc = FONTCFG_MULISH;

    let resumepgs = ABOUT_PAGECFGS;
    let sidebarcfg: AppPageSidebarCfgTemp = {
        display: "left",
        options: resumepgs
    };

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
<Viewpane {contents} {pagecfg} {tileimgpath} {sidebarcfg} />


<!--& Canvas Contents -->
{#snippet contents()}
    <PageHeader hdrtxt={pagecfg.name}
        pos={"left"}
        ord={"*:txt"}
        hasImg={true}
        imgpath={headericonsrc}
        imgtype={"icon"}
    />

    <div class="bodyBox">
        <Section content={sec_content_a} heading={sec_head_a} {accentcolor}
            showblockspan={true}
        />
        <Section content={sec_content_b} heading={sec_head_b} {accentcolor}
            showblockspan={true}
        />
    </div>
{/snippet}


<!--) Section A ------------------------------------------------------------------>
{#snippet sec_head_a()}
    <Heading htxt={"Software Development"} hlvl={"h1"} {accentcolor} {font} flovs={fc.hi ? fc.hi : fc.reg} />
{/snippet}

{#snippet sec_content_a()}
  {#each codeprjx as codeprj}
    <InfoBlock blocks={blocks} {accentcolor} htxtbox={htxtbox} />

    {#snippet htxtbox()}
        <Heading htxt={codeprj.name} hlvl={"h2"} {accentcolor} {font} flovs={fc.hii ? fc.hii : fc.reg}
            icon={findicon(codeprj.meta.iconkey)}
            showiconpane={true}
        />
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
    <Heading htxt={"Systems, Networking, & Services"} hlvl={"h1"} {accentcolor} {font} flovs={fc.hi ? fc.hi : fc.reg} />
{/snippet}

{#snippet sec_content_b()}
  {#each sysprjx as sysprj}
    <InfoBlock blocks={blocks} {accentcolor} htxtbox={htxtbox} />

    {#snippet htxtbox()}
        <Heading htxt={sysprj.name} hlvl={"h2"} {accentcolor} {font} flovs={fc.hii ? fc.hii : fc.reg}
            icon={findicon(sysprj.meta.iconkey)}
            showiconpane={true}
        />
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


<style>
    .bodyBox {
        display: flex;
        /*min-width: 372px;*/
        padding-bottom: 40px;
        flex-direction: column;
        align-items: center;
        align-self: stretch;
        /*flex: 1 0 0;*/
    }
</style>
