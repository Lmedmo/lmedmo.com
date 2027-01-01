<script lang="ts">
    import { asset } from '$app/paths';
    import type { AssetPath } from '$app/types';
    import type { AppIconTemp, TextBlockCfgTemp } from "#lib/config";
    import { Txt } from "#lib/components";
    import { findicon, DEFAULT_ICON, FONTCFG_SONO, AppState } from "#lib/config";

    let { 
        url,
        labeltxt, 
        accentcolor,
        icon,
        iconkey
    }: { 
        url: string,
        labeltxt: string, 
        accentcolor: string,
        icon?: AppIconTemp,
        iconkey?: string, 
    } = $props();

    let btnicon: AppIconTemp = $derived.by(() => {
        if (icon) {
            return icon;
        } else if (iconkey) {
            return findicon(iconkey);
        } else {
            return DEFAULT_ICON;
        }
    });

    let txtstyle: TextBlockCfgTemp = $derived({
        fontlvloptvals: FONTCFG_SONO.cnav,
        fontfam: FONTCFG_SONO.fontfamily,
        color: "var(--label)", // set by state, in the style below
        fontstyle: "normal",
        txtalign: "center",
        shdwstyle: "",
        fxstyle: "",
    });

    let btniconsrc = $derived(asset(`${btnicon.pack}/${btnicon.key}.svg` as AssetPath));
</script>


<!-- Hover and keyboard focus: the icon glows in the accent color, and a tinted light pane grows in behind the label.
     Grows, sinks and fades like the other buttons (.glassbtn in +layout.svelte). -->
<a class="canvasnavbutton" class:dark={AppState.theme === "dark"} href={url} style:--accent={accentcolor}>
    <img class="icon" src={btniconsrc} alt={btnicon.alt} />

    <div class="labelbox">
        <Txt txt={labeltxt} txtstylecfg={txtstyle} />
    </div>
</a>


<style>
    .canvasnavbutton {
        --label: #4D4D4D;
        display: flex;
        flex-direction: column;
        min-width: 128px;
        max-width: 156px;
        align-items: center;
        gap: 8px;
        flex: 1 0 0;
        background: none;
        border: none;
        border-radius: 24px; /* only seen as the focus outline */
        cursor: pointer;
        text-decoration: none;
        -webkit-tap-highlight-color: transparent;
    }
    .canvasnavbutton.dark { --label: #FFFFFF; }
    .icon {
        display: flex;
        box-sizing: border-box;
        width: 96px;
        height: 96px;
        aspect-ratio: 1/1;
        border-radius: 24px;
        flex-shrink: 0;
        box-shadow: 2px 3px 7px 1px rgba(0, 0, 0, 0.20);
        transition: transform 130ms var(--spring), box-shadow 160ms ease; /* --spring is set in +layout.svelte */
    }
    .labelbox {
        position: relative;
        isolation: isolate; /* keeps the pane (z-index -1) inside the box */
        display: flex;
        padding: 3px 8px;
        justify-content: center;
        align-items: center;
        border-radius: 16px;
    }
    .labelbox > :global(span) { transition: color 160ms ease; }
    .labelbox::before {
        content: "";
        position: absolute;
        inset: 0;
        z-index: -1;
        border-radius: inherit;
        pointer-events: none;
        background:
            radial-gradient(50% 50% at 50% 50%, #e9e9e9d9 5%, #f0f0f0e6 60%, #f5f5f5bf 100%),
            color-mix(in srgb, var(--accent) 50%, transparent);
        background-blend-mode: hard-light, normal;
        box-shadow:
            2px 1.5px 4px 0 #ffffffe6 inset,
            -2px -2px 4px 0 #fffffff2 inset,
            -0.5px -1px 3px 0 #00000026 inset,
            0 0 5px 2px color-mix(in srgb, var(--accent) 25%, transparent),
            -2px -1px 10px 0 #fffffff5,
            5px 5px 10px 0 #90909033;
        -webkit-backdrop-filter: blur(2px);
        backdrop-filter: blur(2px);
        opacity: 0;
        transform: scale(0.8);
        transition: opacity 90ms ease, transform 150ms var(--spring);
    }

    /* Only with a real pointer: on touch screens hover would stick after a tap.
       The label sits on a light pane now, so it gets the accent color in both themes. */
    @media (hover: hover) {
        .canvasnavbutton:hover { --label: hsl(from var(--accent) h calc(s - 20) calc(l - 8)); }
        .canvasnavbutton:hover .icon { transform: scale(1.04); box-shadow: 0 0 8px 2px color-mix(in srgb, var(--accent) 45%, transparent); }
        .canvasnavbutton:hover .labelbox::before { opacity: 1; transform: none; }
    }
    .canvasnavbutton:focus-visible {
        --label: hsl(from var(--accent) h calc(s - 20) calc(l - 8));
        outline: 2px solid #0080FF;
        outline-offset: 2px;
    }
    .canvasnavbutton:focus-visible .icon { box-shadow: 0 0 8px 2px color-mix(in srgb, var(--accent) 45%, transparent); }
    .canvasnavbutton:focus-visible .labelbox::before { opacity: 1; transform: none; }

    /* After hover, to win over it */
    .canvasnavbutton:active .icon {
        transform: scale(0.95);
        transition-duration: 60ms;
    }

    /* Reduced motion: only the fades */
    @media (prefers-reduced-motion: reduce) {
        .labelbox::before { transform: none; transition: opacity 160ms ease; }
        .canvasnavbutton .icon, .canvasnavbutton:hover .icon, .canvasnavbutton:active .icon { transform: none; }
    }
</style>