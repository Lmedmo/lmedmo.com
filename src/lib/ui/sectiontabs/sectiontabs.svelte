<!-- Switches between the sections of a page.
     Desktop: a row of tabs. Once it has scrolled off the top, it reappears docked at the bottom of the window, and comes to
     rest below the end of the content, with buttons to the previous and next section beside it. A button next to it goes back to the top.
     Mobile, and desktop windows too narrow for the row: a bar with the open section on the left and a grid button on the
     right that opens a menu of all sections, three to a row, over the blurred page content; it sticks below the titlebar
     while the page scrolls. -->
<script lang="ts">
    import { flushSync, tick, untrack } from 'svelte';
    import { goto } from '$app/navigation';
    import { asset } from '$app/paths';
    import { page } from '$app/state';
    import type { AppIconTemp, AppThemeOpt } from '#lib/config';
    import {
        AppConfig, AppState, ismobile, GRID_D_NOFILL_ICON, GRID_L_NOFILL_ICON, GRID_DOL_ICON, GRID_LOD_ICON
    } from '#lib/config';
    import { prefersReducedMotion } from 'svelte/motion';
    import type { PageTabTemp } from './index';
    import type { AssetPath } from '$app/types';
    import { BAR_RADIUS, barcutout } from '../cutout';
    import { neighbors, tabhash, type SectionStop } from './sectionorder';
    import SectionNavBtn from './sectionnavbtn.svelte';

    let {
        tabs,
        selected = $bindable(tabs[0]?.label ?? '')
    }: {
        tabs: PageTabTemp[],
        selected?: string
    } = $props();

    //~ Link to a tab ------------------------------------------------------------- */
    // The open tab is in the URL ("/resume/projects#systems"), so it can be linked to and is kept on reload.
    // No hash, or one that matches no tab (say, after a rename), opens the first tab.

    // URL to tab: when the page opens, and when the hash changes while it is open. Runs before the first
    // render, so a linked page doesn't show the first tab for a moment.
    $effect.pre(() => {
        const hash = page.url.hash.toLowerCase();
        untrack(() => (selected = (tabs.find((t) => tabhash(t.label) === hash) ?? tabs[0])?.label ?? ""));
    });

    // Tab to URL. Replaces the history entry, so Back leaves the page instead of going through every tab.
    // `reset: false` keeps the scroll position and focus.
    function opentab(label: string) {
        selected = label;
        goto(tabhash(label), { replace: true, reset: false });
    }

    let theme: AppThemeOpt = $derived(AppState.theme);
    let darkmode: boolean = $derived(theme === 'dark');
    function tabicon(icon: AppIconTemp) {
        let path = `${icon.pack}/${icon.key}.svg` as AssetPath;
        return asset(path);
    }

    let mobile: boolean = $derived(ismobile());
    let current: PageTabTemp | undefined = $derived(tabs.find((t) => t.label === selected));

    //~ Desktop row ------------------------------------------------------------- */
    // Too many tabs for the window? They don't shrink or scroll: the mobile bar takes their place (`compact`).
    let compact: boolean = $state(false);
    let showbar: boolean = $derived(mobile || compact);

    // px to keep free on each side of the docked tabs, which are in the middle of the page. The right side needs the most:
    // a gap (6), the button to the top (50), another gap, the button to the next section, and the space beside the cards (35).
    const BESIDE = 6 + 50 + 6 + 50 + 35;
    let needed = 0; // px the page must be wide for that; both rows switch at the same width

    let pagetabsel: HTMLElement | undefined = $state(); // always there on desktop, also without tabs in it
    let fontsready: boolean = $state(false);

    const fits = () => (pagetabsel?.clientWidth ?? 0) >= needed;

    // On the first row: measures the tabs, and again when another one is picked (the selected label is bolder, so wider)
    // or the fonts have loaded. Before the row is painted, so it doesn't show for a moment.
    function measure(row: HTMLElement) {
        void [selected, fontsready];
        const observer = new ResizeObserver(() => {
            needed = row.scrollWidth + 10 + 2 * BESIDE; // 10: the pane's padding
            if (!fits()) flushSync(() => (compact = true));
        });
        observer.observe(row.closest(".pagetabs")!);
        return () => observer.disconnect();
    }

    // Back from the bar to the tabs once there is room for them, and once the fonts have loaded, to measure them again
    function watchroom(node: HTMLElement) {
        const observer = new ResizeObserver(() => { if (fits()) compact = false; });
        observer.observe(node);
        let gone = false;
        document.fonts.ready.then(() => {
            if (gone) return;
            compact = false;
            fontsready = true;
        });
        return () => { gone = true; observer.disconnect(); };
    }

    //~ Desktop dock ------------------------------------------------------------- */
    // A second row of tabs at the end of the page content. `position: sticky` holds it at the bottom of the window until
    // the end of the content scrolls into view; there it comes to rest. It shows while the first row is off the screen.
    const DOCK_BOTTOM = 20; // px between the docked tabs and the bottom of the window
    const DOCK_HEIGHT = 50;
    const DOCK_GAP = 43;    // px above the dock at rest: 70px below the last card, which has 27px of space under it (section.svelte)
    const GONE = 32;        // px from the top: the row counts as gone once the titlebar covers it this far

    let homeel: HTMLElement | undefined = $state(); // the row in its own place
    let dockel: HTMLElement | undefined = $state();
    let docked: boolean = $state(false);    // the docked tabs are shown
    let atend: boolean = $state(false);     // the dock has come to rest
    let dockfill: number = $state(0);       // 0 to 1: how strong the fill behind the docked tabs is
    let dockless: boolean = $state(false);  // short page: the first row is still on the screen at the end, so only the buttons show

    let around = $derived(neighbors(AppState.page.url, tabs.map((t) => t.label), selected));
    let showstops: boolean = $derived(atend && (docked || dockless));

    function updatedock() {
        if (!dockel) return;
        // With the bar, which never leaves the screen, there are no docked tabs, only the buttons
        const bottom = homeel?.getBoundingClientRect().bottom ?? Infinity;
        const left = document.documentElement.scrollHeight - window.innerHeight - window.scrollY; // still to scroll
        docked = bottom <= GONE;
        dockless = bottom - left > GONE;
        // How far the dock still is from its resting place, below the content's last element
        const content = dockel.previousElementSibling?.getBoundingClientRect().bottom ?? 0;
        const torest = content + DOCK_GAP + DOCK_HEIGHT - (window.innerHeight - DOCK_BOTTOM);
        atend = torest < -1;
        // At rest there is nothing left to fade out behind it: the fill goes away as the last card moves clear of the tabs
        dockfill = docked ? Math.min(Math.max(torest / 70, 0), 1) : 0;
    }

    // Moves the dock from the tabs to the end of the page content, and follows that content's height
    function toend(node: HTMLElement) {
        const body = node.closest(".pagetabs")?.parentElement;
        if (!body) return;
        body.append(node);
        const observer = new ResizeObserver(updatedock);
        observer.observe(body);
        return () => { observer.disconnect(); node.remove(); };
    }

    // A docked tab. From the dock the reader is far down the page: go back up to the tabs, so the new section is read from its start
    async function pickfromdock(label: string) {
        if (label === selected || !homeel) return;
        const refocus = dockel?.contains(document.activeElement);
        const top = homeel.getBoundingClientRect().top;
        if (top < TITLEBAR) window.scrollBy({ top: top - TITLEBAR - 12, behavior: "instant" });
        opentab(label);
        updatedock();
        await tick();
        // The dock is gone now; the keyboard carries on from the same tab in the first row
        if (refocus) homeel?.querySelector<HTMLElement>(".active")?.focus({ preventScroll: true });
    }

    // The buttons to the previous and next section: these go to the very top of the page, as they do for another page.
    // That is a plain link, and so is a click that opens a new tab or window.
    async function pickstop(e: MouseEvent, stop: SectionStop) {
        if (!stop.section || e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        const keyboard = e.detail === 0;
        window.scrollTo({ top: 0, behavior: "instant" });
        opentab(stop.section);
        updatedock();
        await tick();
        // The button is gone now; the keyboard carries on from the tabs at the top, or the bar's menu button
        if (keyboard) (homeel?.querySelector<HTMLElement>(".active") ?? gridbtn)?.focus({ preventScroll: true });
    }

    // The button back to the top. It goes away on the way up; then the keyboard carries on from the tabs in the first row.
    let refocus = false;
    function totop(e: MouseEvent) {
        refocus = e.detail === 0; // pressed with the keyboard
        window.scrollTo({ top: 0, behavior: prefersReducedMotion.current ? "instant" : "smooth" });
    }
    $effect(() => {
        if (docked || !refocus) return;
        refocus = false;
        homeel?.querySelector<HTMLElement>(".active")?.focus({ preventScroll: true });
    });

    //~ Bar and menu ------------------------------------------------------------- */
    const TITLEBAR = 64;    // px; the bar sticks right below it (--stick in the CSS)
    let menubottom: number = $derived(mobile ? 84 : 24); // px at the bottom of the screen that the menu keeps clear of: the action bar
    const MENU_GAP = 8;     // px at least between bar and menu
    const GRIDBTN = 48;     // px; the grid button, 5px from the bar's right end
    const LABEL_H = 58;     // px; the label above the menu
    const LABEL_GAP = 30;   // px between label and menu, and at least 12 on a short screen
    const OPEN_MS = 280;
    const CLOSE_MS = 220;

    let startel: HTMLElement | undefined = $state();    // its bottom edge is where the bar sits when not stuck
    let gridbtn: HTMLButtonElement | undefined = $state();
    let barel: HTMLElement | undefined = $state();      // keeps the bar's place in the page
    let barpane: HTMLElement | undefined = $state();    // the bar itself; in the menu's layer while that is shown
    let layer: HTMLElement | undefined = $state();
    let shade: HTMLElement | undefined = $state();
    let menuel: HTMLElement | undefined = $state();
    let menugrid: HTMLElement | undefined = $state();   // the part of the menu that scrolls on a very low screen
    let labelel: HTMLElement | undefined = $state();
    let menuopen: boolean = $state(false);  // also the button's selected state, so it stays true until the menu is gone
    let layershown: boolean = $state(false);
    let closing = false;
    let menutop: number = $state(0);        // px from the top of the screen where the menu's space starts
    let barstyle: string = $state("");       // the bar's place in the layer
    let labelgap: number = $state(LABEL_GAP);
    let labelshown: boolean = $state(true);
    let shadecutout: string | undefined = $state();

    let pageicon: AppIconTemp = $derived(AppState.page.iconset.std);

    let gridicon: AppIconTemp = $derived(darkmode ? GRID_L_NOFILL_ICON : GRID_D_NOFILL_ICON);
    let gridselicon: AppIconTemp = $derived(darkmode ? GRID_DOL_ICON : GRID_LOD_ICON);

    // The row of tabs has no menu: if the window grows while it is open, the button must not come back selected
    $effect(() => {
        if (showbar) return;
        menuopen = layershown = closing = false;
        barstyle = "";
    });

    // Runs on scroll. Widens the bar on its way up, from the page content's width at home to the titlebar's width once
    // it sticks, and tells the titlebar where the bar is once it comes near, so the titlebar's fill can extend behind it.
    function updatebar() {
        if (barel && startel) {
            const travel = startel.getBoundingClientRect().bottom + window.scrollY - TITLEBAR; // home to sticking
            const grow = Math.min(Math.max(window.scrollY / travel, 0), 1);
            barel.style.setProperty("--grow", String(grow)); // set directly: the bar is measured right after
        }
        const bar = showbar ? barel?.getBoundingClientRect() : undefined;
        AppState.sectionbar = bar && bar.top < TITLEBAR + 40
            ? { left: bar.left, right: bar.right, top: bar.top, bottom: bar.bottom }
            : undefined;
    }
    $effect(() => {
        updatebar();
        return () => (AppState.sectionbar = undefined);
    });

    // Moves the menu's layer out of the page content to the layout's root, where it lies above the content but below
    // the titlebar and action bar (their z-index is higher). The section bar is part of the content and would be blurred
    // with it, so it moves into the layer while the menu is open (see openmenu).
    function toroot(node: HTMLElement) {
        node.closest(".f0")?.append(node);
        return () => node.remove();
    }

    // The bar when it sticks. Mobile: at the titlebar's width, 4px from the page's edges. Desktop: it keeps its width.
    function fullbar(): { left: number, width: number } {
        if (!mobile && barel) return barel.getBoundingClientRect();
        const page = barel?.parentElement?.getBoundingClientRect();
        return page ? { left: page.left + 4, width: page.width - 8 } : { left: 0, width: 0 };
    }

    // Puts the bar, at full width, right below the titlebar, where it also sticks, and the menu in the space between it and the action bar
    function placemenu() {
        if (!barel || !menugrid) return;
        const full = fullbar();
        barstyle = `left: ${full.left}px; top: ${TITLEBAR}px; width: ${full.width}px;`;
        menutop = TITLEBAR + barel.offsetHeight + MENU_GAP;
        // Too little room on a short screen: first the gap gets smaller, then the label is left out
        const height = window.innerHeight - menubottom - menutop;
        const gap = Math.min(height - LABEL_H - menugrid.scrollHeight, LABEL_GAP);
        labelshown = gap >= 12;
        labelgap = labelshown ? gap : 0;
        // Only the page content is blurred: the desktop sidebar gets an opening, where it can also be clicked
        const sidebar = mobile ? undefined : document.querySelector(".sidebarBox .buttonbar")?.getBoundingClientRect();
        shadecutout = sidebar && barcutout(sidebar, window.innerWidth, window.innerHeight, 32); // 32: its radius (sidebar-menu.svelte)
    }

    // Grows the menu and its label out of the grid button, or shrinks them back into it, while the blur behind it fades in or out.
    // The bar moves along: up from its place in the page to below the titlebar, stretching to full width, and back.
    function animatemenu(direction: "normal" | "reverse"): Animation | undefined {
        if (!shade || !menuel || !barel || !barpane) return;
        const bar = barel.getBoundingClientRect(); // its place in the page
        const btn = { width: GRIDBTN, x: bar.right - 5 - GRIDBTN / 2, y: bar.top + bar.height / 2 };
        const opening = direction === "normal";
        const options: KeyframeAnimationOptions = {
            duration: prefersReducedMotion.current ? 0 : (opening ? OPEN_MS : CLOSE_MS),
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            direction,
            fill: opening ? "none" : "forwards", // stays shrunk until the layer is hidden
        };
        // Played in reverse, the easing is too: it closes slowly at first, then snaps into the button
        shade.animate({ opacity: [0, 1] }, options);
        const fromgridbtn = (el: HTMLElement) => {
            const r = el.getBoundingClientRect();
            const dx = btn.x - (r.left + r.width / 2);
            const dy = btn.y - (r.top + r.height / 2);
            // Fades the two glass layers and the content each by themselves: fading the pane itself would switch off its blur
            const fade = { opacity: [0, 1, 1], offset: [0, 0.35, 1] };
            for (const pseudoElement of ["::before", "::after"]) el.animate(fade, { ...options, pseudoElement });
            for (const child of el.children) child.animate(fade, options);
            return el.animate({
                transform: [`translate(${dx}px, ${dy}px) scale(${btn.width / r.width})`, "none"],
            }, options);
        };
        const full = fullbar();
        barpane.animate({
            transform: [`translateY(${bar.top - TITLEBAR}px)`, "none"],
            left: [`${bar.left}px`, `${full.left}px`],
            width: [`${bar.width}px`, `${full.width}px`],
        }, options);
        if (labelel && labelshown) fromgridbtn(labelel);
        return fromgridbtn(menuel);
    }

    // Moves the bar into the menu's layer or back into the page
    function movebar(to: HTMLElement | undefined) {
        if (!to || !barpane) return;
        to.append(barpane);
        barpane.querySelectorAll(".gridbtn > *").forEach((el) => getComputedStyle(el).opacity); // or its icon won't cross-fade
    }

    async function openmenu() {
        if (layershown) return;
        layershown = true;
        await tick(); // the layer must be shown before it can be measured
        placemenu();
        movebar(layer);
        menuopen = true;
        await tick();
        menuel?.querySelector<HTMLElement>(".active")?.focus({ preventScroll: true });
        animatemenu("normal");
    }

    function closemenu() {
        if (!menuopen || closing) return;
        closing = true;
        const animation = animatemenu("reverse");
        if (animation) animation.onfinish = onmenuclosed;
        else onmenuclosed();
    }

    // The menu is gone: only now does the button go back to its unselected state
    async function onmenuclosed() {
        // Focus returns to the button, unless the click that closed the menu was on another control
        const refocus = layer?.contains(document.activeElement) || document.activeElement === document.body;
        for (const a of barpane?.getAnimations() ?? []) a.cancel();
        movebar(barel);
        barstyle = ""; // in the page it sizes itself; the page is narrower again once its scrollbar is back
        menuopen = layershown = closing = false;
        await tick();
        updatebar();
        for (const a of layer?.getAnimations({ subtree: true }) ?? []) a.cancel();
        if (refocus) gridbtn?.focus({ preventScroll: true });
    }

    // A click anywhere but on the menu closes it; the bars around it still work. The grid button has its own handler.
    function onwindowclick(e: MouseEvent) {
        const target = e.target as Node;
        if (menuopen && !menuel?.contains(target) && !gridbtn?.contains(target)) closemenu();
    }
    function onkeydown(e: KeyboardEvent) {
        if (e.key === "Escape") closemenu();
    }

    // When the bar is stuck, goes back up to where it starts, so a new section is read from its beginning
    function tobarstart() {
        const top = startel?.getBoundingClientRect().bottom ?? TITLEBAR;
        if (top < TITLEBAR) window.scrollBy({ top: top - TITLEBAR, behavior: "instant" });
    }

    // Shows the section behind the closing menu
    function picksection(label: string) {
        if (closing) return;
        closemenu();
        if (label === selected) return;
        tobarstart();
        opentab(label);
    }
</script>

<svelte:window onclick={onwindowclick} {onkeydown} onscroll={() => { updatebar(); updatedock(); }}
    onresize={() => { updatebar(); updatedock(); if (layershown) placemenu(); }}
/>


{#snippet tabcontent(tab: PageTabTemp)}
    <span class="tabface btnface">
      {#if tab.icon}
        <img class="icon" src={tabicon(tab.icon)} alt="" />
      {/if}
        <span class="label">{tab.label}</span>
    </span>
{/snippet}

{#snippet tabpane(place: "home" | "dock", pick: (label: string) => void)}
    <div class="tabpane glasspane rim">
      <div class="tabrow" role="tablist" {@attach place === "home" && measure}>
        {#each tabs as tab (tab.label)}
            {@const active = tab.label === selected}
            <button
                class="tab glassbtn"
                class:active
                class:raised={active}
                class:noicon={!tab.icon}
                role="tab"
                aria-selected={active}
                aria-label={tab.label}
                title={tab.label}
                onclick={() => pick(tab.label)}
            >
                {@render tabcontent(tab)}
            </button>
        {/each}
      </div>
    </div>
{/snippet}

{#snippet stopbtn(direction: "prev" | "next", stop: SectionStop)}
    <SectionNavBtn {direction} label={stop.title} href={stop.href} onclick={(e) => pickstop(e, stop)} />
{/snippet}


{#if showbar}
<div class="start" class:desktop={!mobile} bind:this={startel}></div>
<div class="sectionbar" class:dark={darkmode} class:desktop={!mobile} style:--stick="{TITLEBAR}px" bind:this={barel}>
    <div class="barpane glasspane" style="--radius: {BAR_RADIUS}px; {barstyle}" bind:this={barpane}>
      {#if current}
        <div class="tab active" class:noicon={!current.icon}>{@render tabcontent(current)}</div>
      {/if}
        <button class="gridbtn glassbtn" type="button" aria-label="All sections" aria-haspopup="dialog" aria-expanded={menuopen}
            class:selected={menuopen} bind:this={gridbtn} onclick={() => (layershown ? closemenu() : openmenu())}
        >
            <span class="gridicons btnface">
                <img class="icon resticon" src={tabicon(gridicon)} alt="" />
                <img class="icon selicon" src={tabicon(gridselicon)} alt="" />
            </span>
        </button>
    </div>

    <!-- Moved to the layout's root by toroot -->
    <div class="menulayer" class:dark={darkmode} class:open={layershown} style:padding={mobile ? `${menutop}px 0 ${menubottom}px 0` : `${menutop}px 25px ${menubottom}px 85px`} style:gap="{labelgap}px"
        bind:this={layer} {@attach toroot}
    >
    <div class="shade" style:clip-path={shadecutout} bind:this={shade}></div>
    <div class="menulabelpane glasspane" class:hidden={!labelshown} id="menulabel" style:height="{LABEL_H}px" bind:this={labelel}>
        <img class="pageicon" src={tabicon(pageicon)} alt="" />
        <span>All Sections</span>
    </div>
    <div class="menu glasspane" class:textonly={!tabs.some((t) => t.icon)} role="dialog" aria-labelledby="menulabel" bind:this={menuel}>
    <div class="menugrid" bind:this={menugrid}>
      {#each tabs as tab (tab.label)}
        {@const active = tab.label === selected}
        <button class="tab glassbtn" class:active class:raised={active} class:noicon={!tab.icon} type="button" aria-current={active ? "true" : undefined}
            onclick={() => picksection(tab.label)}
        >
            {@render tabcontent(tab)}
        </button>
      {/each}
    </div>
    </div>
    </div>
</div>

{/if}

{#if !mobile}
<div class="pagetabs" class:dark={darkmode} class:compact bind:this={pagetabsel} {@attach watchroom}>
  {#if !compact}
    <div class="home" inert={docked} bind:this={homeel}>
        {@render tabpane("home", opentab)}
    </div>
  {/if}

    <!-- Moved to the end of the page content by toend -->
    <div class="dock" class:dark={darkmode} style="bottom: {DOCK_BOTTOM}px; height: {DOCK_HEIGHT}px; margin-top: {DOCK_GAP}px; --fill: {dockfill};" bind:this={dockel} {@attach toend}>
        <div class="stops" style:max-width="{AppConfig.contentmaxwidth}px">
            <div>
              {#if showstops && around.prev}
                {@render stopbtn("prev", around.prev)}
              {/if}
            </div>
            <div>
              {#if showstops && around.next}
                {@render stopbtn("next", around.next)}
              {/if}
            </div>
        </div>
      {#if !dockless}
        <div class="docktabs" class:docked inert={!docked}>
            {@render tabpane("dock", pickfromdock)}
            <div class="topbtn"><SectionNavBtn direction="top" label="Back to top" onclick={totop} /></div>
        </div>
      {/if}
    </div>
</div>
{/if}


<style>
    /* Desktop: same side padding as .section (85px clears the floating sidebar), with the tab pane
       centered in what's left, so it lines up with the section headings and cards */
    .pagetabs {
        display: flex;
        box-sizing: border-box;
        flex-direction: column;
        align-items: center;
        align-self: stretch;
        padding: 20px 25px 10px 85px;
    }

    .pagetabs.compact { padding-top: 0; padding-bottom: 0; } /* the bar is there instead */

    .home { display: flex; max-width: 100%; }

    /* The second row of tabs, see "Desktop dock" in the script.
       It always has its full height; only what's in it comes and goes. */
    .dock {
        position: sticky;
        z-index: 5; /* above the content that scrolls under it */
        display: flex;
        box-sizing: border-box;
        flex-shrink: 0;
        justify-content: center;
        align-items: center;
        align-self: stretch;
        pointer-events: none; /* the content beside the panes can still be clicked */
    }
    /* The page fades into the bottom of the window behind the tabs: the mobile action bar's fill (mobileactionbar.svelte),
       and about as high: 96px in dark, of which 20px below the tabs */
    .dock::before {
        --bar: 255 255 255;
        content: "";
        position: absolute;
        z-index: -1;
        inset: -26px 0 -20px 0;
        background: linear-gradient(180deg, rgb(var(--bar) / 0), rgb(var(--bar) / 0.75) 50%, rgb(var(--bar)));
        opacity: var(--fill);
        transition: opacity 200ms ease;
    }
    .dock.dark::before { --bar: 34 34 34; }
    /* Light: the same glass as the action bar's panes, so the page shows through it: their 3px blur, and a fill that starts as far above the pane as theirs (18px). With more of either, the pane
       is plain white. */
    .dock:not(.dark) { --pane-blur: 3px; }
    .dock:not(.dark)::before { top: -18px; }
    /* Each has its own fixed place, whether the others are there or not: the tabs in the middle of the page, the button back
       to the top 6px to their right, and the previous and next buttons at the left edge of the page header and the right
       edge of the cards. `measure` in the script keeps room for all of them. */
    .stops {
        /* As wide as .desktopheader's and .section's content: the same side padding and max-width (in the markup), centered */
        position: absolute;
        left: 85px;
        right: 25px;
        display: flex;
        box-sizing: border-box;
        margin: 0 auto;
        padding-right: 10px; /* the cards' */
        justify-content: space-between;
    }
    .topbtn { position: absolute; left: calc(100% + 6px); }
    /* Slides up from below the window, and back down */
    .docktabs {
        position: relative;
        display: flex;
        min-width: 0;
        visibility: hidden;
        transform: translateY(90px);
        transition: transform 180ms ease-in, visibility 0s 180ms;
    }
    .docktabs.docked {
        visibility: visible;
        transform: none;
        pointer-events: auto;
        transition: transform 300ms var(--spring);
    }

    /* The pane holding the tabs: the mobile bar's, 10px lower. Its glass is .glasspane in +layout.svelte. */
    .tabpane {
        --glass-blur: var(--pane-blur, 8px);
        display: flex;
        box-sizing: border-box;
        max-width: 100%;
        padding: 5px;
        border-radius: 18px; /* the tab's 13px plus the 5px around it */
    }
    .tabrow {
        display: flex;
        min-width: 0;
        align-items: center;
        gap: 4px;
    }
    .tabrow .tab {
        --press: 0.96;
        height: 40px;
        padding: 0 15px 0 5px;
        gap: 8px;
        border-radius: 13px; /* 30px icon with 5px above and below; see "Smooth corners" below */
        font-size: 18px;
        letter-spacing: 0.02em;
    }
    /* Not selected: a lighter label, and a bit faded until hovered, focused or pressed */
    .tabrow .tab:not(.active) { font-weight: 500; }
    /* --faded: about as low as it can go. Below 0.62 (light) or 0.46 (dark) the contrast drops under 4.5:1, the minimum
       for readable text. */
    .tabrow { --faded: 0.65; }
    .dark .tabrow { --faded: 0.5; }
    .tabrow .label { transition: opacity 130ms ease; }
    .tabrow .tab:not(.active, :focus-visible, :active) .label { opacity: var(--faded); }
    @media (hover: hover) {
        .tabrow .tab:not(.active):hover .label { opacity: 1; }
    }
    .tabrow .tab.noicon { padding: 0 18px; }
    .tabrow .icon { width: 30px; height: 30px; }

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
    .dark .tab { color: #FFFFFF; }

    /* Hover, focus and press are .glassbtn in +layout.svelte, and the selected tab is a raised one. That glass is behind the
       whole tab, except in the mobile menu: there, only behind the icon (.menu .tab::before). */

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

    /*~ Bar ------------------------------------------------------------- */
    /* Space above the bar. Doesn't stick, so its bottom edge is where the bar starts. */
    .start { height: 14px; }
    .start.desktop { height: 20px; }

    /* At home (--grow: 0) as wide as the page content: 15px margin for the header icon's left edge (.mobileheader's
       padding), 10px for the cards' right edge (.section's container padding). Stuck (--grow: 1) as wide as the
       titlebar: 4px. Updated on scroll, see updatebar. */
    .sectionbar {
        position: sticky;
        top: var(--stick);
        z-index: 5; /* above the sections that scroll under it */
        align-self: stretch;
        height: 58px; /* the bar's, also while the bar is in the menu's layer */
        margin: 0 calc(10px - 6px * var(--grow, 0)) 0 calc(15px - 11px * var(--grow, 0));
    }
    /* In a narrow desktop window: always as wide as the headings and cards, clear of the floating sidebar (see .pagetabs) */
    .sectionbar.desktop { margin: 0 25px 0 85px; }
    /* Corners: the icons' own corner radius is 0.266 of their size. Every pane around an icon has that radius plus the
       space between the two, so the curves run parallel. */
    /* Same size as the mobile action bar's panes: 48px buttons with 5px around them. Its radius is in cutout.ts. */
    .barpane {
        --glass-blur: 8px; /* its glass is .glasspane in +layout.svelte; blurred more here, as text scrolls right behind it */
        display: flex;
        box-sizing: border-box;
        height: 58px;
        border-radius: var(--radius);
        padding: 5px;
        justify-content: space-between;
        align-items: center;
    }
    .barpane .tab {
        height: 48px;
        padding: 0 20px 0 8px;
        gap: 10px;
        border-radius: 16px; /* 36px icon with 6px above and below */
        font-size: 20px;
    }
    .dark .barpane .tab, .dark .tabrow .tab { font-weight: 400; } /* light text on dark looks bolder */
    .dark .tabrow .tab:not(.active) { font-weight: 300; }
    .barpane .tab.noicon { padding: 0 20px; }
    /* Not a button, so not a .glassbtn, but it looks like a raised one (+layout.svelte) */
    .barpane .tab.active {
        background: var(--hover-fill);
        box-shadow: var(--raise), var(--hover-edges);
    }
    .barpane .icon { width: 36px; height: 36px; }
    .barpane .gridbtn .icon { width: 48px; height: 48px; }

    /* Grid button: a square as tall as the tab, with the tab's corners and the same 5px to the bar's edges. The empty space
       around the squares is part of the icon. The selected icon (menu open) has its own fill. */
    .gridbtn {
        display: flex;
        flex-shrink: 0;
        margin-left: auto;
        padding: 0;
        border: none;
        border-radius: 16px;
        background: transparent;
    }
    /* The two icons lie on top of each other and cross-fade */
    .resticon, .selicon { position: relative; transition: opacity 180ms ease; }
    .selicon { position: absolute; inset: 0; opacity: 0; }
    .gridbtn.selected .resticon { opacity: 0; }
    .gridbtn.selected .selicon { opacity: 1; }

    /* Fills the screen, above the page content and the titlebar's fill (9), and below the action bar and titlebar (10) of +layout.svelte.
       Its padding, set in the markup, keeps the menu between the section bar and the action bar. */
    .menulayer {
        position: fixed;
        inset: 0;
        z-index: 9;
        display: none;
        box-sizing: border-box;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        pointer-events: none; /* the shade below takes the clicks, except in its opening */
    }
    .menulayer > :global(*) { pointer-events: auto; }
    .menulayer.open { display: flex; }
    .menulayer > :global(.barpane) { position: absolute; }
    /* Blurs the page content like the image preview's backdrop (imagecard.svelte), but darkens it less, so the panes'
       edges stand out. When changing it, check --glass-light below too. */
    .shade {
        position: absolute;
        inset: 0;
        background: rgba(32, 32, 32, 0.11);
        -webkit-backdrop-filter: blur(6px);
        backdrop-filter: blur(6px);
    }
    .dark .shade { background: rgba(0, 0, 0, 0.30); }
    /* The menu and its label are a bit more see-through than the other panes (.glasspane in +layout.svelte).
       Little blur and fill, and what's behind is brightened to make up for the shade around the menu: otherwise the glass
       looks matte. Dark needs more brightening, as its shade is darker. */
    .menu, .menulabelpane {
        --glass-blur: 6px;
        --glass-light: 1.04;
        --glass-fill: rgba(255, 255, 255, 0.12);
    }
    .dark .menu, .dark .menulabelpane {
        --glass-light: 1.35;
        --glass-fill: rgba(16, 16, 16, 0.12);
    }
    /* The menu itself floats higher, so it has a larger shadow */
    .menu { --glass-shadow: 2px 4px 8px 0 rgba(32, 32, 32, 0.12), 3px 12px 34px 2px rgba(32, 32, 32, 0.30); }
    .dark .menu { --glass-shadow: 2px 4px 8px 0 rgba(0, 0, 0, 0.40), 3px 12px 36px 4px rgba(0, 0, 0, 0.75); }
    /* Its sides: the same dark tint, and beneath it a slightly stronger blur that reaches further in */
    .menu::after {
        --tint: linear-gradient(90deg, var(--glass-sides), transparent var(--glass-sidewidth),
            transparent calc(100% - var(--glass-sidewidth)), var(--glass-sides));
        --sides: linear-gradient(90deg, #000 10px, transparent 30px, transparent calc(100% - 30px), #000 calc(100% - 10px));
        background: var(--tint);
        -webkit-backdrop-filter: blur(10px) saturate(1.6);
        backdrop-filter: blur(10px) saturate(1.6);
    }
    /* What the menu is, floating above it. As tall as the action bar's panes. */
    .menulabelpane {
        --shadow: 1.5px 2px 3px rgba(48, 48, 48, 0.34); /* of the text and the icon */
        display: flex;
        box-sizing: border-box;
        flex-shrink: 0;
        align-items: center;
        gap: 14px;
        padding: 0 20px 0 9px;
        border-radius: 20px; /* 40px icon with 9px around it */
        color: #202020;
        font-family: 'Mulish', sans-serif;
        font-size: 32px;
        font-weight: 350;
        letter-spacing: -0.02em;
        line-height: 40px; /* the icon's height */
        white-space: nowrap;
        text-shadow: var(--shadow);
    }
    .dark .menulabelpane {
        --shadow: 1.5px 2px 3px rgba(0, 0, 0, 0.75);
        color: #FFFFFF;
        font-weight: 200; /* light text on dark looks bolder */
        letter-spacing: -0.01em;
    }
    .menulabelpane.hidden { display: none; }
    .pageicon { display: block; width: 40px; height: 40px; filter: drop-shadow(var(--shadow)); }

    /* Keep the page from scrolling under the open menu */
    :global(html:has(.menulayer.open)) { overflow: hidden; }

    /* About 50px from each side of the screen. Square tiles, three to a row, so nine sections make a
       square; a row that isn't full starts on the left.
       A tile is filled from top to bottom: --pad, icon, --pad, 3px, 18px label. The icons scale with the menu so that
       the empty space around the icons and labels is --space on all four sides. Across, the menu is that space twice,
       two tiles with their gaps, and one icon, because the outer icons sit in the middle of their tiles. */
    .menu {
        --space: 42px;
        --gap: 7px;     /* between tiles */
        --pad: 6px;     /* between an icon and the edge of the pane behind it */
        --noticon: calc(2 * var(--pad) + 3px + 18px); /* the part of a tile's height that isn't the icon */
        --width: clamp(290px, 100vw - 100px, 460px); /* at least wide enough for the labels; at most a sensible icon size */
        --tile: calc((var(--width) - 2 * var(--space) - 2 * var(--gap) + var(--noticon)) / 3);
        --icon: calc(var(--tile) - var(--noticon));
        display: flex;
        flex-direction: column;
        width: var(--width);
        min-height: 0;
        border-radius: calc(0.266 * var(--icon) + var(--space));
    }
    /* The tiles. On a very low screen they scroll, while the glass around them stays. */
    .menugrid {
        display: grid;
        grid-template-columns: repeat(3, var(--tile));
        justify-content: center;
        align-content: start;
        gap: var(--gap);
        min-height: 0;
        padding: calc(var(--space) - var(--pad)) 0 var(--space) 0;
        border-radius: inherit;
        overflow-y: auto;
        overscroll-behavior: contain;
        scrollbar-width: none; /* it would stick out of the round corners */
    }
    /* Icon with the label centered below it. The label keeps the tabs' 16px; a long one makes its tile a bit wider. */
    .menu .tab {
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
    .menu .tab:not(.active) { font-weight: 350; } /* the selected one keeps the tabs' 600 */
    .menu .icon {
        width: var(--icon);
        height: var(--icon);
        filter: drop-shadow(2px 3px 4px rgba(0, 0, 0, 0.20));
    }
    /* The glass is behind the icon only */
    .menu .tab::before {
        inset: 0 auto auto auto;
        left: calc(50% - var(--icon) / 2 - var(--pad));
        width: calc(var(--icon) + 2 * var(--pad));
        height: calc(var(--icon) + 2 * var(--pad));
        border-radius: calc(0.266 * var(--icon) + var(--pad));
    }

    /* No icons: three equal columns, or wider where a label needs it, in low tiles. The pane is behind the label. */
    .menu.textonly { --width: clamp(306px, 100vw - 100px, 460px); }
    .textonly .menugrid {
        grid-template-columns: repeat(3, minmax(max-content, 1fr));
        column-gap: 0; /* the labels have their own side padding */
        padding: var(--space) 6px;
    }
    .menu .tab.noicon {
        height: 44px;
        min-width: 0;
        min-height: 0;
        justify-content: center;
        padding: 0 6px;
    }
    .menu .tab.noicon::before { inset: 4px 0; width: auto; height: auto; border-radius: 14px; }

    /*~ Smooth corners --------------------------------------------------------- */
    /* Figma's corner smoothing at 60%: the curve starts 1.6x as far from the corner, and bends gradually, yet passes
       through the same point in its middle. Browsers without corner-shape keep the round corners above.
       superellipse(1.78) is that curve at 1.6x the radius. A low pane only has room for half its height; the lower numbers
       make up for that, again so that the middle of the curve stays where it was. */
    @supports (corner-shape: superellipse(1.78)) {
        .barpane                        { border-radius: 29px; corner-shape: superellipse(1.54); }
        .barpane .tab, .gridbtn         { border-radius: 24px; corner-shape: superellipse(1.67); }
        .menulabelpane                  { border-radius: 29px; corner-shape: superellipse(1.62); }
        .menu                           { border-radius: calc(1.6 * (0.266 * var(--icon) + var(--space))); corner-shape: superellipse(1.78); }
        .menu.textonly                  { border-radius: 64px; corner-shape: superellipse(1.31); }
        .menu .tab                      { border-radius: 25.6px; corner-shape: superellipse(1.78); }
        .menu .tab::before              { border-radius: calc(1.6 * (0.266 * var(--icon) + var(--pad))); corner-shape: superellipse(1.78); }
        .menu .tab.noicon::before       { border-radius: 18px; corner-shape: superellipse(1.42); }
        .tabpane                        { border-radius: 25px; corner-shape: superellipse(1.55); }
        .tabrow .tab                    { border-radius: 20px; corner-shape: superellipse(1.72); }
        .menugrid                       { corner-shape: inherit; }
    }

    @media (prefers-reduced-motion: reduce) {
        .docktabs, .docktabs.docked { transform: none; transition: none; }
        .resticon, .selicon { transition: none; }
    }
</style>
