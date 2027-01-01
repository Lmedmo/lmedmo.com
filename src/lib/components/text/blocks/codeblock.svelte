<!-- ``` code block: Red Hat Mono, shown exactly as written (18px, mobile 17px). Long lines scroll sideways. -->
<script lang="ts">
    import type { TextBlockCfgTemp } from "#lib/config";
    import { AppState, FONTCFG_RED_HAT_MONO, FONTCFG_SONO, M_REG_SZ, themebodytxt } from "#lib/config";
    import { Txt } from "#lib/components";

    let {
        txt,
        lang,
        accentcolor
    }: {
        txt: string,
        lang?: string,          // the word after the opening ```, shown as a small label
        accentcolor: string
    } = $props();

    let dark: boolean = $derived(AppState.theme === "dark");

    // No blank lines around the code. Tabs become spaces, because a tab's width would follow the page font.
    let code = $derived(txt.replace(/^(\s*\n)+|\s+$/g, "").replaceAll("\t", "    "));

    let codecfg: TextBlockCfgTemp = $derived({
        fontlvloptvals: { ...FONTCFG_RED_HAT_MONO.reg, msz: M_REG_SZ },
        fontfam: FONTCFG_RED_HAT_MONO.fontfamily,
        color: themebodytxt(AppState.theme),
        fxstyle: "font-feature-settings: 'liga' off;"
    });

    let langcfg: TextBlockCfgTemp = $derived({
        fontlvloptvals: FONTCFG_SONO.tag,
        fontfam: FONTCFG_SONO.fontfamily,
        color: dark ? "rgba(255, 255, 255, 0.70)" : "rgba(32, 32, 32, 0.75)"
    });
</script>


<div class="codeblock">
    <div class="pane" class:dark style:--accent={accentcolor}>
      {#if lang}
        <div class="lang"><Txt txt={lang} txtstylecfg={langcfg} /></div>
      {/if}
        <!-- One line on purpose: a <pre> also shows the whitespace of this file -->
        <pre><code><Txt txt={code} txtstylecfg={codecfg} /></code></pre>
    </div>
</div>


<style>
    .codeblock {
        display: flex;
        box-sizing: border-box;
        padding: 10px 0 0 10px; /* same place on the page as a quote */
        align-self: stretch;
    }
    .pane {
        flex: 1 0 0;
        min-width: 0;
        overflow: clip;
        border: 1px solid rgba(64, 64, 64, 0.16);
        border-radius: 16px;
        background: rgba(0, 0, 0, 0.06); /* inline code, as a block */
    }
    .pane.dark {
        border-color: rgba(204, 204, 204, 0.20);
        background: rgba(255, 255, 255, 0.10);
    }
    .lang {
        padding: 4px 16px;
        border-bottom: 1px solid color-mix(in srgb, var(--accent) 20%, transparent);
        background: color-mix(in srgb, var(--accent) 16%, transparent);
    }
    pre {
        margin: 0;
        padding: 14px 16px;
        overflow-x: auto;
        line-height: 26px;
    }
</style>
