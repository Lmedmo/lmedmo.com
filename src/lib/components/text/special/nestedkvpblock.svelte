<!-- "Key -> value" below another item: turn arrow, italic key and value (18px, mobile 17px) -->
<script lang="ts">
    import type { TextBlockCfgTemp, TxtStyleDefTemp } from '#lib/config';
    import type { CvSpan } from '#lib/data/cv/types.ts';
    import { FONTCFG_MULISH, AppState, ismobile, themebodytxt } from "#lib/config";
    import { ArrowTurn, ArrowVec, Inline, Txt } from '#lib/components';

    let { 
        sublvl = 0,
        keytxt = "",
        valuetxt = "",
        accentcolor = "#AAAAAA"
    }: { 
        sublvl: number;
        keytxt: string;
        valuetxt: string | CvSpan[];
        accentcolor: string;
    } = $props();

    let txtstylecfg: TextBlockCfgTemp = $derived({
        fontlvloptvals: { ...FONTCFG_MULISH.reg, letspace: 0.36 } as TxtStyleDefTemp,
        fontfam: FONTCFG_MULISH.fontfamily,
        color: themebodytxt(AppState.theme),
        fxstyle: "font-feature-settings: 'case' on, 'liga' off;"
    });

    // A little lighter than the KVP key, so not Txt's `bold`
    let keycfg: TextBlockCfgTemp = $derived({
        ...txtstylecfg,
        fontlvloptvals: { ...FONTCFG_MULISH.bold, wght: 730 } as TxtStyleDefTemp
    });

    // The value is always italic. Inline code stays upright.
    let spans: CvSpan[] = $derived(
        (typeof valuetxt === "string" ? [{ text: valuetxt }] as CvSpan[] : valuetxt)
            .map((s) => s.code ? s : { ...s, italic: true })
    );

    let arrowsize = $derived(ismobile() ? 20 : 22);

    let padleft = $derived(`${10 + (sublvl > 1 ? sublvl * 26 : 0)}px`);
</script>


<div class="nestedkvp" style:padding-left={padleft}>
    <div class="turnbox"><ArrowTurn orientation="s2e" accentcolor={accentcolor} size={arrowsize} /></div>

    <div class="txtbox">
      {#if keytxt !== ""}
        <Txt txt={keytxt.trim()} txtstylecfg={keycfg} italic />
        <span class="charbox"><ArrowVec kind="full" points="right" showFx={false} color={accentcolor} size={arrowsize} /></span>
      {/if}
        <Inline txt={spans} {txtstylecfg} />
    </div>
</div>


<style>
    .nestedkvp {
        display: flex;
        box-sizing: border-box;
        padding-right: 7px;
        align-items: flex-start;
        align-self: stretch;
    }
    .turnbox { flex-shrink: 0; }
    .txtbox {
        min-width: 0;
        padding: 2px 0 0 2px;
    }
    .charbox {
        display: inline-flex;
        position: relative;
        top: -2px; /* centers this arrow's artwork on the text */
        vertical-align: middle;
    }
</style>
