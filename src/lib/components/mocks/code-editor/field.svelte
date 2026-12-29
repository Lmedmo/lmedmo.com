<script lang="ts">
    import type { TextBlockCfgTemp } from "#lib/config";
    import { Txt } from "#lib/components";
    import { FONTCFG_RED_HAT_MONO } from "#lib/config";

    let { txt, indentLvl }: { txt: string, indentLvl: number } = $props();

    let txtvalue: string = $derived(txt + ":");

    let txtcfg = $derived.by(() => {
        let color: string = (indentLvl === 1) ? "#0CE4F3" : (indentLvl === 2) ? "#FF3E88" : "#CACACA";

        let cfg: TextBlockCfgTemp = {
            fontlvloptvals: { ...FONTCFG_RED_HAT_MONO.reg, sz: FONTCFG_RED_HAT_MONO.reg.sz - 2 }, // editor text runs 2px under the regular size
            fontfam: FONTCFG_RED_HAT_MONO.fontfamily,
            // lvl: "reg",
            color: color,
            fontstyle: "normal",
            // letspace: -0.36,
            txtalign: "left",
            shdwstyle: "1px 1px 2px rgba(16, 16, 16, 0.20)",
            fxstyle: "font-variant-numeric: stacked-fractions; font-feature-settings: 'case' on, 'ss01' on;",
        }
        return cfg;
    });
</script>

<!-- <span> -->
    <Txt txt={txtvalue} txtstylecfg={txtcfg} />&nbsp;
<!-- </span> -->
