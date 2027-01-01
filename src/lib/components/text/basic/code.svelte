<!-- Inline code: Red Hat Mono in a tinted box. Body size on desktop and mobile. -->
<script lang="ts">
    import type { TextBlockCfgTemp } from "#lib/config";
    import { AppState, FONTCFG_RED_HAT_MONO, M_REG_SZ, themebodytxt } from "#lib/config";
    import { Txt } from "#lib/components";

    let {
        txt,
        color,
        bold = false,
        italic = false
    }: {
        txt: string,
        color?: string,
        bold?: boolean,
        italic?: boolean
    } = $props();

    let dark: boolean = $derived(AppState.theme === "dark");

    let txtstylecfg: TextBlockCfgTemp = $derived({
        fontlvloptvals: { ...FONTCFG_RED_HAT_MONO.reg, msz: M_REG_SZ },
        fontfam: FONTCFG_RED_HAT_MONO.fontfamily,
        color: color ?? themebodytxt(AppState.theme)
    });
</script>


<code class:dark><Txt {txt} {txtstylecfg} {bold} {italic} /></code>


<style>
    code {
        padding: 1px 5px;
        border: 1px solid rgba(64, 64, 64, 0.16);
        border-radius: 6px;
        background: rgba(0, 0, 0, 0.06);
        box-decoration-break: clone; /* keeps the rounded ends when the code wraps */
        -webkit-box-decoration-break: clone;
    }
    code.dark {
        border-color: rgba(204, 204, 204, 0.20);
        background: rgba(255, 255, 255, 0.10);
    }
</style>
