<script lang="ts">
    import { asset } from '$app/paths';
    import { innerWidth } from 'svelte/reactivity/window';
    import type { CertificateInfoTemp } from '#lib/data';
    import type { AppPageCfgTemp, AppPageSidebarCfgTemp } from '#lib/config';
    import { CERTS_INFO } from '#lib/data';
    import { Viewpane } from '#lib/ui';
    import { CERTS_PAGECFG, CERT_TILE, setPage, ABOUT_PAGECFGS, FONTCFG_MULISH, findicon, AppConfig } from '#lib/config';
    import { Section, InfoBlock, KVP, MobileHeader, DesktopHeader, H1, H2, MH1, MH2 } from '#lib/components';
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

    let font = "Mulish";
    let fc = FONTCFG_MULISH;

  //~ Layer/Component Background Styles ~//
    // let framebg = $derived(`
    //     box-shadow: 6px 6px 20px 0 rgba(77, 77, 77, 0.20) inset, -6px -6px 20px 0 ${pageshadcolor}66 inset;
    //     background:
    //         linear-gradient(180deg, rgba(255, 255, 255, 0.00) 80%, #FFF 98%),
    //         linear-gradient(97deg, ${pagegradDark} 2.36%, ${pagegradLight} 84.47%);
    // `);
    // let canvasbg = $derived(`
    //     background: url(${CERT_TILE}) 0px 0px / 4% auto repeat;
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

    let certs: CertificateInfoTemp[] = CERTS_INFO;

    let crd_a: CertificateInfoTemp = certs[0];
    let crd_b: CertificateInfoTemp = certs[1];
    let crd_c: CertificateInfoTemp = certs[2];
    let crd_d: CertificateInfoTemp = certs[3];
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
    <InfoBlock blocks={blocks_a} {accentcolor} htxtbox={htxtbox_a} />
    <InfoBlock blocks={blocks_b} {accentcolor} htxtbox={htxtbox_b} />

    {#snippet htxtbox_a()}
        {#if mobileUIshown}
          <MH2 htxt={crd_a.name} icon={findicon(crd_a.meta.iconkey)} />
        {:else}
          <H2 htxt={crd_a.name} icon={findicon(crd_a.meta.iconkey)} eol={false} />
        {/if}
    {/snippet}

    {#snippet blocks_a()}
        <KVP keytxt={"Description"} valuetxt={crd_a.description} {accentcolor} />
    {/snippet}

    {#snippet htxtbox_b()}
        {#if mobileUIshown}
          <MH2 htxt={crd_b.name} icon={findicon(crd_b.meta.iconkey)} />
        {:else}
          <H2 htxt={crd_b.name} icon={findicon(crd_b.meta.iconkey)} eol={false} />
        {/if}
    {/snippet}

    {#snippet blocks_b()}
        <KVP keytxt={"Description"} valuetxt={crd_b.description} {accentcolor} />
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
    <InfoBlock blocks={blocks} {accentcolor} htxtbox={htxtbox} />

    {#snippet htxtbox()}
        {#if mobileUIshown}
          <MH2 htxt={crd_d.name} icon={findicon(crd_d.meta.iconkey)} />
        {:else}
          <H2 htxt={crd_d.name} icon={findicon(crd_d.meta.iconkey)} eol={false} />
        {/if}
    {/snippet}

    {#snippet blocks()}

        <KVP keytxt={"Description"} valuetxt={crd_d.description} {accentcolor} />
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
    <InfoBlock blocks={blocks} {accentcolor} htxtbox={htxtbox} />

    {#snippet htxtbox()}
        {#if mobileUIshown}
          <MH2 htxt={crd_c.name} icon={findicon(crd_c.meta.iconkey)} />
        {:else}
          <H2 htxt={crd_c.name} icon={findicon(crd_c.meta.iconkey)} eol={false} />
        {/if}
    {/snippet}

    {#snippet blocks()}

        <KVP keytxt={"Description"} valuetxt={crd_c.description} {accentcolor} />
    {/snippet}
{/snippet}


