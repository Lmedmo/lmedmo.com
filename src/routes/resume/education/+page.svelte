<script lang="ts">
    import type { AppPageCfgTemp, AppPageSidebarCfgTemp } from '#lib/config';
    import type { EducationInfoTemp } from '#lib/data';
    import { Viewpane } from '#lib/ui';
    import { setPage, ABOUT_PAGECFGS, EDU_PAGECFG, EDUCATION_TILE, FONTCFG_MULISH } from '#lib/config';
    import { Section, PageHeader, Heading, InfoBlock, KVP, NestedKVP } from '#lib/components';
    import { findicon } from '#lib/config';
    import { EDU_INFO } from '#lib/data';
    import { asset } from '$app/paths';
    import type { AssetPath } from '$app/types';

    let pagecfg: AppPageCfgTemp = EDU_PAGECFG;

    setPage(pagecfg);

    let tileimgpath = EDUCATION_TILE;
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
    //     background: url(${EDUCATION_TILE}) 0px 0px / 4% auto repeat;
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

    let schools: EducationInfoTemp[] = EDU_INFO;

    let hs = schools[0];
    let ps = schools[1];

    let hsloc = hs ? `${hs.school.location.city}, ${hs.school.location.state}` : "";
    let psloc = ps ? `${ps.school.location.city}, ${ps.school.location.state}` : "";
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


<!-- )) Sections (( -->
<!--$ Section A ------------------------------------------------------->
{#snippet sec_head_a()}
    <Heading htxt={hs.school.level} hlvl={"h1"} {accentcolor} {font} flovs={fc.hi ? fc.hi : fc.reg} />
{/snippet}

{#snippet sec_content_a()}
    <InfoBlock blocks={hsblocks} {accentcolor} htxtbox={htxtbox_hs} />

    {#snippet htxtbox_hs()}
        <Heading htxt={hs.school.name} hlvl={"h2"} {accentcolor} {font} flovs={fc.hii ? fc.hii : fc.reg}
            icon={findicon(hs.school.meta.iconkey)}
            showiconpane={true}
        />
    {/snippet}

    {#snippet hsblocks()}
        <KVP keytxt={"Location: "} valuetxt={hsloc} {accentcolor} />

        <KVP keytxt={"Graduation (date): "} valuetxt={hs.date_graduated} {accentcolor} />

        <KVP keytxt={`Received ${hs.credential.type} (date): `} valuetxt={hs.credential.date_received} {accentcolor} />

        <KVP keytxt={"Cumulative Grade (GPA): "} valuetxt={`${hs.grade}`} {accentcolor} />
    {/snippet}
{/snippet}

<!--$ Section B ------------------------------------------------------->
{#snippet sec_head_b()}
      <Heading htxt={ps.school.level} hlvl={"h1"} {accentcolor} {font} flovs={fc.hi ? fc.hi : fc.reg} />
{/snippet}

{#snippet sec_content_b()}
    <InfoBlock blocks={psblocks} {accentcolor} htxtbox={htxtbox_ps} />

    {#snippet htxtbox_ps()}
        <Heading htxt={ps.school.name} hlvl={"h2"} {accentcolor} {font} flovs={fc.hii ? fc.hii : fc.reg}
            icon={findicon(ps.school.meta.iconkey)}
            showiconpane={true}
        />
    {/snippet}

    {#snippet psblocks()}
        <KVP keytxt={"Location: "} valuetxt={psloc} {accentcolor} />

        <KVP keytxt={"Degree: "} valuetxt={ps.credential.description} {accentcolor} />

        <NestedKVP sublvl={1} keytxt={"Major: "} valuetxt={`${ps.major}`} {accentcolor} />
        <NestedKVP sublvl={1} keytxt={"Specialization: "} valuetxt={`${ps.focus}`} {accentcolor} />

        <KVP keytxt={"Graduation (date): "} valuetxt={ps.date_graduated} {accentcolor} />

        <KVP keytxt={`Received ${ps.credential.type}: `} valuetxt={ps.credential.date_received} {accentcolor} />

        <KVP keytxt={"Cumulative Grade (GPA): "} valuetxt={`${ps.grade}`} {accentcolor} />
    {/snippet}
{/snippet}


<style>
    .bodyBox {
        /* background-color: darkgray; */
        display: flex;
        /*min-width: 378px;*/
        padding-bottom: 40px;
        flex-direction: column;
        align-items: center;
        /*flex: 1 0 0;*/
        align-self: stretch;
    }
</style>
