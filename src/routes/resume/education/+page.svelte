<script lang="ts">
    import type { AppPageCfgTemp, AppPageSidebarCfgTemp } from '#lib/config';
    import type { EducationInfoTemp } from '#lib/data';
    import { Viewpane } from '#lib/ui';
    import { setPage, ABOUT_PAGECFGS, EDU_PAGECFG, EDUCATION_TILE, FONTCFG_MULISH, AppConfig } from '#lib/config';
    import { Section, InfoBlock, KVP, NestedKVP, MobileHeader, DesktopHeader, H1, H2, MH1, MH2 } from '#lib/components';
    import { findicon } from '#lib/config';
    import { EDU_INFO } from '#lib/data';
    import { asset } from '$app/paths';
    import { innerWidth } from 'svelte/reactivity/window';
    import type { AssetPath } from '$app/types';

    let pagecfg: AppPageCfgTemp = EDU_PAGECFG;
    let sidebarcfg: AppPageSidebarCfgTemp = {
        display: "left",
        options: ABOUT_PAGECFGS,
        shown: false
    };

    setPage(pagecfg, sidebarcfg);

    let deskminwidth = AppConfig.desktopminwidth;
    let vfwidth: number = $derived(innerWidth.current ? innerWidth.current : deskminwidth);
    let mobileUIshown: boolean = $derived(vfwidth < deskminwidth);

    let tileimgpath = EDUCATION_TILE;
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


<!-- )) Sections (( -->
<!--$ Section A ------------------------------------------------------->
{#snippet sec_head_a()}
    {#if mobileUIshown}
      <MH1 htxt={hs.school.level} />
    {:else}
      <H1 htxt={hs.school.level} eol={false} />
    {/if}
    <!-- <Heading htxt={hs.school.level} hlvl={"h1"} {accentcolor} {font} flovs={fc.hi ? fc.hi : fc.reg} /> -->
{/snippet}

{#snippet sec_content_a()}
    <InfoBlock blocks={hsblocks} {accentcolor} htxtbox={htxtbox_hs} />

    {#snippet htxtbox_hs()}
        {#if mobileUIshown}
          <MH2 htxt={hs.school.name} icon={findicon(hs.school.meta.iconkey)} />
        {:else}
          <H2 htxt={hs.school.name} icon={findicon(hs.school.meta.iconkey)} eol={false} />
        {/if}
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
      {#if mobileUIshown}
        <MH1 htxt={ps.school.level} />
      {:else}
        <H1 htxt={ps.school.level} eol={false} />
      {/if}
      <!-- <Heading htxt={ps.school.level} hlvl={"h1"} {accentcolor} {font} flovs={fc.hi ? fc.hi : fc.reg} /> -->
{/snippet}

{#snippet sec_content_b()}
    <InfoBlock blocks={psblocks} {accentcolor} htxtbox={htxtbox_ps} />

    {#snippet htxtbox_ps()}
        {#if mobileUIshown}
          <MH2 htxt={ps.school.name} icon={findicon(ps.school.meta.iconkey)} />
        {:else}
          <H2 htxt={ps.school.name} icon={findicon(ps.school.meta.iconkey)} eol={false} />
        {/if}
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



