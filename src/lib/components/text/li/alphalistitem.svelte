<!-- "a. item" or "A. item": bold letter in the accent color (toned down on light if very bright), at body size (18px, mobile 17px) -->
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
        char,
        indentlvl = 1,
        charcolor,
        children
    }: {
        txt: string | CvSpan[],
        label?: string,
        iconkey?: string,
        char: string,           // the letter as written, "a" or "A"
        indentlvl?: number,
        charcolor: string,
        children?: Snippet
    } = $props();

    let charcfg: TextBlockCfgTemp = $derived({
        fontlvloptvals: FONTCFG_MULISH.bold,
        fontfam: FONTCFG_MULISH.fontfamily,
        color: themeaccenttxt(charcolor, AppState.theme)
    });
</script>


<ListItem {txt} {label} {iconkey} {indentlvl} {marker} {children} />

{#snippet marker()}
    <div class="char"><Txt txt={`${char}.`} txtstylecfg={charcfg} /></div>
{/snippet}


<style>
    /* Same width as a number, so lettered and numbered lists line up */
    .char {
        min-width: 27px;
        padding-top: 5px;
        text-align: right;
    }
</style>
