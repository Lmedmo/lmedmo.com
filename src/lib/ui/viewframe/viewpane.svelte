<script lang="ts" module>
    // Default fade-in targets: the page header, then each section's heading and blocks
    export const DEFAULT_FX_TARGETS = ".headerbox > *, .section > .container > .headingbox, .section > .container > .contents > .blockbox > *";
</script>

<script lang="ts">
    import type { Snippet } from "svelte";
    import { untrack } from "svelte";
    import type { AppPageCfgTemp } from "#lib/config";
    import { innerWidth } from 'svelte/reactivity/window';
    import { AppConfig, AppState } from "#lib/config";
    import PageTiles from "./pagetiles.svelte";

    let {
        header,
        bodycontent,
        pagecfg,
        tileimgpath,
        fxtargets = DEFAULT_FX_TARGETS,
        fxkey,
    }: {
        header: Snippet,
        bodycontent: Snippet,
        pagecfg: AppPageCfgTemp,
        tileimgpath?: string,
        fxtargets?: string,
        fxkey?: string,     // when this changes (e.g. the open tab), blocks new to the page fade in as on load
    } = $props();

    let theme = $derived(AppState.theme);

    // Icon tiles move (pagetiles.svelte) in place of the still pattern
    let moving: boolean = $derived(Boolean(tileimgpath?.includes("/icontiles/")));

    // Load-in fade: the page header, each section heading and each block in a section fade up in
    // turn (a page can pass its own fxtargets selector list). Blocks already on screen play on
    // load with a stagger; blocks below the fold wait, held on their hidden first frame, until
    // they scroll into view, then fade in with a short stagger of their own.
    let pane: HTMLElement;
    const FX_STEP = 150;  // ms between blocks on load
    const FX_MAX = 900;   // longest load delay
    const FX_SCROLL_STEP = 100; // ms between blocks revealed together on scroll

    // Effects run after the DOM has updated but before it is painted, so new blocks never flash first
    $effect(() => {
        fxkey;
        return untrack(fadein);
    });

    function fadein(): (() => void) | undefined {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        // Skip matches nested inside another match (e.g. a section within a card), so nothing fades twice
        const all = Array.from(pane.querySelectorAll<HTMLElement>(fxtargets));
        const outer = all.filter(el => !all.some(other => other !== el && other.contains(el)));
        // Blocks that stayed (the page header) don't play again; ones still waiting do need a new observer
        const els = outer.filter(el => !el.classList.contains("vpfx") || el.classList.contains("fx-wait"));
        const canwait = "IntersectionObserver" in window;
        const waiting: HTMLElement[] = [];
        let i = 0;
        for (const el of els) {
            if (canwait && el.getBoundingClientRect().top > window.innerHeight) {
                el.classList.add("vpfx", "fx-wait");
                waiting.push(el);
            } else {
                el.style.animationDelay = `${Math.min(i++ * FX_STEP, FX_MAX)}ms`;
                el.classList.add("vpfx");
            }
        }
        if (waiting.length === 0) return;
        const io = new IntersectionObserver((entries) => {
            const shown = entries.filter(e => e.isIntersecting).map(e => e.target as HTMLElement);
            shown.forEach((el, n) => {
                el.style.animationDelay = `${n * FX_SCROLL_STEP}ms`;
                el.classList.remove("fx-wait");
                io.unobserve(el);
            });
        }, { rootMargin: "0px 0px -10% 0px" }); // start once a block is a little way onto the screen
        waiting.forEach(el => io.observe(el));
        return () => io.disconnect();
    }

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


