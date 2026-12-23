<script lang="ts">
    import { asset } from '$app/paths';
    import type { AppIconTemp, AppThemeOpt } from '#lib/config';
    import { AppConfig, AppState } from '#lib/config';
    import { innerWidth } from 'svelte/reactivity/window';
    import type { PageTabTemp } from './index';
    import type { AssetPath } from '$app/types';

    let {
        tabs,
        selected = $bindable(tabs[0]?.label ?? '')
    }: {
        tabs: PageTabTemp[],
        selected?: string
    } = $props();

    let theme: AppThemeOpt = $derived(AppState.theme);
    let darkmode: boolean = $derived(theme === 'dark');
    function tabicon(icon: AppIconTemp) {
        let path = `${icon.pack}/${icon.key}.svg` as AssetPath;
        return asset(path);
    }

    // Desktop shows every label; mobile shows only the selected tab's label
    let width = $derived(innerWidth.current);
    let mobile: boolean = $derived(!!width && width < AppConfig.desktopminwidth);
</script>


<div class="pagetabs" class:dark={darkmode} class:mobile>
    <div class="tabpane">
      <div class="tabrow" role="tablist">
        {#each tabs as tab (tab.label)}
            {@const active = tab.label === selected}
            <button
                class="tab"
                class:active
                role="tab"
                aria-selected={active}
                aria-label={tab.label}
                title={tab.label}
                onclick={() => (selected = tab.label)}
            >
                <img class="icon" src={tabicon(tab.icon)} alt="" />
                {#if !mobile || active}
                    <span class="label">{tab.label}</span>
                {/if}
            </button>
        {/each}
      </div>
    </div>
</div>


<style>
    .pagetabs {
        display: flex;
        box-sizing: border-box;
        flex-direction: column;
        align-items: flex-start;
        /* Full width up to the max, and centered in the pane once the window is wider than that */
        align-self: center;
        width: 100%;
        max-width: 1300px;
        padding: 20px 12px 10px 12px;
    }
    .pagetabs.mobile { padding-right: 8px; }
    /* Desktop: same side padding as .section (85px clears the floating sidebar), with the tab pane
       centered in what's left, so it lines up with the section headings and cards */
    .pagetabs:not(.mobile) {
        align-self: stretch;
        max-width: none;
        align-items: center;
        padding: 20px 25px 10px 85px;
    }

    /* Glass pane holding the tabs */
    .tabpane {
        position: relative;
        display: flex;
        box-sizing: border-box;
        overflow: clip;
        border-radius: 15px;
        box-shadow: 2px 2px 8px 0 rgba(85, 85, 85, 0.15);
        max-width: 100%;
    }
    /* Row of tabs inside the glass pane (the pane's padding lives here so tab shadows aren't clipped) */
    .tabrow {
        position: relative;
        z-index: 1;
        display: flex;
        box-sizing: border-box;
        flex: 1 1 auto;
        min-width: 0;
        align-items: center;
        gap: 4px;
        padding: 4px 5px;
    }
    /* Mobile: tabs spread across the full width. No fixed gap (space-between spaces them), so the row
       fits phones down to ~390px; on narrower screens it scrolls sideways instead of overflowing the page. */
    .pagetabs.mobile { min-width: 0; }
    .pagetabs.mobile .tabpane { width: 100%; }
    .pagetabs.mobile .tabrow {
        justify-content: space-between;
        gap: 0;
        padding: 4px;
        overflow-x: auto;
        scrollbar-width: none;
    }
    .pagetabs.mobile .tabrow::-webkit-scrollbar { display: none; }
    .tabpane::before {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: inherit;
        background: rgba(255, 255, 255, 0.35);
        mix-blend-mode: overlay;
        backdrop-filter: blur(5px);
        pointer-events: none;
    }
    .tabpane::after {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: inherit;
        box-shadow:
            inset 1px 1px 1px 0 rgba(255, 255, 255, 0.25),
            inset -1px -1px 1px 0 rgba(255, 255, 255, 0.30);
        pointer-events: none;
    }
    .pagetabs.dark .tabpane::before {
        background: rgba(51, 51, 51, 0.40);
        mix-blend-mode: hard-light;
    }
    .pagetabs.dark .tabpane::after {
        box-shadow:
            inset 1px 1px 1px 0 rgba(255, 255, 255, 0.35),
            inset -1px -1px 1px 0 rgba(255, 255, 255, 0.35);
    }

    /* Individual tab. State (normal / selected) x theme (light / dark) x platform (desktop / mobile) */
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
        cursor: pointer;
        transition: background-color 120ms ease, box-shadow 120ms ease;
    }
    .pagetabs.dark .tab { color: #FFFFFF; }
    .tab:focus-visible { outline: 2px solid #0080FF; outline-offset: 2px; }

    /* Normal, mobile: icon only, with a soft drop shadow on the tab */
    .pagetabs.mobile .tab {
        padding: 4px;
        filter: drop-shadow(1px 1px 1.5px rgba(48, 48, 48, 0.15));
    }

    /* Normal, desktop hover (from the design): translucent glass fill, no drop shadow */
    @media (hover: hover) {
        .pagetabs:not(.mobile) .tab:not(.active):hover {
            background: radial-gradient(ellipse farthest-side at 50% 50%, rgba(255, 255, 255, 0.35) 0%, rgba(208, 208, 208, 0.35) 100%);
            backdrop-filter: blur(1.5px);
            filter: none;
        }
        .pagetabs.dark:not(.mobile) .tab:not(.active):hover {
            background: radial-gradient(
                ellipse farthest-side at 50% 50%,
                rgba(187, 187, 187, 0.35) 0%,
                rgba(136, 136, 136, 0.35) 50%,
                rgba(111, 111, 111, 0.35) 75%,
                rgba(85, 85, 85, 0.35) 100%
            );
        }
    }

    /* Normal, desktop: soft drop shadow on each tab */
    .pagetabs:not(.mobile) .tab { filter: drop-shadow(1px 1px 1.5px rgba(48, 48, 48, 0.15)); }

    /* Selected: glass pill (light) */
    .tab.active {
        cursor: default;
        background: radial-gradient(
            ellipse farthest-side at 50% 50%,
            rgba(255, 255, 255, 0.35) 0%,
            rgba(208, 208, 208, 0.35) 100%
        );
        box-shadow:
            1px 1px 3px 0 rgba(48, 48, 48, 0.15),
            inset 1px 1px 2px 0 rgba(255, 255, 255, 0.40),
            inset -1px -1px 2px 0 rgba(255, 255, 255, 0.40);
        backdrop-filter: blur(1.5px);
    }
    /* Selected: glass pill (dark) */
    .pagetabs.dark .tab.active {
        background: radial-gradient(
            ellipse farthest-side at 50% 50%,
            rgba(187, 187, 187, 0.35) 0%,
            rgba(136, 136, 136, 0.35) 50%,
            rgba(111, 111, 111, 0.35) 75%,
            rgba(85, 85, 85, 0.35) 100%
        );
        box-shadow:
            1px 1px 3px 0 rgba(48, 48, 48, 0.15),
            inset 1px 1px 2px 0 rgba(255, 255, 255, 0.40),
            inset -1px -1px 2px 0 rgba(255, 255, 255, 0.30);
    }
    /* Selected, mobile: the pill's own shadow replaces the icon drop shadow */
    .pagetabs.mobile .tab.active {
        gap: 6px;
        padding: 4px 10px 4px 4px;
        filter: none;
    }

    /* Selected, desktop (skills prototype): near-opaque frosted pill */
    .pagetabs:not(.mobile) .tab.active {
        background: radial-gradient(ellipse farthest-side at 50% 50%, rgba(242, 242, 242, 0.90) 0%, rgba(239, 239, 239, 0.90) 100%);
        box-shadow:
            1px 1px 3px 0 rgba(85, 85, 85, 0.20),
            inset 2px 2px 3px 0 rgba(255, 255, 255, 0.40),
            inset -1px -1px 3px 0 rgba(255, 255, 255, 0.40);
        filter: none;
    }
    .pagetabs.dark:not(.mobile) .tab.active {
        background: radial-gradient(
            ellipse farthest-side at 50% 50%,
            rgba(85, 85, 85, 0.80) 0%,
            rgba(60, 60, 60, 0.80) 50%,
            rgba(34, 34, 34, 0.80) 100%
        );
        box-shadow:
            2px 2px 3px 0 rgba(119, 119, 119, 0.25),
            inset 1px 1px 3px 0 rgba(255, 255, 255, 0.35),
            inset -1px -1px 3px 0 rgba(255, 255, 255, 0.30);
    }

    .icon {
        display: block;
        width: 26px;
        height: 26px;
        flex-shrink: 0;
    }
    .pagetabs.mobile .tab:not(.active) .icon {
        width: 25px;
        height: 25px;
    }
</style>
