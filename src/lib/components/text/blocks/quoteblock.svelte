<!-- "> quote": italic text on a card with an accent-colored edge (18px, mobile 17px) -->
<script lang="ts">
    import type { TextBlockCfgTemp } from '#lib/config';
    import type { CvSpan } from '#lib/data/cv/types.ts';
    import { Inline, LeftQuotation, RightQuotation } from '#lib/components';
    import { FONTCFG_ALEO, AppState, themequotetxt } from '#lib/config';

    let { quotxt, color }: { quotxt: string | CvSpan[], color: string } = $props();

    let theme = $derived(AppState.theme);

    let txtstylecfg: TextBlockCfgTemp = $derived({
        fontlvloptvals: FONTCFG_ALEO.qt,
        fontfam: FONTCFG_ALEO.fontfamily,
        color: themequotetxt(theme),
        fxstyle: "font-feature-settings: 'case' on, 'liga' off;"
    });

    // A quote is always italic, whether or not the Markdown has asterisks around it. Inline code stays upright.
    let spans: CvSpan[] = $derived(
        (typeof quotxt === "string" ? [{ text: quotxt }] as CvSpan[] : quotxt)
            .map((s) => s.code ? s : { ...s, italic: true })
    );

    let cardstyle = $derived(`background: ${color}bf;`);

    // Light: translucent white card blended (hard-light) into the accent color. Dark: opaque-ish charcoal card.
    let txtcardstyle = $derived(theme === "dark" ? "background: rgba(64, 64, 64, 0.90);" : "");
    let txtcardclass = $derived(theme === "dark" ? "quotetxtcard dark" : "quotetxtcard light");
</script>


<div class="quoteblock">
    <div class="quotecolorcard" style={cardstyle}>
        <div class={txtcardclass} style={txtcardstyle}>
            <div class="quotationbox-L">
                <LeftQuotation accentcolor={color} />
            </div>
            <div class="textblockbox">
                <div class="textblock"><Inline txt={spans} {txtstylecfg} /></div>
            </div>
            <div class="quotationbox-R">
                <RightQuotation accentcolor={color} />
            </div>
        </div>
    </div>
</div>


<style>
    .quoteblock {
        display: flex;
        padding: 10px 0 0 10px;
        align-items: flex-start;
        align-self: stretch;
    }
    .quotecolorcard {
        display: flex;
        box-sizing: border-box;
        padding-left: 6px;
        flex-direction: column;
        justify-content: center;
        align-items: flex-start;
        flex: 1 0 0;
        border-radius: 16px;
        overflow: clip;
        box-shadow: 2px 2px 5px 0 rgba(21, 21, 21, 0.15);
    }
    .quotetxtcard {
        position: relative;
        display: flex;
        box-sizing: border-box;
        min-height: 65px;
        padding: 0 8px;
        align-items: center;
        align-self: stretch;
        border-radius: 13px 16px 16px 13px;
        box-shadow: 2px 2px 2px 0 rgba(255, 255, 255, 0.25) inset, -2px -2px 2px 0 rgba(255, 255, 255, 0.25) inset;
    }
    .quotetxtcard > * {
        position: relative;
    }
    /* Light mode only: translucent white layer that blends into the accent-colored card behind it */
    .quotetxtcard.light::before {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: inherit;
        background: rgba(255, 255, 255, 0.90);
        mix-blend-mode: hard-light;
        pointer-events: none;
    }
    .quotationbox-L {
        display: flex;
        padding-top: 6px;
        flex-direction: column;
        align-items: flex-end;
        align-self: stretch;
    }
    .quotationbox-R {
        display: flex;
        padding-bottom: 10px;
        flex-direction: column;
        justify-content: flex-end;
        align-items: flex-start;
        align-self: stretch;
    }
    .textblockbox {
        display: flex;
        padding: 36px 5px 35px 15px;
        flex-direction: column;
        justify-content: center;
        align-items: flex-start;
        flex: 1 0 0;
        min-width: 0;
    }
    .textblock {
        align-self: stretch;
        line-height: 24px;
    }

    /* Figma's corner smoothing at 60%: 1.6x the radius above, see "Smooth corners" in sectiontabs.svelte */
    @supports (corner-shape: superellipse(1.78)) {
        .quotecolorcard { border-radius: 25.6px; corner-shape: superellipse(1.78); }
        .quotetxtcard { border-radius: 20.8px 25.6px 25.6px 20.8px; corner-shape: superellipse(1.78); }
        .quotetxtcard.light::before { corner-shape: inherit; }
    }
</style>