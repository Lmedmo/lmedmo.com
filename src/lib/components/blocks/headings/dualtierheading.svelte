<!-- v4 dual-tier heading: 80px icon + main line (Mulish Bold 38px parts split by an accent divider) + sub line (Mulish Bold 28px).
     Mobile: 62px icon + 30px main line + 24px sub line, top-aligned with the icon. -->
<script lang="ts">
    import { asset } from "$app/paths";
    import type { AssetPath } from "$app/types";
    import { AppConfig, AppState, themebodytxt, findicon } from "#lib/config";
    import { innerWidth } from "svelte/reactivity/window";

    // Icon: pass a path (imgpath) or an icon key from the icon config (iconkey)
    let {
        mainhtxts,
        subhtxt = "",
        accentcolor,
        imgpath = "",
        iconkey = ""
    }: {
        mainhtxts: string[],
        subhtxt?: string,
        accentcolor: string,
        imgpath?: string,
        iconkey?: string
    } = $props();

    let mobile = $derived((innerWidth.current ?? AppConfig.desktopminwidth) < AppConfig.desktopminwidth);
    let color: string = $derived(themebodytxt(AppState.theme));
    let iconsrc: string = $derived.by(() => {
        if (imgpath) return imgpath;
        if (!iconkey) return "";
        const icon = findicon(iconkey);
        return asset(`${icon.pack}/${icon.key}.svg` as AssetPath);
    });
</script>


<div class="heading" class:mobile style:max-width="{AppConfig.contentmaxwidth}px" style:color>
  {#if iconsrc}
    <img class="icon" src={iconsrc} alt="" />
  {/if}
    <div class="htxtbox">
        <div class="mainrow">
          {#each mainhtxts as txt, i}
            {#if i > 0}
                <div class="divider" aria-hidden="true">
                    <span class="line" style:--accent={accentcolor}></span>
                </div>
            {/if}
            <h2 class="maintxt">{txt}</h2>
          {/each}
        </div>
      {#if subhtxt}
        <p class="subtxt">{subhtxt}</p>
      {/if}
    </div>
</div>


<style>
    .heading {
        display: flex;
        box-sizing: border-box;
        flex-wrap: wrap;
        align-items: flex-start;
        align-content: flex-start;
        align-self: stretch;
        gap: 18px;
        padding: 35px 0 2px 3px;
    }
    .icon {
        display: block;
        flex-shrink: 0;
        width: 80px;
        height: 80px;
        object-fit: contain;
        filter: drop-shadow(5.152px 5.152px 9.659px rgba(0, 0, 0, 0.15));
    }
    .htxtbox {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: flex-start;
        flex: 1 0 0;
        min-width: 1px;
        min-height: 83px;
    }
    .mainrow {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        align-content: center;
        align-self: stretch;
        gap: 0 12px; /* no extra row gap when the titles wrap */
        margin-bottom: -3px;
    }
    .maintxt, .subtxt {
        margin: 0;
        font-family: "Mulish", sans-serif;
        line-height: normal;
        font-feature-settings: "case" on, "liga" off;
    }
    .maintxt {
        font-size: 38px;
        font-weight: 690;
        letter-spacing: -1.14px; /* -3% */
    }
    .subtxt {
        font-size: 28px;
        font-weight: 720;
        letter-spacing: -0.84px; /* -3% */
    }
    /* 2px accent line, darkened 10%, with a soft shadow and inner edge */
    .divider {
        display: flex;
        flex-direction: column;
        box-sizing: border-box;
        height: 48px;
        padding: 5px 0;
    }
    .line {
        flex: 1 0 0;
        width: 2px;
        border-radius: 1px;
        background: linear-gradient(rgba(0, 0, 0, 0.10), rgba(0, 0, 0, 0.10)), var(--accent);
        box-shadow:
            1px 1px 4px 0 rgba(32, 32, 32, 0.20),
            inset -0.5px -0.5px 1px 0 rgba(32, 32, 32, 0.20);
    }

    /* Mobile sizes (Figma mobile variant) */
    .heading.mobile {
        align-items: flex-start; /* icon and text box share a top edge */
        align-content: flex-start;
        gap: 14px;
        padding-top: 30px;
    }
    .mobile .icon {
        width: 62px;
        height: 62px;
        filter: drop-shadow(4.441px 4.441px 8.327px rgba(0, 0, 0, 0.15));
    }
    .mobile .htxtbox {
        min-height: 0;
    }
    .mobile .mainrow {
        margin-bottom: -4px;
    }
    .mobile .maintxt {
        font-size: 30px;
        font-weight: 730;
        letter-spacing: -0.6px; /* -2% */
    }
    .mobile .subtxt {
        font-size: 24px;
        font-weight: 720;
        letter-spacing: -0.72px; /* -3% */
    }
    .mobile .divider {
        height: 38px;
        padding: 0;
    }
</style>
