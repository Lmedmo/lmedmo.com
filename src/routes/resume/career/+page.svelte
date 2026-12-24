<script lang="ts">
    import { asset } from '$app/paths';
    import { innerWidth } from 'svelte/reactivity/window';
    import type { JobTemp } from '#lib/data';
    import type { AppPageCfgTemp, AppPageSidebarCfgTemp } from '#lib/config';
    import { CAREER_INFO } from '#lib/data';
    import { Viewpane } from '#lib/ui';
    import { Section, DualTierHeading, InfoCard, KVP, MobileHeader, DesktopHeader } from '#lib/components';
    import { CAREER_PAGECFG, CAREER_TILE, setPage, ABOUT_PAGECFGS, AppConfig } from '#lib/config';
    import type { AssetPath } from '$app/types';

    let pagecfg: AppPageCfgTemp = CAREER_PAGECFG;
    let sidebarcfg: AppPageSidebarCfgTemp = {
        display: "left",
        options: ABOUT_PAGECFGS,
        shown: false
    };

    setPage(pagecfg, sidebarcfg);
    
    let deskminwidth = AppConfig.desktopminwidth;
    let vfwidth: number = $derived(innerWidth.current ? innerWidth.current : deskminwidth);
    let mobileUIshown: boolean = $derived(vfwidth < deskminwidth);

    let tileimgpath = CAREER_TILE;
    let accentcolor = pagecfg.colors.main;

    let headericon = pagecfg.iconset.std;
    let headericonsrc = $derived(asset(`${headericon.pack}/${headericon.key}.svg` as AssetPath));

    let jobs: JobTemp[] = CAREER_INFO;

    let job_a = jobs[0];
    let job_b = jobs[1];
    let job_c = jobs[2];

    let a_loc = job_a.employer.location.city + ", " + job_a.employer.location.state;
    let b_loc = job_b.employer.location.city + ", " + job_b.employer.location.state;
    let c_loc = job_c.employer.location.city + ", " + job_c.employer.location.state;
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


<!--) Section A ------------------------------------------------------->
{#snippet sec_head_a()}
    <DualTierHeading mainhtxts={job_a.titles} subhtxt={job_a.employer.companyname} {accentcolor} iconkey={job_a.meta.iconkey} />
{/snippet}

{#snippet sec_content_a()}
    <InfoCard blocks={blocks} {accentcolor} />

    {#snippet blocks()}
        <KVP {accentcolor} keytxt={"Tenure:"} valuetxt={`
            ${job_a.tenure.start} - ${job_a.tenure.is_current ? "Current" : job_a.tenure.end}
        `} />
        <KVP {accentcolor} keytxt={"Location:"} valuetxt={a_loc} />
        <KVP {accentcolor} keytxt={"Salary:"} valuetxt={job_a.salary} />
        <KVP {accentcolor} keytxt={"Duties:"} valuetxt={""} />
        {#each job_a.duties as duty}
            <KVP {accentcolor} keytxt={duty.label} valuetxt={duty.description} bullet={"deltaarrow"} indentlvl={1} sepchar={"-->"} />
        {/each}
    {/snippet}
{/snippet}

<!--) Section B ------------------------------------------------------->
{#snippet sec_head_b()}
    <DualTierHeading mainhtxts={job_b.titles} subhtxt={job_b.employer.companyname} {accentcolor} iconkey={job_b.meta.iconkey} />
{/snippet}

{#snippet sec_content_b()}
    <InfoCard blocks={blocks} {accentcolor} />

    {#snippet blocks()}
        <KVP {accentcolor} keytxt={"Tenure:"} valuetxt={`
            ${job_b.tenure.start} - ${job_b.tenure.is_current ? "Current" : job_b.tenure.end}
        `} />
        <KVP {accentcolor} keytxt={"Location:"} valuetxt={b_loc} />
        <KVP {accentcolor} keytxt={"Salary:"} valuetxt={job_b.salary} />
        <KVP {accentcolor} keytxt={"Duties:"} valuetxt={""} />
        {#each job_b.duties as duty}
            <KVP {accentcolor} keytxt={duty.label} valuetxt={duty.description} bullet={"deltaarrow"} indentlvl={1} sepchar={"-->"} />
        {/each}
    {/snippet}
{/snippet}

<!--) Section C ------------------------------------------------------->
{#snippet sec_head_c()}
    <DualTierHeading mainhtxts={job_c.titles} subhtxt={job_c.employer.companyname} {accentcolor} iconkey={job_c.meta.iconkey} />
{/snippet}

{#snippet sec_content_c()}
    <InfoCard blocks={blocks} {accentcolor} />

    {#snippet blocks()}
        <KVP {accentcolor} keytxt={"Tenure:"} valuetxt={`
            ${job_c.tenure.start} - ${job_c.tenure.is_current ? "Current" : job_c.tenure.end}
        `} />
        <KVP {accentcolor} keytxt={"Location:"} valuetxt={c_loc} />
        <KVP {accentcolor} keytxt={"Salary:"} valuetxt={job_c.salary} />
        <KVP {accentcolor} keytxt={"Duties:"} valuetxt={""} />
        {#each job_c.duties as duty}
            <KVP {accentcolor} keytxt={duty.label} valuetxt={duty.description} bullet={"deltaarrow"} indentlvl={1} sepchar={"-->"} />
        {/each}
    {/snippet}
{/snippet}

