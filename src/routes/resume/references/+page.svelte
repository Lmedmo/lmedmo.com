<script lang="ts">
    import { asset } from '$app/paths';
    import type { ReferenceInfoTemp } from '#lib/data';
    import type { AppPageCfgTemp, AppPageSidebarCfgTemp, TxtStyleDefTemp } from '#lib/config';
    import { REFS_INFO } from '#lib/data';
    import { Viewpane } from '#lib/ui';
    import { Section, PageHeader, Heading, InfoBlock, KVP, Quote, EmailBtn } from '#lib/components';
    import { FONTCFG_MULISH, REFS_PAGECFG, REFS_TILE, setPage, ABOUT_PAGECFGS, findicon } from '#lib/config';
    import type { AssetPath } from '$app/types';

    let pagecfg: AppPageCfgTemp = REFS_PAGECFG;

    setPage(pagecfg);

    let tileimgpath = REFS_TILE;
    let accentcolor = pagecfg.colors.main;
    let textcolor = pagecfg.colors.txtcolor;
    let headericon = pagecfg.iconset.std;
    let headingicon = pagecfg.iconset.alt;
    let headericonsrc = $derived(asset(`${headericon.pack}/${headericon.key}.svg` as AssetPath));

    let resumepgs = ABOUT_PAGECFGS;
    let sidebarcfg: AppPageSidebarCfgTemp = {
        display: "left",
        options: resumepgs
    };

    let font = "Mulish";
    let flovs: TxtStyleDefTemp = FONTCFG_MULISH.hi ? FONTCFG_MULISH.hi : FONTCFG_MULISH.reg;

  //~ Layer/Component Background Styles ~//
    // let framebgstyle = $derived(`
    //     box-shadow: 6px 6px 20px 0 rgba(77, 77, 77, 0.20) inset, -6px -6px 20px 0 ${pageshadcolor}66 inset;
    //     background:
    //         linear-gradient(180deg, rgba(255, 255, 255, 0.00) 80%, #FFF 98%),
    //         linear-gradient(97deg, ${pagegradDark} 2.36%, ${pagegradLight} 84.47%);
    // `);
    // let canvasbgstyle = $derived(`
    //     background: url(${REFS_TILE}) 0px 0px / 4% auto repeat;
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

    let refs: ReferenceInfoTemp[] = REFS_INFO;

    let ref_a = refs[0];
    let ref_b = refs[1];
    let ref_c = refs[2];

    let aname = ref_a.first_name + " " + ref_a.last_name;
    let bname = ref_b.first_name + " " + ref_b.last_name;
    let cname = ref_c.first_name + " " + ref_c.last_name;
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
        <Section content={sec_content_c} heading={sec_head_c} {accentcolor}
            showblockspan={true}
        />
    </div>
{/snippet}


<!--) Section A ------------------------------------------------------------------>
{#snippet sec_head_a()}
    <Heading htxt={aname} hlvl={"alt_h1"} {font} {flovs} {accentcolor}
        icon={findicon(headingicon.key)}
        showiconpane={false}
        sepchar={"arrowcap"}
        buttons={hbtns}
    />
    {#snippet hbtns()}
        <EmailBtn color={accentcolor} size={56} />
    {/snippet}
{/snippet}

{#snippet sec_content_a()}
    <InfoBlock {accentcolor} blocks={blocks} />

    {#snippet blocks()}
        <KVP keytxt={"Relation: "} valuetxt={ref_a.relation} {accentcolor} />
        <KVP keytxt={"Occupation: "} valuetxt={ref_a.occupation} {accentcolor} />
        <KVP keytxt={"Recommendation:"} valuetxt={""} {accentcolor} />
        <Quote quotxt={ref_a.quote} color={accentcolor} />
    {/snippet}
{/snippet}


<!--) Section B ------------------------------------------------------------------>
{#snippet sec_head_b()}
    <Heading htxt={bname} hlvl={"alt_h1"} {font} {flovs} {accentcolor}
        icon={findicon(headingicon.key)}
        showiconpane={false}
        sepchar={"arrowcap"}
        buttons={hbtns}
    />
    {#snippet hbtns()}
        <EmailBtn color={accentcolor} size={56} />
    {/snippet}
{/snippet}

{#snippet sec_content_b()}
    <InfoBlock {accentcolor} blocks={blocks} />

    {#snippet blocks()}
        <KVP keytxt={"Relation: "} valuetxt={ref_b.relation} {accentcolor} />
        <KVP keytxt={"Occupation: "} valuetxt={ref_b.occupation} {accentcolor} />
        <KVP keytxt={"Recommendation:"} valuetxt={""} {accentcolor} />
        <Quote quotxt={ref_b.quote} color={accentcolor} />
    {/snippet}
{/snippet}


<!--) Section C ------------------------------------------------------------------>
{#snippet sec_head_c()}
    <Heading htxt={cname} hlvl={"alt_h1"} {font} {flovs} {accentcolor}
        icon={findicon(headingicon.key)}
        showiconpane={false}
        sepchar={"arrowcap"}
        buttons={hbtns}
    />
    {#snippet hbtns()}
        <EmailBtn color={accentcolor} size={56} />
    {/snippet}
{/snippet}

{#snippet sec_content_c()}
    <InfoBlock {accentcolor} blocks={blocks} />

    {#snippet blocks()}
        <KVP keytxt={"Relation: "} valuetxt={ref_c.relation} {accentcolor} />
        <KVP keytxt={"Occupation: "} valuetxt={ref_c.occupation} {accentcolor} />
        <KVP keytxt={"Recommendation:"} valuetxt={""} {accentcolor} />
        <Quote quotxt={ref_c.quote} color={accentcolor} />
    {/snippet}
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
