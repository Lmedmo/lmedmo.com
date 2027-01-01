<!-- v4 h2: 64px icon + Mulish Bold 38px + 32px end-of-line arrow
     Mobile: 50px icon + 30px text, no arrow -->
<script lang="ts">
    import { asset } from "$app/paths";
    import type { AssetPath } from "$app/types";
    import type { AppIconTemp } from "#lib/config";
    import { AppConfig, AppState, ismobile, themebodytxt } from "#lib/config";

    let { htxt, icon, eol = true }: { htxt: string, icon?: AppIconTemp, eol?: boolean } = $props();

    let iconpath = $derived(icon ? asset(`${icon.pack}/${icon.key}.svg` as AssetPath) : "");
    let dark: boolean = $derived(AppState.theme === "dark");
    let mobile: boolean = $derived(ismobile());
    let color: string = $derived(themebodytxt(AppState.theme));
    const arrowsrc = asset("icons/ui/arrow-eol-32p.svg" as AssetPath);
</script>


<div class="heading" class:dark class:mobile style:max-width="{AppConfig.contentmaxwidth}px">
  {#if icon}
    <img class="icon" src={iconpath} alt="" />
  {/if}
    <div class="headingbox">
        <h3 class="htxt" style:color>{htxt}</h3>
      {#if eol && !mobile}
        <img class="eol" src={arrowsrc} alt="" />
      {/if}
    </div>
</div>


<style>
    .heading {
        display: flex;
        box-sizing: border-box;
        align-items: center;
        align-self: stretch;
        gap: 18px;
        padding: 3px 0;
    }
    .icon {
        display: block;
        flex-shrink: 0;
        width: 64px;
        height: 64px;
        object-fit: contain;
        filter: drop-shadow(2px 2px 6px rgba(77, 77, 77, 0.20));
    }
    .headingbox {
        display: flex;
        min-width: 0;
        align-items: center;
    }
    .htxt {
        margin: 0;
        font-family: "Mulish", sans-serif;
        font-size: 38px;
        font-weight: 690;
        line-height: normal;
        letter-spacing: -1.14px; /* -3% */
        font-feature-settings: "case" on, "liga" off;
        filter: drop-shadow(2px 1.5px 2px rgba(77, 77, 77, 0.20));
    }
    .dark .htxt { filter: drop-shadow(2px 1.5px 2px rgba(51, 51, 51, 0.20)); }
    .eol {
        display: block;
        flex-shrink: 0;
        width: 32px;
        height: 32px;
    }

    /* Mobile sizes */
    .heading.mobile {
        gap: 14px;
        padding: 0;
    }
    .mobile .icon {
        width: 50px;
        height: 50px;
        filter: drop-shadow(2px 2px 6px rgba(77, 77, 77, 0.20));
    }
    .heading.mobile .htxt {
        font-size: 30px;
        font-weight: 730;
        letter-spacing: -0.6px; /* -2% */
        filter: none;
    }
</style>
