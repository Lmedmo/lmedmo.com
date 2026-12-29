<script lang="ts">
    import type { TextBlockCfgTemp } from "#lib/config";
    import { FONTCFG_RED_HAT_MONO, to_txtstyle } from "#lib/config";

    let { txt, indentLvl }: { txt: string, indentLvl: number } = $props();

    let txtvalue: string = $derived(txt);

    let txtstyle = $derived.by(() => {
        let color: string = (indentLvl === 1) ? "#99CC00" : (indentLvl === 2) ? "#FF8700" : "#CACACA";
        let cfg: TextBlockCfgTemp = {
            fontlvloptvals: { ...FONTCFG_RED_HAT_MONO.reg, sz: FONTCFG_RED_HAT_MONO.reg.sz - 2 }, // editor text runs 2px under the regular size
            fontfam: FONTCFG_RED_HAT_MONO.fontfamily,
            color: color,
            fontstyle: "normal",
            txtalign: "left",
            shdwstyle: "1px 1px 2px rgba(16, 16, 16, 0.20)",
            fxstyle: "font-variant-numeric: stacked-fractions; font-feature-settings: 'case' on, 'ss01' on;",
        }
        return to_txtstyle(cfg);
    });
</script>


<span class="txt" id="l1" style={txtstyle}>{txtvalue}</span>


<style>
    .txt {
        display: inline;
        box-sizing: border-box;
    }
</style>