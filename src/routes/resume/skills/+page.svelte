<script lang="ts">
    import type { MainSkillsetTemp } from '$lib/data';
    import type { AppPageCfgTemp, AppPageSidebarCfgTemp } from '$lib/config';
    import { SKILLS_INFO } from '$lib/data';
    import { PageViewframe } from '$lib/ui';
    import { Section, PageHeader, InfoClusterBlock, NestedInfoBlock, AsideBlock, TopicTag, Heading, BulletTxt } from '$lib/components';
    import { SKILLS_PAGECFG, SKILLS_TILE, setPage, ABOUT_PAGECFGS, FONTCFG_MULISH } from '$lib/config';

    let pagecfg: AppPageCfgTemp = SKILLS_PAGECFG;

    setPage(pagecfg);

    let tileimgpath = SKILLS_TILE;
    let accentcolor = pagecfg.colors.main;
    let headericon = pagecfg.iconset.std;

    let font = "Mulish";
    let fc = FONTCFG_MULISH;
    // let flovs: TxtStyleDefTemp = fc.hi ? fc.hi : fc.reg;

    let resumepgs = ABOUT_PAGECFGS;
    let sidebarcfg: AppPageSidebarCfgTemp = {
        display: "left",
        options: resumepgs
    };

    let ss: MainSkillsetTemp[] = SKILLS_INFO;

    let sklset_a = ss[0]; // softdev
    let sklset_b = ss[1]; // dbadmin
    let sklset_c = ss[2]; // sysadmin
    let sklset_d = ss[3]; // networkadmin
    let sklset_e = ss[4]; // infosec
    let sklset_f = ss[5]; // projmgmt
    let sklset_g = ss[6]; // design
</script>


<!--$ Page Formatter -->
<PageViewframe {contents} {pagecfg} {tileimgpath} {sidebarcfg} />


