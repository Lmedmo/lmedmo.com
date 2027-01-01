<script lang="ts">
    import { asset } from '$app/paths';
    import { page } from "$app/state";
    import type { AssetPath } from '$app/types';
    import type { AppIconTemp, AppPageCfgTemp, AppThemeOpt } from "#lib/config";
    import type { LinkTemp } from "#lib/data";
    import { innerWidth } from 'svelte/reactivity/window';
    import { AppConfig, getPageByUrl, AppState } from "#lib/config";
    import { Iconblock } from '#lib/components';
    import { TbarNavBtn, TbarLinkBtn, TbarBtnDrawer, TbarLinkDrawer } from "#lib/ui";
    import { barcutout, maskcutout } from '../cutout';

    let {
        title,
        pages,
        links
    }: {
        title: string,
        pages: AppPageCfgTemp[],
        links: LinkTemp[]
    } = $props();

    let deskminwidth = AppConfig.desktopminwidth;
    let theme: AppThemeOpt = $derived(AppState.theme);
    let appicon = $derived(theme === "light" ? AppConfig.iconLight : AppConfig.iconDark);
    let appiconsrc = $derived(asset(`${appicon.pack}/${appicon.key}.svg` as AssetPath));
    let tbwidth = $derived(innerWidth.current);
    let showdesktopstyle = $derived(tbwidth && tbwidth >= deskminwidth);
    let style = $derived(showdesktopstyle ? "justify-content: space-between;" : "justify-content: flex-start;");
    let darkmode: boolean = $derived(theme === "dark");

    // The tabs are in the middle of the titlebar. When the links and the settings button don't fit to the right of them,
    // the links roll up into a button with a drawer.
    const MIN_GAP = 16; // px between the tabs and what is beside them
    let barwidth: number = $state(0);
    let navwidth: number = $state(0);
    let titlewidth: number = $state(0);
    // .rightgroup's width with all links shown: the settings button, the gap, and the links pane (see the CSS),
    // plus the titlebar's own padding
    let rightwidth: number = $derived(48 + 12 + (links.length * 40 + (links.length - 1) * 10 + 2 * 10) + 9);
    let beside: number = $derived(barwidth / 2 - navwidth / 2 - MIN_GAP); // room on each side of the centered tabs
    let linksrolledup: boolean = $derived(beside < rightwidth);
    // The home page's title is wide: in the narrowest windows the tabs make way for it, into the room the links left
    let navshift: number = $derived(Math.max(0, titlewidth + 9 - beside));

    let url = $derived(page.url.pathname);
    
    let currentPage: AppPageCfgTemp = $derived(getPageByUrl(url));
    let pageicon: AppIconTemp = $derived(currentPage.iconset.alt);

    // Mobile pages with sections: the fill and blur grow over the last 40px before the section bar sticks below the
    // titlebar, and then reach down to the bar's bottom edge. They leave an opening for the bar itself.
    const HEIGHT = 64;      // px, the titlebar
    const GROW_OVER = 40;   // px of scrolling
    let bar = $derived(AppState.sectionbar);
    let grown: number = $derived(bar ? Math.min(Math.max(1 - (bar.top - HEIGHT) / GROW_OVER, 0), 1) : 0);
    // The fill is gone 65% of the way down, so it is taller than the part that shows; the blur ends just below the bar
    let fillheight: number = $derived(bar ? HEIGHT + grown * (bar.bottom / 0.65 - HEIGHT) : HEIGHT);
    let blurheight: number = $derived(bar ? HEIGHT + grown * (bar.bottom + 12 - HEIGHT) : HEIGHT);
    let fillcutout = $derived(bar && grown > 0 ? barcutout(bar, tbwidth ?? 0, fillheight) : undefined);

    // The mask fades the blur out. Full strength over the top 35%, or 55% behind both bars, so text between them is
    // blurred too.
    let fade = $derived(`linear-gradient(180deg, #000 ${35 + 20 * grown}%, transparent 100%)`);
    let blurmask: string = $derived(bar && grown > 0 ? maskcutout(fade, bar) : fade);

    let mainpgs: AppPageCfgTemp[] = $derived(pages.filter((pg) => pg.parent === 0));
</script>


<!-- Fill behind the titlebar (desktop and mobile, Figma 2040:9723). It is a sibling rather than the titlebar's
     own background because the sticky titlebar is an isolated layer, so a blend mode set inside it could not
     mix with the page behind. -->
<div class="tbarblur" aria-hidden="true" style="--h: {blurheight}px; mask: {blurmask};"></div>
<div class="tbarfill" class:dark={darkmode} aria-hidden="true" style:--h="{fillheight}px" style:clip-path={fillcutout}></div>

