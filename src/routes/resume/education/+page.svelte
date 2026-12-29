<script lang="ts">
    import type { AppPageCfgTemp, AppPageSidebarCfgTemp } from '#lib/config';
    import type { EducationInfoTemp } from '#lib/data';
    import { Viewpane } from '#lib/ui';
    import { setPage, ABOUT_PAGECFGS, EDU_PAGECFG, EDUCATION_TILE, FONTCFG_MULISH, AppConfig } from '#lib/config';
    import { Section, InfoCard, KVP, MobileHeader, DesktopHeader, H1, H2, MH1, MH2, IconTxtBtn } from '#lib/components';
    import { findicon } from '#lib/config';
    import { EDU_INFO } from '#lib/data';
    import { asset } from '$app/paths';
    import { innerWidth } from 'svelte/reactivity/window';
    import type { AssetPath } from '$app/types';
    import Quoteblock from '#lib/components/blocks/quoteblock.svelte';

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

    let schools: EducationInfoTemp[] = EDU_INFO;

    let hs = schools[0];
    let ps = schools[1];

    let hsloc = hs ? `${hs.school.location.city}, ${hs.school.location.state}` : "";
    let psloc = ps ? `${ps.school.location.city}, ${ps.school.location.state}` : "";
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


<!-- )) Sections (( -->
<!--$ Section A ------------------------------------------------------->
{#snippet sec_head_a()}
    {#if mobileUIshown}
      <MH1 htxt={hs.school.level} />
    {:else}
      <H1 htxt={hs.school.level} eol={false} />
    {/if}
{/snippet}

{#snippet sec_content_a()}
    <InfoCard blocks={hsblocks} {accentcolor} htxtbox={htxtbox_hs} />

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
{/snippet}

{#snippet sec_content_b()}
    <InfoCard blocks={psblocks} {accentcolor} htxtbox={htxtbox_ps} />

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

        <KVP keytxt={"Major: "} valuetxt={`${ps.major}`} {accentcolor} bullet={"deltaarrow"} indentlvl={1} />
        <KVP keytxt={"Specialization: "} valuetxt={`${ps.focus}`} {accentcolor} bullet={"deltaarrow"} indentlvl={1} />

        <KVP keytxt={"Graduation (date): "} valuetxt={ps.date_graduated} {accentcolor} />

        <KVP keytxt={`Received ${ps.credential.type}: `} valuetxt={ps.credential.date_received} {accentcolor} />

        <KVP keytxt={"Cumulative Grade (GPA): "} valuetxt={`${ps.grade}`} {accentcolor} />

        <IconTxtBtn action="download" href={ps.attachments[0].filepath} assetname={ps.attachments[0].filename} maintxt={"Download Transcript"} subtxt={"(.pdf)"} pos="right" {accentcolor} />
    {/snippet}
{/snippet}



