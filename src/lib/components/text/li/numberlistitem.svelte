<!-- "1. item": bold number in the accent color (toned down on light if very bright), at body size (18px, mobile 17px) -->
<script lang="ts">
    import type { Snippet } from "svelte";
    import type { TextBlockCfgTemp } from "#lib/config";
    import type { CvSpan } from "#lib/data/cv/types.ts";
    import { AppState, FONTCFG_MULISH, themeaccenttxt } from "#lib/config";
    import { Txt } from "#lib/components";
    import ListItem from "./listitem.svelte";

    let {
        txt,
        label,
        iconkey,
        num,
        indentlvl = 1,
        numcolor,
        children
    }: {
        txt: string | CvSpan[],
        label?: string,
        iconkey?: string,
        num: number,
        indentlvl?: number,
        numcolor: string,
        children?: Snippet
    } = $props();

    let numcfg: TextBlockCfgTemp = $derived({
        fontlvloptvals: FONTCFG_MULISH.bold,
        fontfam: FONTCFG_MULISH.fontfamily,
        color: themeaccenttxt(numcolor, AppState.theme),
        fxstyle: "font-variant-numeric: tabular-nums;"
    });
</script>


<ListItem {txt} {label} {iconkey} {indentlvl} {marker} {children} />

{#snippet marker()}
    <div class="num"><Txt txt={`${num}.`} txtstylecfg={numcfg} /></div>
{/snippet}


<style>
    /* Wide enough for two digits, so the text of items 9 and 10 lines up */
    .num {
        min-width: 27px;
        padding-top: 5px;
        text-align: right;
    }
</style>
