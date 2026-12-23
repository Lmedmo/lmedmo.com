<script lang="ts">
    import { asset } from '$app/paths';
    import { innerWidth } from 'svelte/reactivity/window';
    import type { AssetPath } from '$app/types';
    import type { MainSkillsetTemp } from '#lib/data';
    import type { AppPageCfgTemp, AppPageSidebarCfgTemp } from '#lib/config';
    import type { PageTabTemp } from '#lib/ui';
    import { SKILLS_INFO } from '#lib/data';
    import { Viewpane, SectionTabs } from '#lib/ui';
    import { Section, InfoBlock, AsideBlock, TopicTag, BulletTxt, MobileHeader, DesktopHeader, H1, H3, MH1, MH3 } from '#lib/components';
    import { 
        SKILLS_PAGECFG, 
        SKILLS_TILE, 
        setPage, 
        findicon, 
        ABOUT_PAGECFGS, 
        FONTCFG_MULISH,

        AppConfig

    } from '#lib/config';

    let pagecfg: AppPageCfgTemp = SKILLS_PAGECFG;
    let sidebarcfg: AppPageSidebarCfgTemp = {
        display: "left",
        options: ABOUT_PAGECFGS,
        shown: false
    };

    setPage(pagecfg, sidebarcfg);

    let deskminwidth = AppConfig.desktopminwidth;
    let vfwidth: number = $derived(innerWidth.current ? innerWidth.current : deskminwidth);
    let mobileUIshown: boolean = $derived(vfwidth < deskminwidth);

    let tileimgpath = SKILLS_TILE;
    let accentcolor = pagecfg.colors.main;
    let headericon = pagecfg.iconset.std;
    let headericonsrc = $derived(asset(`${headericon.pack}/${headericon.key}.svg` as AssetPath));

    let font = "Mulish";
    let fc = FONTCFG_MULISH;


    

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
<Viewpane {header} {bodycontent} {pagecfg} {tileimgpath} {sidebarcfg} />

