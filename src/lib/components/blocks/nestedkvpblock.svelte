<script lang="ts">
    import type { TextBlockCfgTemp } from '$lib/config';
    import { to_txtstyle, FONTCFG_MULISH } from "$lib/config";
    import { ArrowTurn } from '$lib/components';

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

    let k: TextBlockCfgTemp = $derived.by(() => {
        let cfg: TextBlockCfgTemp = {
            fontlvloptvals: FONTCFG_MULISH.bold,
            fontfam: FONTCFG_MULISH.fontfamily,
            color: `hsl(from ${color} h calc(s - 15) calc(l + 22))`,
            fontstyle: "italic",
            txtalign: "left",
            shdwstyle: "text-shadow: 1px 0.75px 2px rgba(32, 32, 32, 0.20);",
            fxstyle: "font-feature-settings: 'case' on, 'liga' off;"
        };
        
        return cfg
    });

    let v: TextBlockCfgTemp = $derived.by(() => {
        let cfg: TextBlockCfgTemp = {
            fontlvloptvals: FONTCFG_MULISH.reg,
            fontfam: FONTCFG_MULISH.fontfamily,
            color: "#707070",
            fontstyle: "italic",
            txtalign: "left",
            shdwstyle: "text-shadow: 1px 1px 2px rgba(16, 16, 16, 0.20);",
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
                {keytxt}:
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
    .subarrowcharbox {
        display: inline-flex;
        padding-bottom: 2px;
        padding-left: 2px;
        justify-content: center;
        align-items: flex-start;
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