<!--& Canvas Contents -->
{#snippet contents()}
    <PageHeader hdrtxt={pagecfg.name}
        pos={"left"}
        ord={"*:txt"}
        hasImg={true}
        imgpath={headericon.src}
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
        <Section content={sec_content_d} heading={sec_head_d} {accentcolor}
            showblockspan={true}
        />
        <Section content={sec_content_e} heading={sec_head_e} {accentcolor}
            showblockspan={true}
        />
        <Section content={sec_content_f} heading={sec_head_f} {accentcolor}
            showblockspan={true}
        />
        <Section content={sec_content_g} heading={sec_head_g} {accentcolor}
            showblockspan={true}
        />
    </div>
{/snippet}


<!--) Section A (Programming) --------------------------------------------------------------->
{#snippet sec_head_a()}
    <Heading htxt={sklset_a.name} hlvl={"h1"} {accentcolor} {font} flovs={fc.hi ? fc.hi : fc.reg} />
{/snippet}

{#snippet sec_content_a()}
  {#each sklset_a.subsets as sub}
    <InfoClusterBlock blocks={blocks} {accentcolor} htxtbox={subhtxtbox} />

    {#snippet subhtxtbox()}
        <Heading htxt={sub.name} hlvl={"h2"} {accentcolor} {font} flovs={fc.hii ? fc.hii : fc.reg}
            iconkey={sub.iconkey}
            showiconpane={true}
        />
    {/snippet}

    {#snippet blocks()}
      {#each sub.skills as skl}
        <NestedInfoBlock blocks={ssblocks} {accentcolor} htxtbox={subskillhtxtbox} />

        {#snippet subskillhtxtbox()}
            <Heading htxt={skl.name} hlvl={"h3"} {accentcolor} {font} flovs={fc.hiii ? fc.hiii : fc.reg}
                iconkey={skl.meta.iconkey}
                showiconpane={true}
            />
        {/snippet}

        {#snippet ssblocks()}
            <BulletTxt txt={skl.details} bullet={"deltaarrow"} bulletcolor={accentcolor} />

          {#if skl.meta.topickeys.length > 0}
            <AsideBlock blocks={tags} labeltxt={"Referenced Technology"} {accentcolor}
                labeliconkey={"info"}
            />
          {/if}

            {#snippet tags()}
              {#each skl.meta.topickeys as key}
                <TopicTag keyword={key} />
              {/each}
            {/snippet}
        {/snippet}
      {/each}
    {/snippet}
  {/each}
{/snippet}


<!--) Section B (Databases) ------------------------------------------------------------------>
{#snippet sec_head_b()}
    <Heading htxt={sklset_b.name} hlvl={"h1"} {accentcolor} {font} flovs={fc.hi ? fc.hi : fc.reg} />
{/snippet}

{#snippet sec_content_b()}
    <InfoClusterBlock blocks={blocks} {accentcolor} />

    {#snippet blocks()}
      {#each sklset_b.skills as s}
        <NestedInfoBlock blocks={blocks} {accentcolor} htxtbox={htxtbox} />

        {#snippet htxtbox()}
            <Heading htxt={s.name} hlvl={"h3"} {accentcolor} {font} flovs={fc.hiii ? fc.hiii : fc.reg}
                iconkey={s.meta.iconkey}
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

            {#snippet tags()}
              {#each s.meta.topickeys as key} <TopicTag keyword={key} /> {/each}
            {/snippet}
        {/snippet}
      {/each}
    {/snippet}
{/snippet}


<!--) Section C (SysAdmin) ------------------------------------------------------------------>
{#snippet sec_head_c()}
    <Heading htxt={sklset_c.name} hlvl={"h1"} {accentcolor} {font} flovs={fc.hi ? fc.hi : fc.reg} />
{/snippet}

{#snippet sec_content_c()}
    <InfoClusterBlock blocks={blocks} {accentcolor} />

    {#snippet blocks()}
      {#each sklset_c.skills as s}
        <NestedInfoBlock blocks={blocks} {accentcolor} htxtbox={htxtbox} />

        {#snippet htxtbox()}
            <Heading htxt={s.name} hlvl={"h3"} {accentcolor} {font} flovs={fc.hiii ? fc.hiii : fc.reg}
                iconkey={s.meta.iconkey}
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

            {#snippet tags()}
              {#each s.meta.topickeys as key} <TopicTag keyword={key} /> {/each}
            {/snippet}
        {/snippet}
      {/each}
    {/snippet}
{/snippet}


<!--) Section D (Network) ------------------------------------------------------------------>
{#snippet sec_head_d()}
    <Heading htxt={sklset_d.name} hlvl={"h1"} {accentcolor} {font} flovs={fc.hi ? fc.hi : fc.reg} />
{/snippet}

{#snippet sec_content_d()}
    <InfoClusterBlock blocks={blocks} {accentcolor} />

    {#snippet blocks()}
      {#each sklset_d.skills as s}
        <NestedInfoBlock blocks={blocks} {accentcolor} htxtbox={htxtbox} />

        {#snippet htxtbox()}
            <Heading htxt={s.name} hlvl={"h3"} {accentcolor} {font} flovs={fc.hiii ? fc.hiii : fc.reg}
                iconkey={s.meta.iconkey}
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

            {#snippet tags()}
              {#each s.meta.topickeys as key} <TopicTag keyword={key} /> {/each}
            {/snippet}
        {/snippet}
      {/each}
    {/snippet}
{/snippet}


<!--) Section E (InfoSec) ------------------------------------------------------------------>
{#snippet sec_head_e()}
    <Heading htxt={sklset_e.name} hlvl={"h1"} {accentcolor} {font} flovs={fc.hi ? fc.hi : fc.reg} />
{/snippet}

{#snippet sec_content_e()}
    <InfoClusterBlock blocks={blocks} {accentcolor} />

    {#snippet blocks()}
      {#each sklset_e.skills as s}
        <NestedInfoBlock blocks={blocks} {accentcolor} htxtbox={htxtbox} />

        {#snippet htxtbox()}
            <Heading htxt={s.name} hlvl={"h3"} {accentcolor} {font} flovs={fc.hiii ? fc.hiii : fc.reg}
                iconkey={s.meta.iconkey}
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

            {#snippet tags()}
              {#each s.meta.topickeys as key}<TopicTag keyword={key} />{/each}
            {/snippet}
        {/snippet}
      {/each}
    {/snippet}
{/snippet}


<!--) Section F (ProjMgmt) ---------------------------------------------------------------->
{#snippet sec_head_f()}
    <Heading htxt={sklset_f.name} hlvl={"h1"} {accentcolor} {font} flovs={fc.hi ? fc.hi : fc.reg} />
{/snippet}

{#snippet sec_content_f()}
    <InfoClusterBlock blocks={blocks} {accentcolor} />

    {#snippet blocks()}
      {#each sklset_f.skills as s}
        <NestedInfoBlock blocks={blocks} {accentcolor} htxtbox={htxtbox} />

        {#snippet htxtbox()}
            <Heading htxt={s.name} hlvl={"h3"} {accentcolor} {font} flovs={fc.hiii ? fc.hiii : fc.reg}
                iconkey={s.meta.iconkey}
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

            {#snippet tags()}
              {#each s.meta.topickeys as key}<TopicTag keyword={key} />{/each}
            {/snippet}
        {/snippet}
      {/each}
    {/snippet}
{/snippet}


<!--) Section G (Design) ------------------------------------------------------------------>
{#snippet sec_head_g()}
    <Heading htxt={sklset_g.name} hlvl={"h1"} {accentcolor} {font} flovs={fc.hi ? fc.hi : fc.reg} />
{/snippet}

{#snippet sec_content_g()}
    <InfoClusterBlock blocks={blocks} {accentcolor} />

    {#snippet blocks()}
        {#each sklset_g.skills as s}
            <NestedInfoBlock htxtbox={htxtbox} blocks={blocks} {accentcolor} />

            {#snippet htxtbox()}
                <Heading htxt={s.name} hlvl={"h3"} {accentcolor} {font} flovs={fc.hiii ? fc.hiii : fc.reg}
                    iconkey={s.meta.iconkey}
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

                {#snippet tags()}
                    {#each s.meta.topickeys as key}
                        <TopicTag keyword={key} />
                    {/each}
                {/snippet}
            {/snippet}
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
        /*justify-content: center;*/
        /*flex: 1 0 0;*/
    }
</style>
