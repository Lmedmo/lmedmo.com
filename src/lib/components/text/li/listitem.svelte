<!-- Shared layout of every list item: marker, optional bold label, text, nested items below the text.
     The item types (bullet, number, ...) only provide the marker. -->
<script lang="ts">
    import type { Snippet } from "svelte";
    import type { TextBlockCfgTemp } from "#lib/config";
    import type { CvSpan } from "#lib/data/cv/types.ts";
    import { AppState, FONTCFG_MULISH, themetxt } from "#lib/config";
    import { Inline } from "#lib/components";

    let {
        txt,
        label,
        iconkey,
        indentlvl = 1,
        marker,
        children
    }: {
        txt: string | CvSpan[],
        label?: string,         // shown in bold before the text, with a colon
        iconkey?: string,       // icon before the label
        indentlvl?: number,     // for items placed side by side; nested `children` indent by themselves
        marker: Snippet,
        children?: Snippet
    } = $props();

    let txtstylecfg: TextBlockCfgTemp = $derived({
        fontlvloptvals: FONTCFG_MULISH.reg,
        fontfam: FONTCFG_MULISH.fontfamily,
        color: themetxt(AppState.theme),
        fxstyle: "font-feature-settings: 'case' on, 'liga' off;"
    });

    let spans: CvSpan[] = $derived([
        ...(iconkey ? [{ text: "", icon: iconkey }, { text: " " }] : []),
        ...(label ? [{ text: `${label}: `, bold: true }] : []),
        ...(typeof txt === "string" ? [{ text: txt }] : txt)
    ]);

    let padleft = $derived(`${7 + (indentlvl - 1) * 26}px`);
</script>


<div class="listitem" style:padding-left={padleft}>
    <div class="marker">{@render marker()}</div>

    <div class="content">
        <div class="txt"><Inline txt={spans} {txtstylecfg} /></div>
      {#if children}
        <div class="nested">{@render children()}</div>
      {/if}
    </div>
</div>


<style>
    .listitem {
        display: flex;
        box-sizing: border-box;
        padding-right: 7px;
        align-items: flex-start;
        align-self: stretch;
        gap: 5px;
    }
    .marker { flex-shrink: 0; }
    .content {
        flex: 1 0 0;
        min-width: 0;
        padding-top: 5px;
    }
    .nested {
        display: flex;
        flex-direction: column;
    }
</style>
