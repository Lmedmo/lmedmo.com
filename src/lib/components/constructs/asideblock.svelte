<script lang="ts">
    import type { Snippet } from "svelte";
    import { asset } from "$app/paths";
    import type { AssetPath } from "$app/types";
    import type { TextBlockCfgTemp } from "#lib/config";
    import { H4 } from "#lib/components";
    import { AppState, findicon, FONTCFG_SONO, INFO_ICON } from "#lib/config";

    let {
        blocks,
        labeltxt,
        accentcolor,
        labeliconkey,
    }: {
        blocks: Snippet,
        labeltxt: string,
        accentcolor: string,
        labeliconkey?: string;
    } = $props();

    let dark: boolean = $derived(AppState.theme === "dark");
    let icon = $derived(labeliconkey ? findicon(labeliconkey) : INFO_ICON);
    let iconsrc = $derived(asset(`${icon.pack}/${icon.key}.svg` as AssetPath));
    // The Figma arrow path at full opacity, used as a mask so the arrow can take a computed color.
    const arrowsrc = asset("icons/ui/thinarrow-R-mask.svg" as AssetPath);

    // The pane is the accent laid thinly over the page: a 16% fill with a 20% rim.
    let panestyle: string = $derived(
        `background: color-mix(in srgb, ${accentcolor} 16%, transparent);
         border-color: color-mix(in srgb, ${accentcolor} 20%, transparent);`
    );

    // In Figma the label strip and its text are blend layers over the pane:
    //   strip  light: black 28%, overlay       dark: #898989 25%, color-dodge
    //   text   light: #606060 70%, plus-darker  dark: #BCBCBC 70%, color-dodge
    // Engines render those blends unevenly (WebKit can paint them solid; Chrome has no plus-darker), so
    // the same math is done here, per channel, over the pane color as it sits on the viewpane base.
    type RGB = [number, number, number];
    function parsehex(hex: string): RGB | null {
        const m = hex.trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
        if (!m) return null;
        const h = m[1].length === 3 ? [...m[1]].map((c) => c + c).join("") : m[1];
        return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)) as RGB;
    }
    const per = (c: RGB, f: (v: number) => number): RGB => c.map(f) as RGB;
    const css = (c: RGB): string => `rgb(${c.map((v) => Math.round(Math.min(255, Math.max(0, v)))).join(", ")})`;

    let labelcolors = $derived.by(() => {
        const acc = parsehex(accentcolor);
        if (!acc) return null; // not a hex color: fall back to the plain styles in the CSS
        const base = dark ? 32 : 252; // viewpane --vp-base
        const pane = per(acc, (a) => 0.16 * a + 0.84 * base);
        const strip = dark
            ? per(pane, (p) => 0.75 * p + 0.25 * Math.min(p / (1 - 137 / 255), 255)) // color-dodge
            : per(pane, (p) => 0.72 * p + 0.28 * Math.max(2 * p - 255, 0));         // overlay (black)
        const text = dark
            ? per(strip, (s) => 0.3 * s + 0.7 * Math.min(s / (1 - 188 / 255), 255)) // color-dodge
            : per(strip, (s) => 0.3 * s + 0.7 * Math.max(s + 96 - 255, 0));         // plus-darker
        // Arrow: dark matches the text; light measures as the strip less ~84 per channel.
        const arrow = dark ? text : per(strip, (s) => s - 84);
        return { strip: css(strip), text: css(text), arrow: css(arrow) };
    });

    // Dark label rim: the same accent tint as the pane's own border (Figma draws white 25% in soft-light,
    // which CSS cannot apply to a border alone).
    let labelrim: string = $derived(`--labelrim: color-mix(in srgb, ${accentcolor} 20%, transparent);`);

    let labelstyle: string = $derived(labelrim + (labelcolors
        ? `--strip: ${labelcolors.strip}; --labeltxt: ${labelcolors.text}; --arrowc: ${labelcolors.arrow}; --arrowmask: url("${arrowsrc}");`
        : `--arrowmask: url("${arrowsrc}");`));

    // The label is an h4 in Sono; its size comes from the heading
    let labelfont: Partial<TextBlockCfgTemp> = $derived({
        fontfam: FONTCFG_SONO.fontfamily,
        wght: 500,
        letspace: -1.2, // -6%
        color: labelcolors?.text ?? (dark ? "rgba(188, 188, 188, 0.70)" : "rgba(96, 96, 96, 0.70)"),
        fxstyle: `font-variation-settings: "MONO" 1;
                  font-feature-settings: "case" on, "ss03" on, "ss04" on, "ss05" on, "zero" on, "liga" off;`
    });
