<!-- "Key: value": bold key, then the value (18px, mobile 17px). The key brings its own colon;
     an arrow can follow it instead (see sepchar). -->
<script lang="ts">
    import type { TextBlockCfgTemp } from '#lib/config';
    import type { CharSymbolOpt } from '#lib/components';
    import type { CvSpan } from '#lib/data/cv/types.ts';
    import { ArrowLong, DeltaArrow, Doughnut, Inline, Txt } from '#lib/components';
    import { FONTCFG_MULISH, AppState, ismobile, themebodytxt } from "#lib/config";

    let { 
        keytxt = "",
        valuetxt = "",
        accentcolor = "#282828",
        sepchar = ":",
        sepcharcolor,
        bullet = "none",
        indentlvl = 0
    }: { 
        keytxt: string;
        valuetxt: string | CvSpan[];
        accentcolor: string;
        sepchar?: CharSymbolOpt;    // "-->" shows an arrow after the key
        sepcharcolor?: string;      // arrow and bullet; accentcolor if not given
        bullet?: "deltaarrow" | "doughnut" | "none";
        indentlvl?: number;
    } = $props();

    let txtstylecfg: TextBlockCfgTemp = $derived({
        fontlvloptvals: FONTCFG_MULISH.reg,
        fontfam: FONTCFG_MULISH.fontfamily,
        color: themebodytxt(AppState.theme),
        fxstyle: "font-feature-settings: 'case' on, 'liga' off;"
    });

    let keycfg: TextBlockCfgTemp = $derived({ ...txtstylecfg, fontlvloptvals: FONTCFG_MULISH.bold });

    let sepcolor = $derived(sepcharcolor ?? accentcolor);
    let bulletsize = $derived(ismobile() ? 18 : 20);
    let arrowsize = $derived(ismobile() ? 20 : 22);
    let Bullet = $derived(bullet === "doughnut" ? Doughnut : DeltaArrow);

    let padleft = $derived(`${5 + indentlvl * 15}px`);
</script>


<div class="kvp" style:padding-left={padleft}>
    {#if bullet !== "none"}
        <div class="bulletbox"><Bullet color={sepcolor} size={bulletsize} /></div>
    {/if}

    <div class="txtbox">
      {#if keytxt !== ""}
        <Txt txt={keytxt.trim()} txtstylecfg={keycfg} />
        {#if sepchar === "-->"}
            <span class="charbox"><ArrowLong direction={"right"} color={sepcolor} size={arrowsize} /></span>
        {/if}
      {/if}
        <Inline txt={valuetxt} {txtstylecfg} />
    </div>
</div>


<style>
    .kvp {
        display: flex;
        box-sizing: border-box;
        padding-top: 4px; /* breathing room above each KVP; left padding is set inline by indent level */
        padding-right: 7px;
        align-items: flex-start;
        align-self: stretch;
        gap: 1px;
    }
    .bulletbox {
        display: flex;
        flex-shrink: 0;
        padding-top: 2px;
    }
    .txtbox {
        min-width: 0;
        padding-left: 2px;
    }
    .charbox {
        display: inline-flex;
        vertical-align: middle;
    }
</style>
