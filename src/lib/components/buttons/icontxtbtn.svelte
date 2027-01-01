<script lang="ts">
    import { asset } from '$app/paths';
    import type { AssetPath } from '$app/types';
    import type { ButtonGlyphTemp, IconTxtBtnCfgTemp, TextBlockCfgTemp } from '#lib/config';
    import { Txt, Iconblock } from '#lib/components';
    import { ARROW_BTN_GLYPHS, AppState, DOWNLOAD_BTN_GLYPHS, FONTCFG_SONO } from '#lib/config';

    let {
        action,
        href,
        assetname = "",
        icon, // Overrides the built-in download/arrow glyph
        iconstyle = "btn",
        maintxt = "",
        subtxt = "",
        order = "iconfirst",
        pos, // Omit to place the button inline; set it to give the button its own row in a card
        accentcolor = "#77DD00"
    }: IconTxtBtnCfgTemp = $props();

    // Mouse and pen only: on touch screens the hover look would stick after a tap
    let pointed: boolean = $state(false);
    let focused: boolean = $state(false); // by keyboard
    let hovered: boolean = $derived(pointed || focused);
    // Both themes share the accent-colored hover
    let look: "light" | "dark" | "hovered" = $derived(
        hovered ? "hovered" : AppState.theme === "dark" ? "dark" : "light"
    );

    let glyphs = $derived(action === "download" ? DOWNLOAD_BTN_GLYPHS : ARROW_BTN_GLYPHS);

    let linkattrs = $derived.by(() => {
        switch (action) {
            case "download": return { href, download: assetname };
            case "mailto":   return { href: `mailto:${href}` };
            case "linkto":   return { href, target: "_blank", rel: "noopener noreferrer" };
            default:         return { href };
        }
    });

    // The design lays 20% white over the accent, for both the dark-mode main text and the hover fill
    let accent: string = $derived(`color-mix(in srgb, ${accentcolor} 80%, white)`);
    // On the light button the main text goes slightly darker than the accent instead, so it stays readable
    let accentdeep: string = $derived(`color-mix(in srgb, ${accentcolor} 90%, black)`);

    // Set by theme, not by hover, so the shadow doesn't change when the button is hovered.
    // Light mode is softer than Figma's 25% black.
    let dropshadow: string = $derived(AppState.theme === "dark" ? "rgba(0, 0, 0, 0.25)" : "rgba(85, 85, 85, 0.15)");

    const SONO_FX = "font-variation-settings: 'MONO' 0; font-feature-settings: 'case' on, 'zero' on, 'ss03' on;";

    const SUBTXT_FONT = FONTCFG_SONO.btn ?? FONTCFG_SONO.reg;
    // Text on a light background looks thinner at the same weight, so light mode gets 100 more to match dark mode
    let maintxtfont = $derived({ ...SUBTXT_FONT, wght: SUBTXT_FONT.wght + (AppState.theme === "dark" ? 100 : 200) });

    let maintxtstyle: TextBlockCfgTemp = $derived({
        fontlvloptvals: maintxtfont,
        fontfam: FONTCFG_SONO.fontfamily,
        color: { light: accentdeep, dark: accent, hovered: "rgba(48, 48, 48, 0.90)" }[look],
        fxstyle: SONO_FX,
    });
    let subtxtstyle: TextBlockCfgTemp = $derived({
        fontlvloptvals: SUBTXT_FONT,
        fontfam: FONTCFG_SONO.fontfamily,
        color: { light: "#666666", dark: "#A9A9A9", hovered: "#FFFFFF" }[look],
        fxstyle: SONO_FX,
    });
</script>


