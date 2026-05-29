<script lang="ts">
    import type { MainSkillsetTemp } from '$lib/data';
    import type { AppPageCfgTemp, AppPageSidebarCfgTemp } from '$lib/config';
    import { SKILLS_INFO } from '$lib/data';
    import { PageViewframe } from '$lib/ui';
    import { Section, PageHeader, InfoClusterBlock, NestedInfoBlock, AsideBlock, TopicTag, Heading, BulletTxt } from '$lib/components';
    import { SKILLS_PAGECFG, SKILLS_TILE, setPage, ABOUT_PAGECFGS, NODEGRID_TILEPATH } from '$lib/config';

    let pagecfg: AppPageCfgTemp = SKILLS_PAGECFG;

    setPage(pagecfg);

    let tileimgpath = SKILLS_TILE;
    let accentcolor = pagecfg.colors.main;
    let textcolor = pagecfg.colors.txtcolor;
    let headericon = pagecfg.iconset.std;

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
    //     background: url(${SKILLS_TILE}) 0px 0px / 4% auto repeat;
    //     backdrop-filter: blur(32.5px);
    // `);
    // let hdr_bg = $derived(`background: linear-gradient(180deg, #ffffff00 0%, #FFF 65%);`);
    // let body_bg = $derived(`
    //     background:
    //         url(${NODEGRID_TILEPATH}) 0px 0px / 2% auto repeat,
    //         linear-gradient(180deg, #FFF 0%, #fffffff5 30%, #fffffff5 60%, #FFF 100%);
    //     background-blend-mode: plus-lighter, normal;
    // `);

    let ss: MainSkillsetTemp[] = SKILLS_INFO;

    let sklset_a = ss[0];
    let sklset_b = ss[1];
    let sklset_c = ss[2];
    let sklset_d = ss[3];
    let sklset_e = ss[4];
    let sklset_f = ss[5];
    let sklset_g = ss[6];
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
    <Heading htxt={sklset_a.name} lvl={"h1"} {accentcolor} />
{/snippet}

{#snippet sec_content_a()}
  {#each sklset_a.subsets as sub}
    <InfoClusterBlock blocks={blocks} {accentcolor} htxtbox={subhtxtbox} />

    {#snippet subhtxtbox()}
        <Heading htxt={sub.name} lvl={"h2"} {accentcolor}
            iconkey={sub.iconkey}
            showiconpane={true}
        />
    {/snippet}

    {#snippet blocks()}
      {#each sub.skills as skl}
        <NestedInfoBlock blocks={ssblocks} {accentcolor} htxtbox={subskillhtxtbox} />

        {#snippet subskillhtxtbox()}
            <Heading htxt={skl.name} lvl={"h3"} {accentcolor}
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
    <Heading htxt={sklset_b.name} lvl={"h1"} {accentcolor} />
{/snippet}

{#snippet sec_content_b()}
    <InfoClusterBlock blocks={blocks} {accentcolor} />

    {#snippet blocks()}
      {#each sklset_b.skills as s}
        <NestedInfoBlock blocks={blocks} {accentcolor} htxtbox={htxtbox} />

        {#snippet htxtbox()}
            <Heading htxt={s.name} lvl={"h3"} {accentcolor}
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
    <Heading htxt={sklset_c.name} lvl={"h1"} {accentcolor} />
{/snippet}

{#snippet sec_content_c()}
    <InfoClusterBlock blocks={blocks} {accentcolor} />

    {#snippet blocks()}
      {#each sklset_c.skills as s}
        <NestedInfoBlock blocks={blocks} {accentcolor} htxtbox={htxtbox} />

        {#snippet htxtbox()}
            <Heading htxt={s.name} lvl={"h3"} {accentcolor}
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
    <Heading htxt={sklset_d.name} lvl={"h1"} {accentcolor} />
{/snippet}

{#snippet sec_content_d()}
    <InfoClusterBlock blocks={blocks} {accentcolor} />

    {#snippet blocks()}
      {#each sklset_d.skills as s}
        <NestedInfoBlock blocks={blocks} {accentcolor} htxtbox={htxtbox} />

        {#snippet htxtbox()}
            <Heading htxt={s.name} lvl={"h3"} {accentcolor}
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
    <Heading htxt={sklset_e.name} lvl={"h1"} {accentcolor} />
{/snippet}

{#snippet sec_content_e()}
    <InfoClusterBlock blocks={blocks} {accentcolor} />

    {#snippet blocks()}
      {#each sklset_e.skills as s}
        <NestedInfoBlock blocks={blocks} {accentcolor} htxtbox={htxtbox} />

        {#snippet htxtbox()}
            <Heading htxt={s.name} lvl={"h3"} {accentcolor}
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
    <Heading htxt={sklset_f.name} lvl={"h1"} {accentcolor} />
{/snippet}

{#snippet sec_content_f()}
    <InfoClusterBlock blocks={blocks} {accentcolor} />

    {#snippet blocks()}
      {#each sklset_f.skills as s}
        <NestedInfoBlock blocks={blocks} {accentcolor} htxtbox={htxtbox} />

        {#snippet htxtbox()}
            <Heading htxt={s.name} lvl={"h3"} {accentcolor}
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
    <Heading htxt={sklset_g.name} lvl={"h1"} {accentcolor} />
{/snippet}

{#snippet sec_content_g()}
    
    <InfoClusterBlock blocks={blocks} {accentcolor} />
    <!-- <InfoBlock blocks={blocks} {accentcolor} /> -->

    {#snippet blocks()}
        {#each sklset_g.skills as s}
            <NestedInfoBlock htxtbox={htxtbox} blocks={blocks} {accentcolor} />
    
            {#snippet htxtbox()}
                <Heading htxt={s.name} lvl={"h3"} {accentcolor}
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



<style>
    .bodyBox {
        display: flex;
        min-width: 372px;
        padding-bottom: 40px;
        flex-direction: column;
        align-items: center;
        align-self: stretch;
        justify-content: center;
        flex: 1 0 0;
    }
</style>