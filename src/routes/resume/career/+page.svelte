<script lang="ts">
    import { asset } from '$app/paths';
    import type { JobTemp } from '#lib/data';
    import type { AppPageCfgTemp, AppPageSidebarCfgTemp } from '#lib/config';
    import { CAREER_INFO } from '#lib/data';
    import { Viewpane } from '#lib/ui';
    import { Section, PageHeader, DualTierHeading, InfoBlock, KVP, NestedKVP } from '#lib/components';
    import { CAREER_PAGECFG, CAREER_TILE, setPage, ABOUT_PAGECFGS } from '#lib/config';
    import type { AssetPath } from '$app/types';

    let pagecfg: AppPageCfgTemp = CAREER_PAGECFG;

    setPage(pagecfg);

    let tileimgpath = CAREER_TILE;
    let accentcolor = pagecfg.colors.main;
    let textcolor = pagecfg.colors.txtcolor;
    let headericon = pagecfg.iconset.std;
    let headericonsrc = $derived(asset(`${headericon.pack}/${headericon.key}.svg` as AssetPath));

    // let textcolor = `hsl(from ${accentcolor} h calc(s - 25) calc(l - 12))`;

    let resumepgs = ABOUT_PAGECFGS;
    let sidebarcfg: AppPageSidebarCfgTemp = {
        display: "left",
        options: resumepgs
    };

    let jobs: JobTemp[] = CAREER_INFO;

    let job_a = jobs[0];
    let job_b = jobs[1];
    let job_c = jobs[2];

    let a_loc = job_a.employer.location.city + ", " + job_a.employer.location.state;
    let b_loc = job_b.employer.location.city + ", " + job_b.employer.location.state;
    let c_loc = job_c.employer.location.city + ", " + job_c.employer.location.state;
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


<!--) Section A ------------------------------------------------------->
{#snippet sec_head_a()}
    <DualTierHeading mainhtxts={job_a.titles} subhtxt={job_a.employer.companyname} {accentcolor} iconkey={job_a.meta.iconkey} />
{/snippet}

{#snippet sec_content_a()}
    <InfoBlock blocks={blocks} {accentcolor} />

    {#snippet blocks()}
        <KVP accentcolor={textcolor} keytxt={"Tenure:"} valuetxt={`
            ${job_a.tenure.start} - ${job_a.tenure.is_current ? "Current" : job_a.tenure.end}
        `} />
        <KVP accentcolor={textcolor} keytxt={"Location:"} valuetxt={a_loc} />
        <KVP accentcolor={textcolor} keytxt={"Salary:"} valuetxt={job_a.salary} />
        <KVP accentcolor={textcolor} keytxt={"Duties:"} valuetxt={""} />
        {#each job_a.duties as duty}
            <NestedKVP sublvl={1} keytxt={duty.label} valuetxt={duty.description} accentcolor={textcolor} />
        {/each}
    {/snippet}
{/snippet}

<!--) Section B ------------------------------------------------------->
{#snippet sec_head_b()}
    <DualTierHeading mainhtxts={job_b.titles} subhtxt={job_b.employer.companyname} {accentcolor} iconkey={job_b.meta.iconkey} />
{/snippet}

{#snippet sec_content_b()}
    <InfoBlock blocks={blocks} {accentcolor} />

    {#snippet blocks()}
        <KVP accentcolor={textcolor} keytxt={"Tenure:"} valuetxt={`
            ${job_b.tenure.start} - ${job_b.tenure.is_current ? "Current" : job_b.tenure.end}
        `} />
        <KVP accentcolor={textcolor} keytxt={"Location:"} valuetxt={b_loc} />
        <KVP accentcolor={textcolor} keytxt={"Salary:"} valuetxt={job_b.salary} />
        <KVP accentcolor={textcolor} keytxt={"Duties:"} valuetxt={""} />
        {#each job_b.duties as duty}
            <NestedKVP sublvl={1} keytxt={duty.label} valuetxt={duty.description} accentcolor={textcolor} />
        {/each}
    {/snippet}
{/snippet}

<!--) Section C ------------------------------------------------------->
{#snippet sec_head_c()}
    <DualTierHeading mainhtxts={job_c.titles} subhtxt={job_c.employer.companyname} {accentcolor} iconkey={job_c.meta.iconkey} />
{/snippet}

{#snippet sec_content_c()}
    <InfoBlock blocks={blocks} {accentcolor} />

    {#snippet blocks()}
        <KVP accentcolor={textcolor} keytxt={"Tenure:"} valuetxt={`
            ${job_c.tenure.start} - ${job_c.tenure.is_current ? "Current" : job_c.tenure.end}
        `} />
        <KVP accentcolor={textcolor} keytxt={"Location:"} valuetxt={c_loc} />
        <KVP accentcolor={textcolor} keytxt={"Salary:"} valuetxt={job_c.salary} />
        <KVP accentcolor={textcolor} keytxt={"Duties:"} valuetxt={""} />
        {#each job_c.duties as duty}
            <NestedKVP sublvl={1} keytxt={duty.label} valuetxt={duty.description} accentcolor={textcolor} />
        {/each}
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