<div class="viewpane" bind:this={pane} class:dark={theme === "dark"} class:mobile={mobileUIshown} class:moving style={panestyle}>
  {#if moving && tileimgpath}
    <PageTiles src={tileimgpath} />
  {/if}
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
    /* Load-in fade (see the script). `backwards` holds the hidden first frame through the delay and
       drops the animation afterwards, so no transform lingers on glass (backdrop-filter) elements. */
    @keyframes -global-vpfadein {
        from { opacity: 0; transform: translateY(12px); }
        to   { opacity: 1; transform: none; }
    }
    .viewpane :global(.vpfx) {
        animation: vpfadein 700ms cubic-bezier(0.22, 1, 0.36, 1) backwards;
    }
    .viewpane :global(.vpfx.fx-wait) {
        animation-play-state: paused;
    }

    /* Theme overlay colors: header fades from --vp-hdr-top to --vp-base, body continues from --vp-base */
    .viewpane {
        --vp-hdr-top: rgba(255, 255, 255, 0.10);
        --vp-base: rgb(252, 252, 252);
        --vp-body: linear-gradient(180deg, var(--vp-base) 0%, var(--vp-base) 10%, rgba(252, 252, 252, 0.90) 60%, rgba(252, 252, 252, 0.98) 95%, #fff 100%);
        /* Edges like the glass panes' (--glass-edges in +layout.svelte): a sharp bright line at the top and bottom with a
           soft glow inside it, a thin shaded line down the sides, and a fine outline */
        --vp-shadow: 0 0 1.5px 0 rgba(48, 48, 48, 0.28), 2px 4px 14px 0 rgba(48, 48, 48, 0.18);
        --vp-rim:
            inset 0 1.5px 1px -0.5px #FFFFFF,
            inset 0 -1.5px 1px -0.5px #FFFFFF,
            inset 0 10px 10px -7px rgba(255, 255, 255, 0.80),
            inset 0 -10px 10px -7px rgba(255, 255, 255, 0.65),
            inset 5px 0 7px -5px rgba(48, 48, 48, 0.22),
            inset -5px 0 7px -5px rgba(48, 48, 48, 0.22);
    }
    .viewpane.dark {
        --vp-hdr-top: rgba(48, 48, 48, 0.10);
        --vp-base: rgb(32, 32, 32);
        --vp-body: linear-gradient(180deg, var(--vp-base) 0%, var(--vp-base) 10%, rgba(32, 32, 32, 0.90) 60%, rgba(16, 16, 16, 0.98) 95%, #000 100%);
        --vp-shadow: 2px 4px 16px 0 rgba(0, 0, 0, 0.45); /* a true shadow; a grey one reads as a halo on the dark page */
        --vp-rim:
            inset 0 1.5px 1px -0.5px rgba(255, 255, 255, 0.42),
            inset 0 -1.5px 1px -0.5px rgba(255, 255, 255, 0.32),
            inset 0 10px 10px -7px rgba(255, 255, 255, 0.16),
            inset 0 -10px 10px -7px rgba(255, 255, 255, 0.12),
            inset 1px 0 1px 0 rgba(255, 255, 255, 0.10),
            inset -1px 0 1px 0 rgba(255, 255, 255, 0.10),
            inset 9px 0 12px -8px rgba(0, 0, 0, 0.60),
            inset -9px 0 12px -8px rgba(0, 0, 0, 0.60);
    }
    .viewpane.mobile {
        --vp-shadow: none; /* no glow behind the pane on mobile */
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
    .viewpane.moving::before { content: none; }
    /* The moving tiles, blended like the still ones. Their canvas draws them at 1 / 1.8 of full strength, which leaves
       room to light them up. */
    .viewpane :global(.pagetiles) {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        z-index: 0;
        border-radius: 28px; /* the pane's; when not at an end of the pane, these corners are off the screen */
        pointer-events: none;
        mix-blend-mode: var(--vp-tile-blend, plus-lighter);
        opacity: min(1, calc(var(--vp-tile-op, 0.18) * 1.8));
    }
    .viewpane.mobile :global(.pagetiles) {
        mix-blend-mode: var(--vp-tile-mblend, overlay);
        opacity: min(1, calc(var(--vp-tile-mop, 0.4) * 1.8));
    }
    /* The pane's edges, drawn over the content */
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
        overflow: clip; /* here and not on .viewpane, see the smooth corners below */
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

    /* Figma's corner smoothing at 60%: 1.6x the radius above, see "Smooth corners" in sectiontabs.svelte */
    /* Every layer draws its own. Nothing may clip to that shape: on a page this tall, Chrome then leaves out large parts of
       the background at 3x pixel density or when zoomed in. So .contentcanvas clips to the round corners, which lie just
       outside the smooth corners. */
    @supports (corner-shape: superellipse(1.78)) {
        .viewpane { border-radius: 44.8px; corner-shape: superellipse(1.78); }
        .viewpane::before, .viewpane::after { corner-shape: inherit; }
        .headerbox { border-radius: 44.8px 44.8px 0 0; corner-shape: superellipse(1.78); }
        .viewpane :global(.pagetiles) { border-radius: 44.8px; corner-shape: superellipse(1.78); }
        .bodybox { border-radius: 0 0 44.8px 44.8px; corner-shape: superellipse(1.78); }
    }
</style>