<div class="titlebar" class:dark={darkmode} class:desktop={showdesktopstyle} {style} bind:offsetWidth={barwidth}>
    <div class="pane glasspane titleboxpane" class:withtxt={currentPage.id === 0} bind:offsetWidth={titlewidth}>
        <img class="icon" src={appiconsrc} alt={appicon.alt} />

        <div class="separatorbox">
            <div class="separator"></div>
        </div>

        {#if (currentPage.id !== 0)}
            <Iconblock icon={pageicon} style={"tbar"} />
        {:else}
            <span class="titletxt">{title}</span>
        {/if}
    </div>

  {#if showdesktopstyle}
    <div class="pane glasspane tbarnavpane" style:margin-left="{navshift}px" bind:offsetWidth={navwidth}>
        {#each mainpgs as p}
            <TbarNavBtn tabpagecfg={p} activpgcfg={currentPage} />
        {/each}
    </div>

    <div class="rightgroup">
        <TbarBtnDrawer />
      {#if linksrolledup}
        <TbarLinkDrawer {links} />
      {:else}
        <div class="pane glasspane tbarlinkpane">
            {#each links as link}
                <TbarLinkBtn type={link.type} url={link.url} />
            {/each}
        </div>
      {/if}
    </div>
  {/if}
</div>


<style>
    .titlebar {
    /* Positioning */
        position: sticky;
        z-index: 10; /* stay above the scrolling page content */
        top: 0px;
        left: 0px;
        right: 0px;
    /* Layout (mobile: 9 / 9 / 7 / 9, desktop: 8 / 9) */
        display: flex;
        box-sizing: border-box;
        align-items: center;
        align-self: stretch;
        padding: 9px 9px 7px;
    }
    .titlebar.desktop { padding: 8px 9px; }

    /* Blends the page into the browser UI: solid at the top edge, gone 65% of the way down.
       Sticks with the titlebar, takes no space (the negative margin), sits under the titlebar's panes
       and ignores clicks. Its height (--h, see the script) is normally 64px = titlebar height on both layouts
       (desktop 8px + 48px pane + 8px, mobile 9px + 48px pane + 7px). */
    .tbarfill {
        position: sticky;
        z-index: 9;
        top: 0;
        align-self: stretch;
        height: var(--h);
        margin-bottom: calc(-1 * var(--h));
        pointer-events: none;
        background: linear-gradient(180deg,
            rgb(235, 235, 235) 0%,
            rgba(224, 224, 224, 0.80) 25%,
            rgba(224, 224, 224, 0) 65%);
        mix-blend-mode: soft-light;
    }
    /* Dark: a plain (normal-blend) fade to near-black. Not color-burn: WebKit (Safari and every
       iOS browser) burns any partly transparent pixel to solid black, which turned the fade into
       a hard-edged black bar at the top of the page. */
    .tbarfill.dark {
        background: linear-gradient(180deg,
            rgba(12, 12, 12, 0.92) 0%,
            rgba(12, 12, 12, 0.70) 25%,
            rgba(12, 12, 12, 0.30) 45%,
            rgba(12, 12, 12, 0) 65%);
        mix-blend-mode: normal;
    }

    /* Progressive blur under the titlebar: content scrolling up is blurred most at the top edge and
       less further down, then not at all. A sibling of .tbarfill (not its ::before) so the blur
       isn't caught up in the fill's blend mode. -webkit- prefixes for older iOS/Safari. */
    .tbarblur {
        position: sticky;
        z-index: 8;
        top: 0;
        align-self: stretch;
        height: var(--h);
        margin-bottom: calc(-1 * var(--h));
        pointer-events: none;
        -webkit-backdrop-filter: blur(6px);
        backdrop-filter: blur(6px);
        /* The mask that fades it out is set in the script (blurmask) */
    }

    /* Shared by titleboxpane, tbarnavpane and tbarlinkpane. Their glass is .glasspane in +layout.svelte. */
    .pane {
        display: flex;
        box-sizing: border-box;
        justify-content: center;
        align-items: center;
        border-radius: 28px;
    }

    /* titleboxpane: app icon | separator | page icon (or title text on the home page) */
    .titleboxpane {
        padding: 4px 15px;
        gap: 8px;
    }
    .titleboxpane.withtxt {
        padding: 4px 12px;
        gap: 10px;
    }
    .titletxt {
        color: #404040;
        font-family: 'Mulish', sans-serif;
        font-size: 18px;
        font-weight: 490;
        letter-spacing: 0.01em;
        font-feature-settings: "case" 1, "liga" 0;
        white-space: nowrap;
    }
    .titlebar.dark .titletxt { color: #FFFFFF; }

    /* tbarnavpane */
    .tbarnavpane {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        padding: 4px 5px;
        gap: 10px;
    }

    /* Right side: button drawer + link pane */
    .rightgroup {
        display: flex;
        align-items: flex-start;
        gap: 12px;
    }
    .tbarlinkpane {
        padding: 4px 10px;
        gap: 10px;
    }

    .icon {
        display: flex;
        width: 40px;
        height: 40px;
        box-sizing: border-box;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        flex-shrink: 0;
    }
    /* 1px divider with a 2px trailing gutter (3px wide in the design) */
    .separatorbox {
        display: flex;
        padding: 4px 2px 4px 0;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        align-self: stretch;
    }
    .separator {
        display: flex;
        width: 1px;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        flex: 1 0 0;
        border-radius: 0.5px;
        background: #888888;
        box-shadow:
            1px 1px 1.5px 0 rgba(0, 0, 0, 0.20),
            inset 0.25px 0.25px 0.3px 0 rgba(248, 248, 248, 0.60),
            inset -0.25px -0.25px 0.3px 0 rgba(48, 48, 48, 0.32);
    }
    .titlebar.dark .separator { box-shadow: none; }
</style>