{#snippet header()}
  {#if mobileUIshown}
    <MobileHeader hdrtxt={pagecfg.name} imgpath={headericonsrc} />
  {:else}
    <DesktopHeader hdrtxt={pagecfg.name} imgpath={headericonsrc} />
  {/if}
{/snippet}


<!--& Canvas Contents -->
{#snippet bodycontent()}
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
{/snippet}



{#snippet sec_head_a()}
  {#if mobileUIshown}
    <MH1 htxt={sklset_a.name} />
  {:else}
    <H1 htxt={sklset_a.name} eol={false} />
  {/if}
  <!-- <Heading htxt={sklset_a.name} hlvl={"h1"} {accentcolor} {font} flovs={fc.hi ? fc.hi : fc.reg} /> -->
{/snippet}

{#snippet sec_content_a()}
    {#each sklset_a.skills as s}
        <InfoBlock {blocks} {accentcolor} {htxtbox} />

        {#snippet htxtbox()}
            <H3 htxt={s.name} icon={findicon(s.meta.iconkey)} eol={false} />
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



{#snippet sec_head_b()}
    {#if mobileUIshown}
        <MH1 htxt={sklset_b.name} />
    {:else}
        <H1 htxt={sklset_b.name} eol={false} />
    {/if}
    <!-- <Heading htxt={sklset_b.name} hlvl={"h1"} {accentcolor} {font} flovs={fc.hi ? fc.hi : fc.reg} /> -->
{/snippet}

{#snippet sec_content_b()}
    {#each sklset_b.skills as s}
        <InfoBlock {blocks} {accentcolor} {htxtbox} />

        {#snippet htxtbox()}
          {#if mobileUIshown}
            <MH3 htxt={s.name} icon={findicon(s.meta.iconkey)} />
          {:else}
            <H3 htxt={s.name} icon={findicon(s.meta.iconkey)} eol={false} />
          {/if}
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


{#snippet sec_head_c()}
    {#if mobileUIshown}
        <MH1 htxt={sklset_c.name} />
    {:else}
        <H1 htxt={sklset_c.name} eol={false} />
    {/if}
    <!-- <Heading htxt={sklset_c.name} hlvl={"h1"} {accentcolor} {font} flovs={fc.hi ? fc.hi : fc.reg} /> -->
{/snippet}

{#snippet sec_content_c()}
    {#each sklset_c.skills as s}
        <InfoBlock {blocks} {accentcolor} {htxtbox} />

        {#snippet htxtbox()}
          {#if mobileUIshown}
            <MH3 htxt={s.name} icon={findicon(s.meta.iconkey)} />
          {:else}
            <H3 htxt={s.name} icon={findicon(s.meta.iconkey)} eol={false} />
          {/if}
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


{#snippet sec_head_d()}
    {#if mobileUIshown}
        <MH1 htxt={sklset_d.name} />
    {:else}
        <H1 htxt={sklset_d.name} eol={false} />
    {/if}
    <!-- <Heading htxt={sklset_d.name} hlvl={"h1"} {accentcolor} {font} flovs={fc.hi ? fc.hi : fc.reg} /> -->
{/snippet}

{#snippet sec_content_d()}
    {#each sklset_d.skills as s}
        <InfoBlock {blocks} {accentcolor} {htxtbox} />

        {#snippet htxtbox()}
          {#if mobileUIshown}
            <MH3 htxt={s.name} icon={findicon(s.meta.iconkey)} />
          {:else}
            <H3 htxt={s.name} icon={findicon(s.meta.iconkey)} eol={false} />
          {/if}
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


{#snippet sec_head_e()}
    {#if mobileUIshown}
        <MH1 htxt={sklset_e.name} />
    {:else}
        <H1 htxt={sklset_e.name} eol={false} />
    {/if}
    <!-- <Heading htxt={sklset_e.name} hlvl={"h1"} {accentcolor} {font} flovs={fc.hi ? fc.hi : fc.reg} /> -->
{/snippet}

{#snippet sec_content_e()}
    {#each sklset_e.skills as s}
        <InfoBlock {blocks} {accentcolor} {htxtbox} />

        {#snippet htxtbox()}
          {#if mobileUIshown}
            <MH3 htxt={s.name} icon={findicon(s.meta.iconkey)} />
          {:else}
            <H3 htxt={s.name} icon={findicon(s.meta.iconkey)} eol={false} />
          {/if}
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


{#snippet sec_head_f()}
    {#if mobileUIshown}
        <MH1 htxt={sklset_f.name} />
    {:else}
        <H1 htxt={sklset_f.name} eol={false} />
    {/if}
    <!-- <Heading htxt={sklset_f.name} hlvl={"h1"} {accentcolor} {font} flovs={fc.hi ? fc.hi : fc.reg} /> -->
{/snippet}

{#snippet sec_content_f()}
    {#each sklset_f.skills as s}
        <InfoBlock {blocks} {accentcolor} {htxtbox} />

        {#snippet htxtbox()}
          {#if mobileUIshown}
            <MH3 htxt={s.name} icon={findicon(s.meta.iconkey)} />
          {:else}
            <H3 htxt={s.name} icon={findicon(s.meta.iconkey)} eol={false} />
          {/if}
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


{#snippet sec_head_g()}
    {#if mobileUIshown}
        <MH1 htxt={sklset_g.name} />
    {:else}
        <H1 htxt={sklset_g.name} eol={false} />
    {/if}
    <!-- <Heading htxt={sklset_g.name} hlvl={"h1"} {accentcolor} {font} flovs={fc.hi ? fc.hi : fc.reg} /> -->
{/snippet}

{#snippet sec_content_g()}
    {#each sklset_g.skills as s}
        <InfoBlock {blocks} {accentcolor} {htxtbox} />

        {#snippet htxtbox()}
          {#if mobileUIshown}
            <MH3 htxt={s.name} icon={findicon(s.meta.iconkey)} />
          {:else}
            <H3 htxt={s.name} icon={findicon(s.meta.iconkey)} eol={false} />
          {/if}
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


{#snippet sec_head_h()}
    {#if mobileUIshown}
        <MH1 htxt={sklset_h.name} />
    {:else}
        <H1 htxt={sklset_h.name} eol={false} />
    {/if}
    <!-- <Heading htxt={sklset_h.name} hlvl={"h1"} {accentcolor} {font} flovs={fc.hi ? fc.hi : fc.reg} /> -->
{/snippet}

{#snippet sec_content_h()}
    {#each sklset_h.skills as s}
        <InfoBlock {blocks} {accentcolor} {htxtbox} />

        {#snippet htxtbox()}
          {#if mobileUIshown}
            <MH3 htxt={s.name} icon={findicon(s.meta.iconkey)} />
          {:else}
            <H3 htxt={s.name} icon={findicon(s.meta.iconkey)} eol={false} />
          {/if}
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

