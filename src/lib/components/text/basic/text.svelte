<!-- A run of text in one style. Everything that shows Markdown text goes through this (see inline.svelte). -->
<script lang="ts">
    import { APP_FONTS, DEFAULT_TXT_CFG, ismobile, to_txtstyle } from "#lib/config";
    import type { TextBlockCfgTemp } from "#lib/config";

    let {
        txt,
        txtstylecfg = DEFAULT_TXT_CFG,
        bold = false,
        italic = false
    }: {
        txt: string,
        txtstylecfg?: TextBlockCfgTemp,
        bold?: boolean,
        italic?: boolean
    } = $props();

    let font = $derived(APP_FONTS.find((f) => f.fontfamily === txtstylecfg.fontfam));

    // `bold` and `italic` are applied on top of the given style. Italics are a separate font family
    // (e.g. "Mulish-Italic"), so a font without one is slanted by the browser instead.
    let cfg: TextBlockCfgTemp = $derived.by(() => {
        const c = { ...txtstylecfg };
        const lvl = c.fontlvloptvals;

        if (lvl) c.fontlvloptvals = { ...lvl, sz: (ismobile() && lvl.msz) || lvl.sz };
        if (bold) {
            const wght = font?.bold?.wght ?? 700;
            c.wght = wght;
            if (c.fontlvloptvals) c.fontlvloptvals.wght = wght;
        }
        if (italic) {
            c.fontstyle = "italic";
            if (font?.italicfont) c.fontfam = `${font.fontfamily}-Italic`;
        }
        return c;
    });

    let style = $derived(to_txtstyle(cfg));
</script>


<span {style}>{txt}</span>