</script>


<div class="asideblock">
    <div class="colorpane" style={panestyle}>
        <div class="asidelabel" class:dark style={labelstyle}>
            <img class="labelicon" src={iconsrc} alt={icon.alt} width="26" height="26" />
            <div class="headingbox">
                <H4 htxt={labeltxt} font={labelfont} />
                <span class="labelarrow" aria-hidden="true"></span>
            </div>
        </div>

        <div class="blockbox">
            {@render blocks()}
        </div>
    </div>
</div>


<style>
    .asideblock {
        display: flex;
        padding: 12px 0 8px 8px;
        justify-content: center;
        align-items: center;
        align-self: stretch;
    }
    .colorpane {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 6px;
        flex: 1 0 0;
        min-width: 0;
        padding: 8px;
        border: 1px solid transparent;
        border-radius: 18px;
        /* No backdrop-filter: it would isolate the pane, and the icon's blend below would then have
           nothing to blend with. The page under the pane is a flat fill, so a blur would not show anyway. */
    }

    /* Label strip: a blended glass layer under the icon and heading. */
    .asidelabel {
        position: relative;
        display: flex;
        align-items: center;
        align-self: stretch;
        gap: 8px;
        padding: 4px 6px;
        overflow: clip;
        border: 1px solid rgba(64, 64, 64, 0.16);
        border-radius: 9px;
    }
    .asidelabel::before {
        content: "";
        position: absolute;
        inset: 0;
        pointer-events: none;
        border-radius: inherit;
        background: var(--strip, rgba(0, 0, 0, 0.05));
    }
    .asidelabel.dark {
        padding: 4px 5px;
        border-color: var(--labelrim, rgba(204, 204, 204, 0.20));
        border-radius: 11px;
    }
    .asidelabel.dark::before {
        background: var(--strip, rgba(255, 255, 255, 0.06));
    }

    .labelicon {
        position: relative;
        flex-shrink: 0;
        width: 26px;
        height: 26px;
        opacity: 0.5;
        /* Figma: plus-darker, so the white tile vanishes and only the glyph darkens the strip.
           Multiply is the closest blend Chrome has; Safari takes plus-darker. */
        mix-blend-mode: multiply;
        mix-blend-mode: plus-darker;
    }
    .asidelabel.dark .labelicon {
        opacity: 0.25;
        mix-blend-mode: plus-lighter;
    }
    .headingbox {
        position: relative;
        display: flex;
        align-items: center;
        min-width: 0;
    }
    /* The arrow is a computed color, cut out with the Figma arrow artwork as a mask. */
    .labelarrow {
        flex-shrink: 0;
        width: 24px;
        height: 24px;
        background: var(--arrowc, rgba(96, 96, 96, 0.50));
        -webkit-mask: var(--arrowmask) center / 24px 24px no-repeat;
        mask: var(--arrowmask) center / 24px 24px no-repeat;
    }
    .asidelabel.dark .labelarrow {
        background: var(--arrowc, rgba(188, 188, 188, 0.70));
    }

    .blockbox {
        display: flex;
        padding: 6px 4px 4px 4px;
        align-items: flex-start;
        align-content: flex-start;
        gap: 5px;
        align-self: stretch;
        flex-wrap: wrap;
    }

    /* Figma's corner smoothing at 60%: 1.6x the radius above, see "Smooth corners" in sectiontabs.svelte */
    @supports (corner-shape: superellipse(1.78)) {
        .colorpane { border-radius: 28.8px; corner-shape: superellipse(1.78); }
        .asidelabel { border-radius: 14.4px; corner-shape: superellipse(1.78); }
        .asidelabel.dark { border-radius: 17.6px; }
        .asidelabel::before { corner-shape: inherit; }
    }
</style>
