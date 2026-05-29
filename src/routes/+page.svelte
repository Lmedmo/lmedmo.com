<script lang="ts">
    import type { AppPageCfgTemp, AppPageSidebarCfgTemp } from '$lib/config';
    import type { BasicInfoTemp, CVDefTemp } from "$lib/data";
    import { BASIC_INFO, CV_DEF } from '$lib/data';
    import { PageViewframe } from '$lib/ui';
    import { setPage, AppConfig, HOME_PAGECFG, DUOLEAF_TILEPATH, LMEDMO_HDR_PIXELTXT } from '$lib/config';
    import { Section, CodeEditor, DashLnBxInfoBlock, PageHeader, CanvasNav, IconLinkButton, DashLineBoxHeading, DetailBlock } from '$lib/components';

    let pagecfg: AppPageCfgTemp = HOME_PAGECFG;

    setPage(pagecfg);

    let tileimgpath = DUOLEAF_TILEPATH;
    let accentcolor = pagecfg.colors.main;
    // let framecolor = pagecfg.colors.frameStroke;
    // let pagegradLight = pagecfg.colors.frameGradL;
    // let pagegradDark = pagecfg.colors.frameGradD;

    let info: BasicInfoTemp = BASIC_INFO;
    let cv: CVDefTemp = CV_DEF;

    let resumepgs: AppPageCfgTemp[] = AppConfig.pages.filter(p => p.parent === 1);
    let sidebarcfg: AppPageSidebarCfgTemp = {
        display: "none",
        options: []
    };

  //~ Layer/Component Background Styles ~//
    // let framebgstyle = $derived(`
    //     box-shadow: 6px 6px 20px 0 rgba(77, 77, 77, 0.20) inset, -6px -6px 20px 0 #204d0066 inset;
    //     background: 
    //         linear-gradient(108deg, #ddff99a6 0%, #49b000a6 50%, #ddff99a6 100%),
    //         url(${DUOLEAF_TILEPATH}) 0px 0px / 120% auto repeat;
    // `);
    // let canvasbgstyle = $derived(`
    //     background: url(${NODEGRID_TILEPATH}) 0px 0px / 1% auto repeat;
    //     background-blend-mode: overlay;
    //     backdrop-filter: blur(32.5px);
    // `);
    let hdr_bg = $derived(`
        background: linear-gradient(179deg, #ffffff0d 0.64%, #ffffffd9 59.87%, #ffffffe6 99.36%);
    `);
    let body_bg = $derived(`
        background: 
            linear-gradient(180deg, #ffffffe6 0%, #ffffffcc 10%, #ffffffe6 40%, #ffffffe6 70%, #FFF 90%);
    `);
</script>


<PageViewframe {contents} {pagecfg} {tileimgpath} {sidebarcfg} />

{#snippet contents()}
    <PageHeader 
        hdrtxt={"Developed by"}
        pos={"center"}
        hasImg={true}
        ord={"txt:*"} 
        imgpath={LMEDMO_HDR_PIXELTXT}
        imgtype={"textimg"} 
        boxBgfill={hdr_bg}
    />
    
    <div class="bodyBox" style={body_bg}>
        <Section content={sec_content_i} heading={sec_head_i} {accentcolor} showblockspan={false} />
        <Section content={sec_content_ii} heading={sec_head_ii} {accentcolor} showblockspan={false} />
    </div>
{/snippet}


<!--> Section 1 ---------------------------------->
{#snippet sec_head_i()}
    <DashLineBoxHeading htxt={"Overview"} {accentcolor} />
{/snippet}

{#snippet sec_content_i()}
    <CodeEditor {info}/>
{/snippet}


<!--> Section 2 ---------------------------------->
{#snippet sec_head_ii()}
    <DashLineBoxHeading htxt={"Explore"} {accentcolor} />
{/snippet}

{#snippet sec_content_ii()}
    <CanvasNav iconnavbuttons={links} />
    
    {#snippet links()}
        {#each resumepgs as p}
            <IconLinkButton accentcolor={p.colors.main} url={p.url} labeltxt={p.name} icon={p.iconset.std} />
        {/each}
    {/snippet}

    <DashLnBxInfoBlock content={blocks} htxt={cv.term} />

    {#snippet blocks()}
        <DetailBlock {accentcolor} labeltxt={"Definition"} valuetxt={cv.definition}
            showeolchar={true}
        />
        <DetailBlock {accentcolor} labeltxt={"Origin"} valuetxt={cv.origin}
            showeolchar={true}
        />
        <DetailBlock {accentcolor} labeltxt={"Pronounciation"} valuetxt={cv.pronounciation}
            showeolchar={true}
        />
        <DetailBlock {accentcolor} labeltxt={"Abbreviation(s)"} valuetxt={cv.abbreviation}
            showeolchar={true}
        />
    {/snippet}
{/snippet}


<style>
    .bodyBox {
        display: flex;
        min-width: 364px;
        padding-bottom: 40px;
        flex-direction: column;
        align-items: center;
        align-self: stretch;
        color: #ffffffcc;
        text-shadow: 1px 1px 2px #00000040;
        background-color: #000000b3;
    }
</style>