<script lang="ts">
    import type { AppPageCfgTemp, AppPageSidebarCfgTemp, TextBlockCfgTemp } from '#lib/config';
    import type { BasicInfoTemp, CVDefTemp } from "#lib/data";
    import { BASIC_INFO, CV_DEF } from '#lib/data';
    import { Viewpane as Viewpane, CanvasNav, IconLinkButton } from '#lib/ui';
    import { setPage, AppConfig, HOME_PAGECFG, GHOSTLEAF_L_TILE, LMEDMO_HDR_PIXELTXT, DOC_CV_EXT, FONTCFG_MULISH } from '#lib/config';
    import { Section, CodeEditor, DashLnBxInfoBlock, PageHeader, DashLineBoxHeading, DetailBlock, Txt, IconTxtButton } from '#lib/components';

    let pagecfg: AppPageCfgTemp = HOME_PAGECFG;

    setPage(pagecfg);

    let tileimgpath = GHOSTLEAF_L_TILE;
    let accentcolor = pagecfg.colors.main;

    let info: BasicInfoTemp = BASIC_INFO;
    let cv: CVDefTemp = CV_DEF;

    let btnmsg: TextBlockCfgTemp = {
        fontlvloptvals: FONTCFG_MULISH.bold,
        fontfam: "Mulish",
        color: "rgba(48, 48, 48, 0.70)",
        fontstyle: "normal",
        txtalign: "left",
        shdwstyle: "2px 1px 2px rgba(0, 0, 0, 0.22)",
        fxstyle: "font-feature-settings: 'case' on, 'liga' off;"
    }

    let resumepgs: AppPageCfgTemp[] = AppConfig.pages.filter(p => p.parent === 1);
    let sidebarcfg: AppPageSidebarCfgTemp = {
        display: "none",
        options: []
    };
</script>


<Viewpane {header} {bodycontent} {pagecfg} {tileimgpath} {sidebarcfg} />

{#snippet header()}
    <PageHeader
        hdrtxt={"Developed by"}
        pos={"center"}
        hasImg={true}
        ord={"txt:*"}
        imgpath={LMEDMO_HDR_PIXELTXT}
        imgtype={"textimg"}
    />
{/snippet}

{#snippet bodycontent()}
    <Section content={sec_content_i} heading={sec_head_i} {accentcolor} showblockspan={false} />
    <Section content={sec_content_ii} heading={sec_head_ii} {accentcolor} showblockspan={false} />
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

    <div class="btnbox">
        <Txt txt={"Or if you prefer..."} txtstylecfg={btnmsg} />
        <IconTxtButton
            action={"download"}
            btnstyle={"normal"}
            href={DOC_CV_EXT.filepath}
            assetname={DOC_CV_EXT.filename}
            maintxt={"Download CV"}
            subtxt={"(.pdf)"}
        />
    </div>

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
        padding-bottom: 40px;
        flex-direction: column;
        align-items: center;
        align-self: stretch;
    }
    .btnbox {
        display: flex;
        padding: 7px;
        justify-content: center;
        align-items: center;
        gap: 20px;
        align-self: stretch;
    }

</style>
