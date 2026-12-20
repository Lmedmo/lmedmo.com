<script lang="ts">
    import type { TextBlockCfgTemp } from '#lib/config';
    import type { CharSymbolOpt } from '#lib/components';
    import { ArrowLong } from '#lib/components';
    import { to_txtstyle, FONTCFG_MULISH, AppState, themebodytxt } from "#lib/config";

    let { 
        keytxt = "",
        valuetxt = "",
        accentcolor = "#282828",
        sepchar = ":",
        sepcharcolor,
    }: { 
        keytxt: string;
        valuetxt: string;
        accentcolor: string;
        sepchar?: CharSymbolOpt;
        sepcharcolor?: string;
    } = $props();

    let txtcolor = $derived(themebodytxt(AppState.theme));

    let k: TextBlockCfgTemp = $derived({
        fontlvloptvals: FONTCFG_MULISH.bold,
        fontfam: FONTCFG_MULISH.fontfamily,
        polychromatic: false,
        color: txtcolor,
        fontstyle: "normal",
        txtalign: "left",
        shdwstyle: "none",
        fxstyle: "font-feature-settings: 'case' on, 'liga' off;"
    });

    let v: TextBlockCfgTemp = $derived({
        fontlvloptvals: FONTCFG_MULISH.reg,
        fontfam: FONTCFG_MULISH.fontfamily,
        polychromatic: false,
        color: txtcolor,
        fontstyle: "normal",
        txtalign: "left",
        shdwstyle: "none",
        fxstyle: "font-feature-settings: 'case' on, 'liga' off;"
    });

    let sepcolor = $derived(sepcharcolor ? sepcharcolor : accentcolor);

    let keytxtstyle = $derived(to_txtstyle(k));

    let valuetxtstyle = $derived(to_txtstyle(v));
</script>


<div class="kvp">
    <div class="key" style={keytxtstyle}>
        {keytxt}
      {#if sepchar === "-->" && keytxt !== ""}
        <div class="charbox">
            <ArrowLong direction={"right"} color={sepcolor} size={22} /> 
        </div>
      {/if}
    </div>

    <span class="value" style={valuetxtstyle}>{valuetxt}</span>
</div>


<style>
    .kvp {
        display: inline;
        box-sizing: border-box;
        align-items: flex-start;
        padding-left: 10px;
        align-self: stretch;
        word-spacing: normal;
        white-space: normal;
        line-height: normal;
    }
    .key {
        display: inline-flex;
        box-sizing: border-box;
        padding: 5px 2px 0 0;
        align-items: flex-start;
        word-spacing: normal;
        white-space: normal;
        line-height: normal;
        /* box-shadow: 1px 0.75px 2px 0 rgba(32, 32, 32, 0.20); */
    }
    .charbox {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
    }
    .value {
        display: inline;
        box-sizing: border-box;
        /* align-items: flex-start; ~ DISABLED not flex*/ 
        /* flex: 1 0 0;  ~ DISABLED not flex*/
        padding: 5px 0 0 2px;
        word-spacing: normal;
        white-space: normal;
        line-height: normal;
    }
</style>