<!-- icontxtbtn (Figma 881:10085) -->
{#if pos}
    <div class="btnrow {pos}">
        {@render button()}
    </div>
{:else}
    {@render button()}
{/if}


{#snippet button()}
    <a
        class="btn {AppState.theme}"
        class:hovered
        class:textfirst={order === "textfirst"}
        style:--accent={accent}
        style:--drop={dropshadow}
        {...linkattrs}
        onpointerenter={(e) => (pointed = e.pointerType !== "touch")}
        onpointerleave={() => (pointed = false)}
        onfocus={(e) => (focused = e.currentTarget.matches(":focus-visible"))}
        onblur={() => (focused = false)}
    >
        {#if order === "iconfirst"}
            {@render iconbox()}
        {/if}

        <div class="btntxt">
            <Txt txt={maintxt} txtstylecfg={maintxtstyle} />
            {#if subtxt}
                <Txt txt={subtxt} txtstylecfg={subtxtstyle} />
            {/if}
        </div>

        {#if order === "textfirst"}
            {@render iconbox()}
        {/if}
    </a>
{/snippet}

{#snippet iconbox()}
    {#if icon}
        <Iconblock {icon} style={iconstyle} />
    {:else}
        <!-- Both glyphs stay mounted so the first hover doesn't wait on a download -->
        <div class="iconbox">
            {@render glyph(glyphs.white, look === "dark")}
            {#if glyphs.dark.blend === "layered"}
                {@render glyph(glyphs.dark, look !== "dark", "burn")}
                {@render glyph(glyphs.dark, look !== "dark", "tint")}
            {:else}
                {@render glyph(glyphs.dark, look !== "dark", glyphs.dark.blend)}
            {/if}
        </div>
    {/if}
{/snippet}

{#snippet glyph(g: ButtonGlyphTemp, shown: boolean, layer = "")}
    <img
        class="glyph {layer}"
        class:shown
        src={asset(g.src as AssetPath)}
        alt=""
        width={g.size}
        height={g.size}
        style:left="{g.x}px"
        style:top="{g.y}px"
        style:filter={g.filter}
    />
{/snippet}


<style>
    .btnrow {
        display: flex;
        box-sizing: border-box;
        padding-top: 12px;
        align-items: center;
        align-self: stretch;
    }
    .btnrow.center {
        justify-content: center;
    }
    .btnrow.right {
        justify-content: flex-end;
    }
    /* Layers, bottom to top: the resting glass (.btn), the accent fill (::after), the dark edge (::before),
       then the glyph and text. On hover the fill grows in over the glass while the rest fades to its hover
       colors, and the button lifts a little; it sinks while pressed. Same animation as the titlebar's link
       buttons, but scaled less, since the same percentage moves the ends of a wide button much further. */
    .btn {
        position: relative;
        isolation: isolate; /* Keeps the edge and arrow blending inside the button */
        display: flex;
        flex-shrink: 0;
        padding: 6px 12px 6px 8px;
        justify-content: center;
        align-items: center;
        gap: 5px;
        border-radius: 12px;
        line-height: 22px;
        white-space: nowrap;
        text-decoration: none;
        cursor: pointer;
        transition: transform 220ms var(--spring); /* --spring is set in +layout.svelte */
    }
    .btn.hovered { transform: translateY(-1px) scale(1.02); }
    .btn:focus-visible {
        outline: 2px solid #0080FF;
        outline-offset: 2px;
    }
    /* After hover, to win over it */
    .btn:active {
        transform: scale(0.97);
        transition-duration: 80ms;
    }
    .btn.textfirst {
        padding: 6px 6px 6px 16px;
    }
    .btn.dark {
        --edge: 0;
        --edgeblur: 3px;
        background: linear-gradient(301.08deg,
            rgba(32, 32, 32, 0.80) 25.13%,
            rgba(0, 0, 0, 0.75) 49.79%,
            rgba(32, 32, 32, 0.80) 74.44%
        );
        box-shadow:
            3px 3px 5px 0 rgba(255, 255, 255, 0.20) inset,
            1px 1px 2px 0 rgba(255, 255, 255, 0.35) inset,
            -2px -3px 3px 0 rgba(0, 0, 0, 0.20) inset,
            -1px -2px 2px 0 rgba(255, 255, 255, 0.25) inset,
            4px 3px 5px 0 var(--drop);
    }
    .btn.light {
        --edge: 0.14;
        --edgeblur: 6px;
        /* The dark button in reverse: grey glass with a lighter band and soft white rim. The blurred
           outline separates it from the near-white cards without a hard line. */
        background: linear-gradient(301.08deg,
            rgba(228, 228, 228, 0.55) 25.13%,
            rgba(242, 242, 242, 0.65) 49.79%,
            rgba(228, 228, 228, 0.55) 74.44%
        );
        box-shadow:
            3px 3px 8px 0 rgba(255, 255, 255, 0.50) inset,
            1px 1px 4px 0 rgba(255, 255, 255, 0.70) inset,
            -2px -2px 6px 0 rgba(255, 255, 255, 0.50) inset,
            0 0 3px 0 rgba(85, 85, 85, 0.16),
            4px 3px 5px 0 var(--drop);
        -webkit-backdrop-filter: blur(6px) saturate(1.4);
        backdrop-filter: blur(6px) saturate(1.4);
    }
    .btn.hovered {
        --edge: 0.45;
        --edgeblur: 3px;
    }
    /* Accent fill. Its own layer, because one gradient can't fade into another. */
    .btn::after {
        content: "";
        position: absolute;
        inset: 0;
        z-index: -2;
        border-radius: inherit;
        background: linear-gradient(280.74deg, #ADADAD 0%, #959595 50%, #DCDCDC 100%) var(--accent);
        background-blend-mode: soft-light;
        box-shadow:
            3px 3px 5px 0 rgba(255, 255, 255, 0.20) inset,
            1px 1px 2px 0 rgba(255, 255, 255, 0.35) inset,
            -1px -2px 2px 0 rgba(255, 255, 255, 0.25) inset;
        pointer-events: none;
        opacity: 0;
        transform: scale(0.8, 0.55);
        transition: opacity 160ms ease, transform 260ms var(--spring);
    }
    .btn.hovered::after {
        opacity: 1;
        transform: none;
    }
    /* Dark bottom-right edge. It's overlay-blended, which box-shadow can't do on its own. */
    .btn::before {
        content: "";
        position: absolute;
        inset: 0;
        z-index: -1;
        border-radius: inherit;
        box-shadow: -2px -3px var(--edgeblur) 0 rgba(0, 0, 0, var(--edge)) inset;
        mix-blend-mode: overlay;
        pointer-events: none;
        transition: box-shadow 160ms ease;
    }
    .btntxt {
        display: flex;
        align-items: center;
        gap: 5px;
    }
    .btntxt > :global(span) { transition: color 160ms ease; }
    .iconbox {
        position: relative;
        flex-shrink: 0;
        width: 28px;
        height: 28px;
    }
    /* Glyphs keep their exported size; x/y place them inside the 28px box */
    .glyph {
        position: absolute;
        display: block;
        max-width: none;
        opacity: 0;
        transition: opacity 160ms ease;
    }
    .glyph.shown {
        opacity: 1;
    }
    /* The dark glyph takes on the fill color: grey on the light button, a dark accent shade on hover */
    .glyph.soft.shown {
        opacity: 0.5;
    }
    .btn.hovered .glyph.soft.shown {
        opacity: 0.6;
    }
    /* The arrow uses Figma's two blend layers. Blend modes inside an <img> SVG can't reach
       the button, so the same two layers are stacked here. */
    .glyph.burn {
        mix-blend-mode: color-burn;
    }
    .glyph.tint {
        mix-blend-mode: hard-light;
    }
    .glyph.tint.shown {
        opacity: 0.6;
    }

    /* Reduced motion: only the fades */
    @media (prefers-reduced-motion: reduce) {
        .btn, .btn.hovered, .btn:active, .btn::after { transform: none; }
        .btn::after { transition: opacity 160ms ease; }
    }
</style>
