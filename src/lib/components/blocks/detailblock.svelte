<script lang="ts">
    import type { TextBlockCfgTemp } from '#lib/config';
    import { FONTCFG_MULISH, FONTCFG_SONO, FONTCFG_ALEO, AppState } from "#lib/config";
    import { ArrowLong, Txt } from '#lib/components';

    let { 
        labeltxt = "",
        valuetxt = "",
        accentcolor = "#282828",
        showeolchar = true,
    }: { 
        labeltxt: string;
        valuetxt: string;
        accentcolor: string;
        showeolchar?: boolean;
    } = $props();

    let color = $derived(accentcolor);
    let dark = $derived(AppState.theme === "dark");

    let l: TextBlockCfgTemp = $derived.by(() => {
        let cfg: TextBlockCfgTemp = {
            fontlvloptvals: FONTCFG_SONO.hiv,
            fontfam: FONTCFG_SONO.fontfamily,
            // fontfam: "Sono",
            lvl: "h4",
            color: dark ? "#E0E0E0" : "#505050",
            fontstyle: "normal",
            // letspace: -0.4,
            txtalign: "left",
            shdwstyle: "1.5px 1.5px 2.5px rgba(32, 32, 32, 0.20)",
            fxstyle: "font-variant-numeric: slashed-zero; font-feature-settings: 'case' on, 'ss03' on;"
        };
        
        return cfg
    });

    let v: TextBlockCfgTemp = $derived.by(() => {
        let cfg: TextBlockCfgTemp = {
            fontlvloptvals: FONTCFG_ALEO.reg,
            fontfam: FONTCFG_ALEO.fontfamily,
            // lvl: "reg",
            color: dark ? "#BFBFBF" : "#7F7F7F",
            fontstyle: "normal",
            // letspace: 0.72,
            txtalign: "left",
            shdwstyle: "1.5px 1.5px 2.5px rgba(32, 32, 32, 0.20)",
            fxstyle: "font-feature-settings: 'case' on, 'liga' off;"
        };
        
        return cfg
    });
</script>


<div class="detailblock">
    <div class="labelblox" >
        <Txt txt={labeltxt} txtstylecfg={l} />

      {#if showeolchar}
        <div class="charbox">
            <ArrowLong direction={"right"} color={color} size={22} /> 
        </div>
      {/if}
    </div>

    <div class="detailtxtbox">
        <Txt txt={valuetxt} txtstylecfg={v} />
    </div>
</div>


<style>
    .detailblock {
        display: flex;
        padding: 4px 4px 4px 8px;
        flex-direction: column;
        justify-content: center;
        align-items: flex-start;
        gap: 5px;
        align-self: stretch;
    }
    .labelblox {
        display: flex;
        align-items: center;
        align-self: stretch;
    }
    
    .charbox {
        display: flex;
        /* flex-direction: column; */
        justify-content: center;
        /* align-items: center; */
        align-items: flex-start;
    }
    .detailblock {
        display: flex;
        padding: 0 5px 0 10px;
        flex-direction: column;
        align-items: flex-start;
        align-self: stretch;
    }
    
</style>