<script lang="ts">
    import type { TextBlockCfgTemp } from '#lib/config';
    import type { CharSymbolOpt } from '#lib/components';
    import { ArrowLong, DeltaArrow, Doughnut } from '#lib/components';
    import { to_txtstyle, FONTCFG_MULISH, AppState, themebodytxt } from "#lib/config";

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
        valuetxt: string;
        accentcolor: string;
        sepchar?: CharSymbolOpt;
        sepcharcolor?: string;
        bullet?: "deltaarrow" | "doughnut" | "none";
        indentlvl?: number;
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

    let bulletcfg = $derived(bullet ? bullet : "none");

    let sepcolor = $derived(sepcharcolor ? sepcharcolor : accentcolor);

    let keytxtstyle = $derived(to_txtstyle(k));

    let valuetxtstyle = $derived(to_txtstyle(v));

    function calc_sublvlpad() {
        let pad = 5 + ((indentlvl) * 15);

        return `padding-left: ${pad}px; padding-right: 7px;`;
    }
</script>


<div class="kvp" style={calc_sublvlpad()}>
    {#if bulletcfg !== "none"}
        <div class="bulletbox">
          {#if bulletcfg === "deltaarrow"}
            <DeltaArrow color={sepcolor} />
          {:else if bulletcfg === "doughnut"}
            <Doughnut color={sepcolor} />
          {/if}
        </div>
    {/if}

    <div class="txtbox">
        <div class="keybox" style={keytxtstyle}>
            <div class="key">
                {keytxt}
            </div>
    
          {#if sepchar === "-->" && keytxt !== ""}
            <div class="charbox">
                <ArrowLong direction={"right"} color={sepcolor} size={22} /> 
            </div>
          {/if}
        </div>
    
        <span class="value" style={valuetxtstyle}>{valuetxt}</span>
    </div>
</div>


<style>
    .kvp {
        display: flex;
        box-sizing: border-box;
        padding-top: 4px; /* breathing room above each KVP; left/right padding is set inline by indent level */
        align-items: flex-start;
        /* padding-left: 10px; */
        align-self: stretch;
        word-spacing: normal;
        white-space: normal;
        line-height: normal;
        gap: 1px;
    }
    .bulletbox {
        display: inline-flex;
        justify-content: center;
        align-items: flex-start;
        padding-top: 2px;
        padding-right: 0px;
        /* align-self: stretch; */
    }
    .txtbox {
        display: inline;
        box-sizing: border-box;
        align-items: flex-start;
        align-self: stretch;
        word-spacing: normal;
        white-space: normal;
        line-height: normal;
        gap: 4px;
        padding-left: 2px;
    }
    .keybox {
        display: inline-flex;
        box-sizing: border-box;
        align-items: flex-start;
        word-spacing: normal;
        white-space: normal;
        line-height: normal;
        padding: 0px;
    }
    .key {
        display: inline-flex;
        box-sizing: border-box;
        align-items: flex-start;
        word-spacing: normal;
        white-space: normal;
        line-height: normal;
        padding-left: 0px;
        /* padding: 5px 2px 0 0; */
        /* box-shadow: 1px 0.75px 2px 0 rgba(32, 32, 32, 0.20); */
    }
    .charbox {
        display: inline-flex;
        padding-top: 2px;
        justify-content: center;
        padding-left: 3px;
        align-items: flex-start;
        /* flex-direction: column; */
    }
    .value {
        display: inline;
        box-sizing: border-box;
        align-items: flex-start;
        padding: 0px;
        word-spacing: normal;
        white-space: normal;
        line-height: normal;
        /* align-items: flex-start; ~ DISABLED not flex*/ 
        /* flex: 1 0 0;  ~ DISABLED not flex*/
        /* padding: 5px 0 0 2px; */
    }
</style>