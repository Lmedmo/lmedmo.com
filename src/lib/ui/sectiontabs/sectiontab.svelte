<!-- One section's tab: its icon and label. In the desktop row and the menu it is a button; in the bar it only shows
     which section is open. -->
<script lang="ts">
    import type { PageTabTemp } from './index';
    import { iconsrc } from './shared';

    let {
        tab,
        place,
        active = false,
        onclick = undefined
    }: {
        tab: PageTabTemp,
        place: "row" | "bar" | "menu",
        active?: boolean,
        onclick?: () => void
    } = $props();
</script>


{#snippet face()}
    <span class="tabface btnface">
      {#if tab.icon}
        <img class="icon" src={iconsrc(tab.icon)} alt="" />
      {/if}
        <span class="label">{tab.label}</span>
    </span>
{/snippet}

{#if place === "bar"}
    <div class="tab inbar active" class:noicon={!tab.icon}>{@render face()}</div>
{:else if place === "row"}
    <button class="tab inrow glassbtn" class:active class:raised={active} class:noicon={!tab.icon}
        role="tab" aria-selected={active} aria-label={tab.label} title={tab.label} {onclick}
    >
        {@render face()}
    </button>
{:else}
    <button class="tab inmenu glassbtn" class:active class:raised={active} class:noicon={!tab.icon}
        type="button" aria-current={active ? "true" : undefined} {onclick}
    >
        {@render face()}
    </button>
{/if}


<style>
    /*~ All places ------------------------------------------------------------- */
    /* Individual tab: in the desktop row, and in the bar and its menu */
    .tab {
        position: relative;
        z-index: 1;
        display: flex;
        flex-shrink: 0;
        align-items: center;
        gap: 6px;
        padding: 4px 10px 4px 4px;
        border: 0;
        border-radius: 11px;
        background: transparent;
        color: #202020;
        font-family: 'Mulish', sans-serif;
        font-size: 16px;
        font-weight: 600;
        font-feature-settings: "case" 1, "liga" 0;
        white-space: nowrap;
    }
    .tabface {
        display: flex;
        flex-direction: inherit;
        align-items: center;
        gap: inherit;
    }
    .tab:not(.active) .tabface { filter: drop-shadow(1px 1px 1.5px rgba(48, 48, 48, 0.15)); }
    :global(.dark) .tab { color: #FFFFFF; }

    /* Hover, focus and press are .glassbtn in +layout.svelte, and the selected tab is a raised one. That glass is behind the
       whole tab, except in the mobile menu: there, only behind the icon (.tab.inmenu::before). */

    /* Text only: even side padding, and as tall as a tab with an icon */
    .tab.noicon {
        min-height: 34px;
        padding: 4px 10px;
    }

    .icon {
        display: block;
        width: 26px;
        height: 26px;
        flex-shrink: 0;
    }

    /*~ Desktop row ------------------------------------------------------------- */
    .tab.inrow {
        --press: 0.96;
        height: 40px;
        padding: 0 15px 0 5px;
        gap: 8px;
        border-radius: 13px; /* 30px icon with 5px above and below; see "Smooth corners" below */
        font-size: 18px;
        letter-spacing: 0.02em;
    }
    /* Not selected: a lighter label, and a bit faded until hovered, focused or pressed */
    .tab.inrow:not(.active) { font-weight: 500; }
    /* --faded: about as low as it can go. Below 0.62 (light) or 0.46 (dark) the contrast drops under 4.5:1, the minimum
       for readable text. */
    .tab.inrow .label { transition: opacity 130ms ease; }
    .tab.inrow:not(.active, :focus-visible, :active) .label { opacity: var(--faded); }
    @media (hover: hover) {
        .tab.inrow:not(.active):hover .label { opacity: 1; }
    }
    .tab.inrow.noicon { padding: 0 18px; }
    .tab.inrow .icon { width: 30px; height: 30px; }

    /*~ Bar ------------------------------------------------------------- */
    .tab.inbar {
        height: 44px;
        padding: 0 20px 0 6px;
        gap: 10px;
        border-radius: 12px; /* 32px icon with 6px above and below */
        font-size: 18px;
    }
    :global(.dark) .tab.inbar, :global(.dark) .tab.inrow { font-weight: 400; } /* light text on dark looks bolder */
    :global(.dark) .tab.inrow:not(.active) { font-weight: 300; }
    .tab.inbar.noicon { padding: 0 20px; }
    /* Not a button, so not a .glassbtn, but it looks like a raised one (+layout.svelte) */
    .tab.inbar.active {
        background: var(--hover-fill);
        box-shadow: var(--raise), var(--hover-edges);
    }
    .tab.inbar .icon { width: 32px; height: 32px; }

    /*~ Menu ------------------------------------------------------------- */
    /* Icon with the label centered below it. The label keeps the tabs' 16px; a long one makes its tile a bit wider. */
    .tab.inmenu {
        box-sizing: border-box;
        justify-self: center;
        width: max-content;
        min-width: var(--tile);
        height: var(--tile);
        flex-direction: column;
        gap: calc(var(--pad) + 3px);
        padding: var(--pad) 2px 0 2px;
        border-radius: 16px; /* only seen as the focus outline */
        line-height: 18px;
    }
    .tab.inmenu:not(.active) { font-weight: 350; } /* the selected one keeps the tabs' 600 */
    .tab.inmenu .icon {
        width: var(--icon);
        height: var(--icon);
        filter: drop-shadow(2px 3px 4px rgba(0, 0, 0, 0.20));
    }
    /* The glass is behind the icon only */
    .tab.inmenu::before {
        inset: 0 auto auto auto;
        left: calc(50% - var(--icon) / 2 - var(--pad));
        width: calc(var(--icon) + 2 * var(--pad));
        height: calc(var(--icon) + 2 * var(--pad));
        border-radius: calc(0.266 * var(--icon) + var(--pad));
    }

    .tab.inmenu.noicon {
        height: 44px;
        min-width: 0;
        min-height: 0;
        justify-content: center;
        padding: 0 6px;
    }
    .tab.inmenu.noicon::before { inset: 4px 0; width: auto; height: auto; border-radius: 14px; }

    /*~ Smooth corners --------------------------------------------------------- */
    /* Figma's corner smoothing at 60%: the curve starts 1.6x as far from the corner, and bends gradually, yet passes
       through the same point in its middle. Browsers without corner-shape keep the round corners above.
       superellipse(1.78) is that curve at 1.6x the radius. A low pane only has room for half its height; the lower numbers
       make up for that, again so that the middle of the curve stays where it was. */
    @supports (corner-shape: superellipse(1.78)) {
        .tab.inrow                      { border-radius: 20px; corner-shape: superellipse(1.72); }
        .tab.inbar                      { border-radius: 20px; corner-shape: superellipse(1.67); }
        .tab.inmenu                     { border-radius: 25.6px; corner-shape: superellipse(1.78); }
        .tab.inmenu::before             { border-radius: calc(1.6 * (0.266 * var(--icon) + var(--pad))); corner-shape: superellipse(1.78); }
        .tab.inmenu.noicon::before      { border-radius: 18px; corner-shape: superellipse(1.42); }
    }
</style>
