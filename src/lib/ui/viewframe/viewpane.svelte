<script lang="ts">
    import type { Snippet } from "svelte";
    import type { AppPageCfgTemp } from "#lib/config";
    import { innerWidth } from 'svelte/reactivity/window';
    import { AppConfig, AppState } from "#lib/config";

    let {
        header,
        bodycontent,
        pagecfg,
        tileimgpath,
    }: {
        header: Snippet,
        bodycontent: Snippet,
        pagecfg: AppPageCfgTemp,
        tileimgpath?: string,
    } = $props();

    let theme = $derived(AppState.theme);

    // v4 viewpane layers, bottom to top:
    //   .viewpane       -> page gradient (pagecfg.colors.vpaneGrad)
    //   .viewpane::before -> page tile pattern (desktop: plus-lighter 18%, mobile: overlay 40%)
    //   .contentcanvas  -> holds the header and body
    //   .headerbox      -> top of the theme overlay gradient
    //   .bodybox        -> rest of the theme overlay gradient (seamless with the header's bottom stop)
    // Theme-specific overlay colors live in the CSS (.viewpane.dark).
    // The sidebar and mobile action bar float over the pane from +layout.svelte.
    let tilefx = $derived(pagecfg.colors.vpaneTile);
    let panestyle = $derived(
        `--vp-grad: ${pagecfg.colors.vpaneGrad}; --vp-tile: url(${tileimgpath});` +
        (tilefx?.blend ? ` --vp-tile-blend: ${tilefx.blend};` : "") +
        (tilefx?.opacity !== undefined ? ` --vp-tile-op: ${tilefx.opacity};` : "") +
        (tilefx?.mblend ? ` --vp-tile-mblend: ${tilefx.mblend};` : "") +
        (tilefx?.mopacity !== undefined ? ` --vp-tile-mop: ${tilefx.mopacity};` : "")
    );

    let deskminwidth = AppConfig.desktopminwidth;
    let vfwidth: number = $derived(innerWidth.current ? innerWidth.current : deskminwidth);
    let mobileUIshown: boolean = $derived(vfwidth < deskminwidth);
</script>


<div class="viewpane" class:dark={theme === "dark"} class:mobile={mobileUIshown} style={panestyle}>
    <div class="contentcanvas">
        <div class="headerbox">
            {@render header()}
        </div>
        <div class="bodybox">
            {@render bodycontent()}
        </div>
    </div>
</div>


<style>
    /* Theme overlay colors: header fades from --vp-hdr-top to --vp-base, body continues from --vp-base */
    .viewpane {
        --vp-hdr-top: rgba(255, 255, 255, 0.10);
        --vp-base: rgb(252, 252, 252);
        --vp-body: linear-gradient(180deg, var(--vp-base) 0%, var(--vp-base) 10%, rgba(252, 252, 252, 0.90) 60%, rgba(252, 252, 252, 0.98) 95%, #fff 100%);
        --vp-shadow: 1px 2px 8px 2px rgba(112, 112, 112, 0.30);
        --vp-rim: inset -2px -2px 3px 0 rgba(255, 255, 255, 0.50), inset 2px 2px 3px 0 rgba(255, 255, 255, 0.50);
    }
    .viewpane.dark {
        --vp-hdr-top: rgba(48, 48, 48, 0.10);
        --vp-base: rgb(32, 32, 32);
        --vp-body: linear-gradient(180deg, var(--vp-base) 0%, var(--vp-base) 10%, rgba(32, 32, 32, 0.90) 60%, rgba(16, 16, 16, 0.98) 95%, #000 100%);
        --vp-shadow: 1px 2px 8px 2px rgba(0, 0, 0, 0.40); /* a true shadow; the grey one read as a halo on the dark page */
    }
    .viewpane.mobile {
        --vp-shadow: none; /* no glow behind the pane on mobile */
        --vp-rim: inset 1px -1px 2px 0 rgba(255, 255, 255, 0.50), inset -2px 2px 3px 0 rgba(255, 255, 255, 0.45);
    }

    /* Layer 1: page gradient. Fills the width of .pagecontentbox. */
    .viewpane {
        position: relative; /* anchors the rim below */
        display: flex;
        box-sizing: border-box;
        align-items: flex-start;
        flex: 1 0 0;
        min-width: 0;
        align-self: stretch;
        border-radius: 28px;
        overflow: clip;
        background: var(--vp-grad);
        box-shadow: var(--vp-shadow);
        isolation: isolate; /* the tile blends with the page gradient only */
    }
    /* Layer 2: page tile pattern. Lives on the pane (not .contentcanvas, which is
       its own stacking context) so the blend mode reaches the gradient beneath it.
       Desktop: linear dodge (plus-lighter) at 18%; mobile: overlay at 40%. A page's colorset can
       override both (vpaneTile), e.g. Career, whose bright yellow those blends can't lighten. */
    .viewpane::before {
        content: "";
        position: absolute;
        inset: 0;
        z-index: 0;
        border-radius: inherit;
        pointer-events: none;
        background: var(--vp-tile) 0 0 / 204.8px 204.8px repeat;
        mix-blend-mode: var(--vp-tile-blend, plus-lighter);
        opacity: var(--vp-tile-op, 0.18);
    }
    .viewpane.mobile::before {
        mix-blend-mode: var(--vp-tile-mblend, overlay);
        opacity: var(--vp-tile-mop, 0.4);
    }
    /* Inner white rim, drawn over the content */
    .viewpane::after {
        content: "";
        position: absolute;
        inset: 0;
        z-index: 1;
        border-radius: inherit;
        pointer-events: none;
        box-shadow: var(--vp-rim);
    }
    .contentcanvas {
        position: relative;
        z-index: 1;
        display: flex;
        flex-direction: column;
        align-items: center;
        flex: 1 0 0;
        min-width: 0;
        align-self: stretch;
        border-radius: 28px;
    }
    /* Layer 3: theme overlay, split across header and body */
    /* Both boxes are stacking contexts (backdrop-filter), so .bodybox, coming later, would paint over
       the header's icon/title drop shadow where it overhangs the header's bottom edge. Lifting the
       header above the body keeps that shadow visible; the boxes don't otherwise overlap. */
    .headerbox {
        position: relative;
        z-index: 1;
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        align-self: stretch;
        background: linear-gradient(180deg, var(--vp-hdr-top), var(--vp-base));
        backdrop-filter: blur(4px);
    }
    .bodybox {
        display: flex;
        flex-direction: column;
        align-items: center;
        align-self: stretch;
        flex: 1 0 auto;
        padding-bottom: 80px;
        background: var(--vp-body);
        backdrop-filter: blur(2.5px);
    }
</style>
