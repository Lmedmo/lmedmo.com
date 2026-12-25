<script lang="ts">
    import { asset } from '$app/paths';
    import { innerWidth } from 'svelte/reactivity/window';
    import type { CertificateInfoTemp } from '#lib/data';
    import type { AppPageCfgTemp, AppPageSidebarCfgTemp } from '#lib/config';
    import { CERTS_INFO } from '#lib/data';
    import { Viewpane } from '#lib/ui';
    import { CERTS_PAGECFG, CERT_TILE, setPage, ABOUT_PAGECFGS, findicon, AppConfig } from '#lib/config';
    import { Section, InfoCard, KVP, MobileHeader, DesktopHeader, H1, H2, MH1, MH2, IconTxtBtn } from '#lib/components';
    import type { AssetPath } from '$app/types';

    let pagecfg: AppPageCfgTemp = CERTS_PAGECFG;
    let sidebarcfg: AppPageSidebarCfgTemp = {
        display: "left",
        options: ABOUT_PAGECFGS,
        shown: false
    };

    setPage(pagecfg, sidebarcfg);

    let deskminwidth = AppConfig.desktopminwidth;
    let vfwidth: number = $derived(innerWidth.current ? innerWidth.current : deskminwidth);
    let mobileUIshown: boolean = $derived(vfwidth < deskminwidth);

    let tileimgpath = CERT_TILE;
    let accentcolor = pagecfg.colors.main;

    let headericon = pagecfg.iconset.std;
    let headericonsrc = $derived(asset(`${headericon.pack}/${headericon.key}.svg` as AssetPath));

    let certs: CertificateInfoTemp[] = CERTS_INFO;

    let crd_a: CertificateInfoTemp = certs[0];
    let crd_b: CertificateInfoTemp = certs[1];
    let crd_c: CertificateInfoTemp = certs[2];
    let crd_d: CertificateInfoTemp = certs[3];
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
    <Section content={sec_content_c} heading={sec_head_c} {accentcolor}
        showblockspan={true}
    />
{/snippet}



<!--) Section A ------------------------------------------------------------------>
{#snippet sec_head_a()}
    {#if mobileUIshown}
      <MH1 htxt={"Industry Certifications"} />
    {:else}
      <H1 htxt={"Industry Certifications"} eol={false} />
    {/if}
    <!-- <Heading htxt={"Industry Certifications"} hlvl={"h1"} {accentcolor} {font} flovs={fc.hi ? fc.hi : fc.reg} /> -->
{/snippet}

{#snippet sec_content_a()}
    <InfoCard blocks={blocks_a} {accentcolor} htxtbox={htxtbox_a} />
    <InfoCard blocks={blocks_b} {accentcolor} htxtbox={htxtbox_b} />

    {#snippet htxtbox_a()}
        {#if mobileUIshown}
          <MH2 htxt={crd_a.name} icon={findicon(crd_a.meta.iconkey)} />
        {:else}
          <H2 htxt={crd_a.name} icon={findicon(crd_a.meta.iconkey)} eol={false} />
        {/if}
    {/snippet}

    {#snippet blocks_a()}
        <KVP keytxt={"Description"} valuetxt={crd_a.description} {accentcolor} bullet={"none"} sepchar={"-->"} />
        <IconTxtBtn action="download" href={crd_a.attachments[0].filepath} assetname={crd_a.attachments[0].filename} maintxt={"Download Certificate"} subtxt={"(.pdf)"} pos="right" {accentcolor} />
    {/snippet}

    {#snippet htxtbox_b()}
        {#if mobileUIshown}
          <MH2 htxt={crd_b.name} icon={findicon(crd_b.meta.iconkey)} />
        {:else}
          <H2 htxt={crd_b.name} icon={findicon(crd_b.meta.iconkey)} eol={false} />
        {/if}
    {/snippet}

    {#snippet blocks_b()}
        <KVP keytxt={"Description"} valuetxt={crd_b.description} {accentcolor} bullet={"none"} sepchar={"-->"} />
        <div class="btnrow">
            <IconTxtBtn action="download" href={crd_b.attachments[0].filepath} assetname={crd_b.attachments[0].filename} maintxt={"Download Certificate"} subtxt={"(.png)"} {accentcolor} />
            <IconTxtBtn action="download" href={crd_b.attachments[1].filepath} assetname={crd_b.attachments[1].filename} maintxt={"Download Report"} subtxt={"(.pdf)"} {accentcolor} />
        </div>
    {/snippet}
{/snippet}


<!--) Section B ------------------------------------------------------------------>
{#snippet sec_head_b()}
    {#if mobileUIshown}
      <MH1 htxt={"Educational Certificates"} />
    {:else}
      <H1 htxt={"Educational Certificates"} eol={false} />
    {/if}
    <!-- <Heading htxt={"Educational Certificates"} hlvl={"h1"} {accentcolor} {font} flovs={fc.hi ? fc.hi : fc.reg} /> -->
{/snippet}

{#snippet sec_content_b()}
    <InfoCard blocks={blocks} {accentcolor} htxtbox={htxtbox} />

    {#snippet htxtbox()}
        {#if mobileUIshown}
          <MH2 htxt={crd_d.name} icon={findicon(crd_d.meta.iconkey)} />
        {:else}
          <H2 htxt={crd_d.name} icon={findicon(crd_d.meta.iconkey)} eol={false} />
        {/if}
    {/snippet}

    {#snippet blocks()}

        <KVP keytxt={"Description"} valuetxt={crd_d.description} {accentcolor} bullet={"none"} sepchar={"-->"} />
    {/snippet}
{/snippet}


<!--) Section C ------------------------------------------------------------------>
{#snippet sec_head_c()}
    {#if mobileUIshown}
      <MH1 htxt={"Background Checks / Security Clearances"} />
    {:else}
      <H1 htxt={"Background Checks / Security Clearances"} eol={false} />
    {/if}
    <!-- <Heading htxt={"Background Checks / Security Clearances"} hlvl={"h1"} {accentcolor} {font} flovs={fc.hi ? fc.hi : fc.reg} /> -->
{/snippet}

{#snippet sec_content_c()}
    <InfoCard blocks={blocks} {accentcolor} htxtbox={htxtbox} />

    {#snippet htxtbox()}
        {#if mobileUIshown}
          <MH2 htxt={crd_c.name} icon={findicon(crd_c.meta.iconkey)} />
        {:else}
          <H2 htxt={crd_c.name} icon={findicon(crd_c.meta.iconkey)} eol={false} />
        {/if}
    {/snippet}

    {#snippet blocks()}

        <KVP keytxt={"Description"} valuetxt={crd_c.description} {accentcolor} bullet={"none"} sepchar={"-->"} />
    {/snippet}
{/snippet}


<style>
    /* Buttons side by side; they wrap onto separate lines when the card is too narrow */
    .btnrow {
        display: flex;
        flex-wrap: wrap;
        justify-content: flex-end;
        align-self: stretch;
        gap: 12px;
        padding-top: 12px;
    }
</style>
