<script lang="ts">
    import type { Snippet } from "svelte";
    import { innerWidth } from 'svelte/reactivity/window';
    import { AppConfig } from "#lib/config";
    import { Vdiv } from "#lib/components";

    let {
        heading,
        content,
        showblockspan,
        accentcolor = "#000000",
        centered = false,
    }: {
        heading?: Snippet;
        content: Snippet;
        showblockspan: boolean;
        accentcolor: string;
        centered?: boolean; // center the heading, and pad both sides equally on desktop (e.g. the homepage)
    } = $props();

    let deskminwidth = AppConfig.desktopminwidth;
    let vfwidth: number = $derived(innerWidth.current ? innerWidth.current : deskminwidth);
    let mobileUIshown: boolean = $derived(vfwidth < deskminwidth);

    let maxW = `max-width: ${AppConfig.contentmaxwidth}px;`;
</script>

<!-- section (Figma 2384:39527). On desktop the side padding keeps the content clear of the floating sidebar. -->
<div class="section" class:mobile={mobileUIshown} class:centered>
    <div class="container" style={maxW}>
        {#if heading}
            <div class="headingbox">
                {@render heading()}
            </div>
        {/if}

        <div class="contents" style={maxW}>
            {#if showblockspan}
                <Vdiv
                    color={accentcolor}
                    width={2}
                    toppad={2}
                    botpad={2}
                    leftpad={6}
                    rightpad={mobileUIshown ? 10 : 20}
                />
            {/if}
            <div class="blockbox" style={maxW}>
                {@render content()}
            </div>
        </div>
    </div>
</div>

<style>
    .section {
        display: flex;
        box-sizing: border-box;
        flex-direction: column;
        align-items: center;
        align-self: stretch;
        padding: 0 25px 0 85px; /* keep the same as .desktopheader, so the left edges line up */
    }
    .section.centered {
        padding: 0 85px;
    }
    .section.mobile {
        padding: 0;
    }
    .centered .container {
        padding: 0 13px;
    }
    .centered .headingbox {
        justify-content: center;
    }
    .container {
        display: flex;
        box-sizing: border-box;
        flex-direction: column;
        align-items: flex-start;
        width: 100%;
        padding: 0 10px 0 4px;
    }
    .mobile:not(.centered) .container { padding-left: 16px; }
    .headingbox {
        display: flex;
        align-items: flex-start;
        align-self: stretch;
    }
    .contents {
        display: flex;
        box-sizing: border-box;
        justify-content: center;
        align-items: center;
        align-self: stretch;
        padding: 4px 0 12px 0;
    }
    .blockbox {
        display: flex;
        box-sizing: border-box;
        flex-direction: column;
        align-items: flex-start;
        align-self: stretch;
        flex: 1 0 0;
        min-width: 0;
        gap: 60px; /* between the cards, and between them and other content */
        padding: 10px 0 15px 0;
    }
</style>
