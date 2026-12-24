<script lang="ts">
    import type { TextBlockCfgTemp, TxtStyleDefTemp } from '#lib/config';
    import { to_txtstyle, FONTCFG_MULISH, AppState, themebodytxt } from "#lib/config";
    import { ArrowTurn, ArrowVec } from '#lib/components';

    let { 
        sublvl = 0,
        keytxt = "",
        valuetxt = "",
        accentcolor = "#AAAAAA"
    }: { 
        sublvl: number;
        keytxt: string;
        valuetxt: string;
        accentcolor: string;
    } = $props();

    let color = $derived(accentcolor);
    let txtcolor = $derived(themebodytxt(AppState.theme));

    let k: TextBlockCfgTemp = $derived.by(() => {
        let cfg: TextBlockCfgTemp = {
            fontlvloptvals: { ...FONTCFG_MULISH.bold, wght: 730 } as TxtStyleDefTemp,
            fontfam: FONTCFG_MULISH.fontfamily,
            color: txtcolor,
            fontstyle: "italic",
            txtalign: "left",
            shdwstyle: "none",
            fxstyle: "font-feature-settings: 'case' on, 'liga' off;"
        };
        
        return cfg
    });

    let v: TextBlockCfgTemp = $derived.by(() => {
        let cfg: TextBlockCfgTemp = {
            fontlvloptvals: { ...FONTCFG_MULISH.reg, letspace: 0.36 } as TxtStyleDefTemp,
            fontfam: FONTCFG_MULISH.fontfamily,
            color: txtcolor,
            fontstyle: "italic",
            txtalign: "left",
            shdwstyle: "none",
            fxstyle: "font-feature-settings: 'case' on, 'liga' off;"
        };
        
        return cfg
    });

    let style = $derived.by(() => {
        let lpad = 10;

        if (sublvl > 1) {
            lpad += (sublvl * 26);
        }

        let s = `padding-left: ${lpad}px;`;

        return s;
    });

    let keytxtstyle = $derived(to_txtstyle(k));

    let valuetxtstyle = $derived(to_txtstyle(v));
</script>


<div class="nestedkvp" style={style}>
    <div class="subarrowcharbox">
        <ArrowTurn orientation="s2e" accentcolor={color} />
    </div>

    <div class="txtblock">
      {#if keytxt !== ""}
        <div class="keybox">
            <div class="subkeytxt" style={keytxtstyle}>
                {keytxt}
            </div>
            <div class="subcharbox">
                <ArrowVec kind="full" points="right" showFx={false} color={color} size={22} />
            </div>
        </div>
      {/if}
    
        <span class="subvaluetxt" style={valuetxtstyle}>{valuetxt}</span>
    </div>
</div>


<style>
    .nestedkvp {
        /* border: 1px solid #007fee; */
        display: flex;
        box-sizing: border-box;
        align-items: flex-start;
        align-self: stretch;
        word-spacing: normal;
        white-space: normal;
        line-height: normal;
        /* flex-wrap: wrap; */
    }
    .subarrowcharbox {
        display: inline-flex;
        padding-bottom: 2px;
        justify-content: center;
        align-items: flex-start;
    }
    .txtblock {
        display: inline;
        box-sizing: border-box;
        align-items: flex-start;
        align-self: stretch;
        word-spacing: normal;
        white-space: normal;
        line-height: normal;
    }
    .keybox {
        display: inline-flex;
        box-sizing: border-box;
        align-items: flex-start;
        word-spacing: normal;
        white-space: normal;
        line-height: normal;
    }
    .subkeytxt {
        display: inline-flex;
        box-sizing: border-box;
        padding: 2px 2px 0 2px;
        align-items: flex-start;
        word-spacing: normal;
        white-space: normal;
        line-height: normal;
    }
    .subcharbox {
        display: inline-flex;
        padding-top: 2px;
        justify-content: center;
        align-items: flex-start;
    }
    .subvaluetxt {
        display: inline;
        box-sizing: border-box;
        padding: 2px 0 0 1px;
        align-items: flex-start;
        word-spacing: normal;
        white-space: normal;
        line-height: normal;
    }
</style>