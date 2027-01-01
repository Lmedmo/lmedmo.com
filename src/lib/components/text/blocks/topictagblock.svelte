<script lang="ts">
    import type { TextBlockCfgTemp, TopicTagTemp } from '#lib/config';
    import { AppState, findtopic, FONTCFG_SONO } from '#lib/config';
    import { Txt, Iconblock } from '#lib/components';

    let { keyword }: { keyword: string } = $props();

    let topictag: TopicTagTemp = $derived(findtopic(keyword));

    let name = $derived(topictag.name);
    let icon = $derived(topictag.icon);

    let dark: boolean = $derived(AppState.theme === "dark");

    let basecolor = $derived(icon.color);
    let boost = $derived(icon.boostcontrast);
    // On the dark fill, low-luminance topic colors (black, navy, deep blues and purples like Python,
    // PowerShell, .NET, WordPress, Vite) would sink into it. Floor their perceptual lightness (OKLCH L) so
    // the text and border read clearly, keeping hue and chroma. Brighter colors pass through unchanged.
    //
    // Light mode is the mirror case: the text sits on a pale tint of its own hue, so light and mid-tone
    // topic colors (Hugging Face, SageMaker, LangChain, Codex, NumPy, ...) wash out. Cap the text's OKLCH
    // lightness at 0.60, keeping hue and chroma; already-dark colors are unchanged. The border keeps the
    // exact brand color in light mode, so each tag still carries its identity color.
    let color = $derived(dark
        ? `oklch(from ${basecolor} max(l, 0.74) c h)`
        : `oklch(from ${basecolor} min(l, 0.6) c h)`);
    let bordercolor = $derived(dark ? color : basecolor);

    let txtstylecfg: TextBlockCfgTemp = $derived({
        fontlvloptvals: FONTCFG_SONO.tag,
        fontfam: FONTCFG_SONO.fontfamily,
        // fontfam: "Sono",
        // lvl: "tag",
        color: color,
        fontstyle: "normal",
        txtalign: "left",
        fxstyle: "font-variation-settings: 'MONO' 1; font-kerning: none; font-feature-settings: 'case' on, 'ss03' on;",
    });

    // Figma fill: the topic color at 50%, under #CCCCCC at 50% in screen. Over a page color P that works
    // out per channel to 0.4 + 0.3c + 0.3P, which is exactly a plain fill of the color mixed 43% with
    // white, at 70% opacity. So the tag lets ~30% of the page through and adapts to light and dark
    // themes, with no blend modes (which some engines render inconsistently).
    let fillbase = $derived(boost ? `hsl(from ${basecolor} h s calc(l + 30))` : basecolor);

    // Dark mode: a #999999 overlay instead of #CCCCCC (= the color mixed 54% with white at 65% opacity,
    // letting 35% of the page through), then darkened with 60% black, so the topic-colored text (lifted
    // above by the lightness floor) stands clear of the fill.
    let fill = $derived(dark
        ? `color-mix(in srgb, color-mix(in srgb, color-mix(in srgb, ${fillbase} 53.846%, white) 40%, black) 65%, transparent)`
        : `color-mix(in srgb, color-mix(in srgb, ${fillbase} 42.857%, white) 70%, transparent)`);

    let tagstyle = $derived(`
        border: 1px solid ${bordercolor};
        background: ${fill};
    `);
</script>


<div class="topictag" style={tagstyle}>
    <Iconblock {icon} style={"tag"} />

    <div class="txtbox">
        <Txt txt={name} {txtstylecfg} />
    </div>
</div>


<style>
    .topictag {
        display: flex;
        padding: 4px 12px 4px 4px;
        align-items: center;
        gap: 6px;
        border-radius: 15px;
        box-shadow: 1px 1px 2px 0 rgba(48, 48, 48, 0.20);
    }
    .txtbox {
        display: flex;
        align-items: center;
        line-height: normal;
        white-space: nowrap;
    }

    /* Figma's corner smoothing at 60% (see "Smooth corners" in sectiontabs.svelte), at radii that look about as round as the
       ones above. Browsers without corner-shape keep the round corners above. */
    @supports (corner-shape: superellipse(1.78)) {
        .topictag { border-radius: 13px; corner-shape: superellipse(1.78); }
    }
</style>