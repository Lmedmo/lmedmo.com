<script lang="ts">
    import type { TextBlockCfgTemp } from "#lib/config";
    import { Txt } from "#lib/components";
    import { FONTCFG_MULISH, AppState, themetxt } from "#lib/config";
    import { DeltaArrow, Doughnut } from "#lib/components/symbols/bullets/index.js";

    let { 
        txt,
        indentlvl = 1,
        bullet,
        bulletcolor,
    }: { 
        txt: string;
        indentlvl?: number;
        bullet: "deltaarrow" | "doughnut";
        bulletcolor: string;
    } = $props();

    let txtstylecfg: TextBlockCfgTemp = $derived.by(() => {
        let cfg: TextBlockCfgTemp = {
            fontlvloptvals: FONTCFG_MULISH.reg,
            fontfam: FONTCFG_MULISH.fontfamily,
            // fontfam: "Mulish",
            // lvl: "reg",
            color: themetxt(AppState.theme),
            fontstyle: "normal",
            // letspace: 0.18,
            txtalign: "left",
            shdwstyle: "none",
            fxstyle: "font-feature-settings: 'case' on, 'liga' off;",
        };
        return cfg
    });

    function calc_sublvlpad() {
        let pad = 7 + ((indentlvl - 1) * 26);

        return `padding-left: ${pad}px; padding-right: 7px;`;
    }
</script>

<div class="bulletxtblock" style={calc_sublvlpad()}>
    <div class="bulletbox">
      {#if bullet === "deltaarrow"}
        <DeltaArrow color={bulletcolor} />
      {:else if bullet === "doughnut"}
        <Doughnut color={bulletcolor} />
      {/if}
    </div>

    <div class="txtbox">
        <Txt txt={txt} {txtstylecfg} />
    </div>
</div>

<style>
    .bulletxtblock {
        display: flex;
        padding: 0 7px;
        align-items: flex-start;
        gap: 5px;
        align-self: stretch;
    }
    .bulletbox {
        /* background-color: springgreen; */
        display: flex;
        flex-direction: column;
        padding-top: 7px; /* 2px below the text's top (5px), as in KVP: centers the 20px arrow on the first line */
        align-items: flex-start;
        align-self: stretch;
        /* flex: 1 0 0; */
    }
    .txtbox {
        display: flex;
        padding-top: 5px;
        align-items: flex-start;
        flex: 1 0 0;
    }
</style>