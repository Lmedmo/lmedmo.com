<script lang="ts">
    import { asset } from '$app/paths';
    import type { AssetPath } from '$app/types';
    import type { MainSkillsetTemp } from '#lib/data';
    import type { AppPageCfgTemp, AppPageSidebarCfgTemp } from '#lib/config';
    import type { PageTabTemp } from '#lib/ui';
    import { SKILLS_INFO } from '#lib/data';
    import { Viewpane, SectionTabs } from '#lib/ui';
    import { Section, PageHeader, InfoBlock, AsideBlock, TopicTag, Heading, BulletTxt } from '#lib/components';
    import { 
        SKILLS_PAGECFG, 
        SKILLS_TILE, 
        setPage, 
        findicon, 
        ABOUT_PAGECFGS, 
        FONTCFG_MULISH
    } from '#lib/config';

    let pagecfg: AppPageCfgTemp = SKILLS_PAGECFG;

    setPage(pagecfg);

    let tileimgpath = SKILLS_TILE;
    let accentcolor = pagecfg.colors.main;
    let headericon = pagecfg.iconset.std;
    let headericonsrc = $derived(asset(`${headericon.pack}/${headericon.key}.svg` as AssetPath));

    let font = "Mulish";
    let fc = FONTCFG_MULISH;

    let resumepgs = ABOUT_PAGECFGS;
    let sidebarcfg: AppPageSidebarCfgTemp = {
        display: "left",
        options: resumepgs
    };

    let ss: MainSkillsetTemp[] = SKILLS_INFO;

    const tabs: PageTabTemp[] = [];
    SKILLS_INFO.forEach((s) => {
        tabs.push({
            label: s.tabname,
            icon: s.icon
        });
    });

    let sklset_a = ss[0]; // business
    let sklset_b = ss[1]; // design
    let sklset_c = ss[2]; // softdev
    let sklset_d = ss[3]; // aiengr
    let sklset_e = ss[4]; // dbadmin
    let sklset_f = ss[5]; // sysadmin
    let sklset_g = ss[6]; // networkadmin
    let sklset_h = ss[7]; // infosec

    let activetab: string = $state(tabs[0].label);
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
        <SectionTabs {tabs} bind:selected={activetab} />

        {#if activetab === 'Business'}
            <Section content={sec_content_a} heading={sec_head_a} {accentcolor}
                showblockspan={true}
            />
        {/if}
        {#if activetab === 'Design'}
            <Section content={sec_content_b} heading={sec_head_b} {accentcolor}
                showblockspan={true}
            />
        {/if}
        {#if activetab === 'Software'}
            <Section content={sec_content_c} heading={sec_head_c} {accentcolor}
                showblockspan={true}
            />
        {/if}
        {#if activetab === 'AI'}
            <Section content={sec_content_d} heading={sec_head_d} {accentcolor}
                showblockspan={true}
            />
        {/if}
        {#if activetab === 'Databases'}
            <Section content={sec_content_e} heading={sec_head_e} {accentcolor}
                showblockspan={true}
            />
        {/if}
        {#if activetab === 'Systems'}
            <Section content={sec_content_f} heading={sec_head_f} {accentcolor}
                showblockspan={true}
            />
        {/if}
        {#if activetab === 'Network'}
            <Section content={sec_content_g} heading={sec_head_g} {accentcolor}
                showblockspan={true}
            />
        {/if}
        {#if activetab === 'Security'}
            <Section content={sec_content_h} heading={sec_head_h} {accentcolor}
                showblockspan={true}
            />
        {/if}
    </div>
{/snippet}


<!--) Section A (Programming) --------------------------------------------------------------->
{#snippet sec_head_a()}
    <Heading htxt={sklset_a.name} hlvl={"h1"} {accentcolor} {font} flovs={fc.hi ? fc.hi : fc.reg} />
{/snippet}

{#snippet sec_content_a()}
    {#each sklset_a.skills as s}
        <InfoBlock {blocks} {accentcolor} {htxtbox} />

        {#snippet htxtbox()}
            <Heading htxt={s.name} hlvl={"h3"} {accentcolor} {font} flovs={fc.hiii ? fc.hiii : fc.reg}
                icon={findicon(s.meta.iconkey)}
                showiconpane={true}
            />
        {/snippet}

        {#snippet blocks()}
            <BulletTxt txt={s.details} bullet={"deltaarrow"} bulletcolor={accentcolor} />

            {#if s.meta.topickeys.length > 0}
                <AsideBlock blocks={tags} labeltxt={"Referenced Technology"} {accentcolor}
                    labeliconkey={"info"}
                />
            {/if}
        {/snippet}

        {#snippet tags()}
            {#each s.meta.topickeys as key}<TopicTag keyword={key} />{/each}
        {/snippet}
    {/each}
{/snippet}



<!--) Section B (Databases) ------------------------------------------------------------------>
{#snippet sec_head_b()}
    <Heading htxt={sklset_b.name} hlvl={"h1"} {accentcolor} {font} flovs={fc.hi ? fc.hi : fc.reg} />
{/snippet}

{#snippet sec_content_b()}
    {#each sklset_b.skills as s}
        <InfoBlock {blocks} {accentcolor} {htxtbox} />

        {#snippet htxtbox()}
            <Heading htxt={s.name} hlvl={"h3"} {accentcolor} {font} flovs={fc.hiii ? fc.hiii : fc.reg}
                icon={findicon(s.meta.iconkey)}
                showiconpane={true}
            />
        {/snippet}

        {#snippet blocks()}
            <BulletTxt txt={s.details} bullet={"deltaarrow"} bulletcolor={accentcolor} />

            {#if s.meta.topickeys.length > 0}
                <AsideBlock blocks={tags} labeltxt={"Referenced Technology"} {accentcolor}
                    labeliconkey={"info"}
                />
            {/if}
        {/snippet}

        {#snippet tags()}
            {#each s.meta.topickeys as key}<TopicTag keyword={key} />{/each}
        {/snippet}
    {/each}
{/snippet}


<!--) Section C (SysAdmin) ------------------------------------------------------------------>
{#snippet sec_head_c()}
    <Heading htxt={sklset_c.name} hlvl={"h1"} {accentcolor} {font} flovs={fc.hi ? fc.hi : fc.reg} />
{/snippet}

{#snippet sec_content_c()}
    {#each sklset_c.skills as s}
        <InfoBlock {blocks} {accentcolor} {htxtbox} />

        {#snippet htxtbox()}
            <Heading htxt={s.name} hlvl={"h3"} {accentcolor} {font} flovs={fc.hiii ? fc.hiii : fc.reg}
                icon={findicon(s.meta.iconkey)}
                showiconpane={true}
            />
        {/snippet}

        {#snippet blocks()}
            <BulletTxt txt={s.details} bullet={"deltaarrow"} bulletcolor={accentcolor} />

            {#if s.meta.topickeys.length > 0}
                <AsideBlock blocks={tags} labeltxt={"Referenced Technology"} {accentcolor}
                    labeliconkey={"info"}
                />
            {/if}
        {/snippet}

        {#snippet tags()}
            {#each s.meta.topickeys as key}<TopicTag keyword={key} />{/each}
        {/snippet}
    {/each}
{/snippet}


<!--) Section D (Network) ------------------------------------------------------------------>
{#snippet sec_head_d()}
    <Heading htxt={sklset_d.name} hlvl={"h1"} {accentcolor} {font} flovs={fc.hi ? fc.hi : fc.reg} />
{/snippet}

{#snippet sec_content_d()}
    {#each sklset_d.skills as s}
        <InfoBlock {blocks} {accentcolor} {htxtbox} />

        {#snippet htxtbox()}
            <Heading htxt={s.name} hlvl={"h3"} {accentcolor} {font} flovs={fc.hiii ? fc.hiii : fc.reg}
                icon={findicon(s.meta.iconkey)}
                showiconpane={true}
            />
        {/snippet}

        {#snippet blocks()}
            <BulletTxt txt={s.details} bullet={"deltaarrow"} bulletcolor={accentcolor} />

            {#if s.meta.topickeys.length > 0}
                <AsideBlock blocks={tags} labeltxt={"Referenced Technology"} {accentcolor}
                    labeliconkey={"info"}
                />
            {/if}
        {/snippet}

        {#snippet tags()}
            {#each s.meta.topickeys as key}<TopicTag keyword={key} />{/each}
        {/snippet}
    {/each}
{/snippet}


<!--) Section E (InfoSec) ------------------------------------------------------------------>
{#snippet sec_head_e()}
    <Heading htxt={sklset_e.name} hlvl={"h1"} {accentcolor} {font} flovs={fc.hi ? fc.hi : fc.reg} />
{/snippet}

{#snippet sec_content_e()}
    {#each sklset_e.skills as s}
        <InfoBlock {blocks} {accentcolor} {htxtbox} />

        {#snippet htxtbox()}
            <Heading htxt={s.name} hlvl={"h3"} {accentcolor} {font} flovs={fc.hiii ? fc.hiii : fc.reg}
                icon={findicon(s.meta.iconkey)}
                showiconpane={true}
            />
        {/snippet}

        {#snippet blocks()}
            <BulletTxt txt={s.details} bullet={"deltaarrow"} bulletcolor={accentcolor} />

            {#if s.meta.topickeys.length > 0}
                <AsideBlock blocks={tags} labeltxt={"Referenced Technology"} {accentcolor}
                    labeliconkey={"info"}
                />
            {/if}
        {/snippet}

        {#snippet tags()}
            {#each s.meta.topickeys as key}<TopicTag keyword={key} />{/each}
        {/snippet}
    {/each}
{/snippet}


<!--) Section F (ProjMgmt) ---------------------------------------------------------------->
{#snippet sec_head_f()}
    <Heading htxt={sklset_f.name} hlvl={"h1"} {accentcolor} {font} flovs={fc.hi ? fc.hi : fc.reg} />
{/snippet}

{#snippet sec_content_f()}
    {#each sklset_f.skills as s}
        <InfoBlock {blocks} {accentcolor} {htxtbox} />

        {#snippet htxtbox()}
            <Heading htxt={s.name} hlvl={"h3"} {accentcolor} {font} flovs={fc.hiii ? fc.hiii : fc.reg}
                icon={findicon(s.meta.iconkey)}
                showiconpane={true}
            />
        {/snippet}

        {#snippet blocks()}
            <BulletTxt txt={s.details} bullet={"deltaarrow"} bulletcolor={accentcolor} />

            {#if s.meta.topickeys.length > 0}
                <AsideBlock blocks={tags} labeltxt={"Referenced Technology"} {accentcolor}
                    labeliconkey={"info"}
                />
            {/if}
        {/snippet}

        {#snippet tags()}
            {#each s.meta.topickeys as key}<TopicTag keyword={key} />{/each}
        {/snippet}
    {/each}
{/snippet}


<!--) Section G (Design) ------------------------------------------------------------------>
{#snippet sec_head_g()}
    <Heading htxt={sklset_g.name} hlvl={"h1"} {accentcolor} {font} flovs={fc.hi ? fc.hi : fc.reg} />
{/snippet}

{#snippet sec_content_g()}
    {#each sklset_g.skills as s}
        <InfoBlock {blocks} {accentcolor} {htxtbox} />

        {#snippet htxtbox()}
            <Heading htxt={s.name} hlvl={"h3"} {accentcolor} {font} flovs={fc.hiii ? fc.hiii : fc.reg}
                icon={findicon(s.meta.iconkey)}
                showiconpane={true}
            />
        {/snippet}

        {#snippet blocks()}
            <BulletTxt txt={s.details} bullet={"deltaarrow"} bulletcolor={accentcolor} />

            {#if s.meta.topickeys.length > 0}
                <AsideBlock blocks={tags} labeltxt={"Referenced Technology"} {accentcolor}
                    labeliconkey={"info"}
                />
            {/if}
        {/snippet}

        {#snippet tags()}
            {#each s.meta.topickeys as key}<TopicTag keyword={key} />{/each}
        {/snippet}
    {/each}
{/snippet}


<!--) Section G (Design) ------------------------------------------------------------------>
{#snippet sec_head_h()}
    <Heading htxt={sklset_h.name} hlvl={"h1"} {accentcolor} {font} flovs={fc.hi ? fc.hi : fc.reg} />
{/snippet}

{#snippet sec_content_h()}
    {#each sklset_h.skills as s}
        <InfoBlock {blocks} {accentcolor} {htxtbox} />

        {#snippet htxtbox()}
            <Heading htxt={s.name} hlvl={"h3"} {accentcolor} {font} flovs={fc.hiii ? fc.hiii : fc.reg}
                icon={findicon(s.meta.iconkey)}
                showiconpane={true}
            />
        {/snippet}

        {#snippet blocks()}
            <BulletTxt txt={s.details} bullet={"deltaarrow"} bulletcolor={accentcolor} />

            {#if s.meta.topickeys.length > 0}
                <AsideBlock blocks={tags} labeltxt={"Referenced Technology"} {accentcolor}
                    labeliconkey={"info"}
                />
            {/if}
        {/snippet}

        {#snippet tags()}
            {#each s.meta.topickeys as key}<TopicTag keyword={key} />{/each}
        {/snippet}
    {/each}
{/snippet}


<style>
    .bodyBox {
        display: flex;
        /*min-width: 372px;*/
        padding-bottom: 80px;
        flex-direction: column;
        align-items: center;
        align-self: stretch;
        /*justify-content: center;*/
        /*flex: 1 0 0;*/
    }
</style>
