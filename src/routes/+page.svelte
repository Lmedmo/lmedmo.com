<script lang="ts">
    import type { AppPageCfgTemp, AppPageSidebarCfgTemp, TextBlockCfgTemp } from '#lib/config';
    import type { BasicInfoTemp, CVDefTemp } from "#lib/data";
    import { innerWidth } from 'svelte/reactivity/window';
    import { BASIC_INFO, CV_DEF } from '#lib/data';
    import { Viewpane as Viewpane, CanvasNav, IconLinkButton } from '#lib/ui';
    import { DEFAULT_FX_TARGETS } from '#lib/ui/viewframe/viewpane.svelte';
    import { setPage, AppConfig, AppState, HOME_PAGECFG, GHOSTLEAF_L_TILE, DOC_CV_EXT, FONTCFG_MULISH, ABOUT_PAGECFGS } from '#lib/config';
    import { Section, CodeEditor, DashLnBxInfoBlock, CenterHeader, DashLineBoxHeading, DetailBlock, Txt, IconTxtBtn } from '#lib/components';

    let pagecfg: AppPageCfgTemp = HOME_PAGECFG;
    let sidebarcfg: AppPageSidebarCfgTemp = {
        display: "left",
        options: ABOUT_PAGECFGS,
        shown: false
    };

    setPage(pagecfg, sidebarcfg);

    let deskminwidth = AppConfig.desktopminwidth;
    let vfwidth: number = $derived(innerWidth.current ? innerWidth.current : deskminwidth);
    let mobileUIshown: boolean = $derived(vfwidth < deskminwidth);

    let tileimgpath = GHOSTLEAF_L_TILE;
    let accentcolor = pagecfg.colors.main;

    let info: BasicInfoTemp = BASIC_INFO;
    let cv: CVDefTemp = CV_DEF;

    let btnmsg: TextBlockCfgTemp = $derived({
        fontlvloptvals: FONTCFG_MULISH.bold,
        fontfam: "Mulish",
        color: AppState.theme === "dark" ? "rgba(255, 255, 255, 0.75)" : "rgba(48, 48, 48, 0.70)",
        fontstyle: "normal",
        txtalign: "left",
        shdwstyle: "2px 1px 2px rgba(0, 0, 0, 0.22)",
        fxstyle: "font-feature-settings: 'case' on, 'liga' off; white-space: nowrap;" // keep the message on one line
    });

    let resumepgs: AppPageCfgTemp[] = AppConfig.pages.filter(p => p.parent === 1);

    // Load-in fade (Viewpane): the header's two lines, then each section's heading and blocks
    const fxtargets = `.centerheader .title, .centerheader .pixeltxt, ${DEFAULT_FX_TARGETS.split(", ").slice(1).join(", ")}`;
</script>


<Viewpane {header} {bodycontent} {pagecfg} {tileimgpath} {fxtargets} />

{#snippet header()}
    <CenterHeader hdrtxt={"Developed by"} mobile={mobileUIshown} />
{/snippet}

{#snippet bodycontent()}
    <Section content={sec_content_i} heading={sec_head_i} {accentcolor} showblockspan={false} centered />
    <Section content={sec_content_ii} heading={sec_head_ii} {accentcolor} showblockspan={false} centered />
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
    <CanvasNav iconnavbuttons={links} {accentcolor} />

    <div class="btnbox" class:mobile={mobileUIshown}>
        <Txt txt={"Or if you prefer..."} txtstylecfg={btnmsg} />
        <IconTxtBtn action={"download"} href={DOC_CV_EXT.filepath} assetname={DOC_CV_EXT.filename} maintxt={"Download CV"} subtxt={"(.pdf)"} {accentcolor} />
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
    .btnbox {
        display: flex;
        padding: 7px;
        justify-content: center;
        align-items: center;
        gap: 20px;
        align-self: stretch;
    }
    .btnbox.mobile {
        gap: 12px;
    }
</style>
