<!-- v4 h3: 50px icon + Mulish Bold 28px + 28px end-of-line arrow
     Mobile: 38px icon + 24px text, no arrow -->
<script lang="ts">
    import { asset } from "$app/paths";
    import type { AssetPath } from "$app/types";
    import type { AppIconTemp } from "#lib/config";
    import { AppConfig, AppState, ismobile, themebodytxt } from "#lib/config";

    let {
        htxt,
        icon,
        eol = true,
        inblock = false     // inside another heading, which then decides the spacing
    }: {
        htxt: string,
        icon?: AppIconTemp,
        eol?: boolean,
        inblock?: boolean
    } = $props();

    let iconpath = $derived(icon ? asset(`${icon.pack}/${icon.key}.svg` as AssetPath) : "");
    let dark: boolean = $derived(AppState.theme === "dark");
    let mobile: boolean = $derived(ismobile());
    let color: string = $derived(themebodytxt(AppState.theme));
    const arrowsrc = asset("icons/ui/arrow-eol-28p.svg" as AssetPath);
</script>


<div class="heading" class:dark class:mobile class:inblock style:max-width="{AppConfig.contentmaxwidth}px">
  {#if icon}
    <img class="icon" src={iconpath} alt="" />
  {/if}
    <div class="headingbox">
        <h4 class="htxt" style:color>{htxt}</h4>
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
        gap: 12px;
        padding: 3px 0;
    }
    .icon {
        display: block;
        flex-shrink: 0;
        width: 50px;
        height: 50px;
        object-fit: contain;
        filter: drop-shadow(1.5px 1.5px 4.5px rgba(77, 77, 77, 0.20));
    }
    .headingbox {
        display: flex;
        min-width: 0;
        align-items: center;
    }
    .htxt {
        margin: 0;
        font-family: "Mulish", sans-serif;
        font-size: 28px;
        font-weight: 720;
        line-height: normal;
        letter-spacing: -0.84px; /* -3% */
        font-feature-settings: "case" on, "liga" off;
        filter: drop-shadow(1.6px 1px 1.1px rgba(48, 48, 48, 0.20));
    }
    .dark .htxt { filter: drop-shadow(1.6px 1px 1.1px rgba(51, 51, 51, 0.20)); }
    .eol {
        display: block;
        flex-shrink: 0;
        width: 28px;
        height: 28px;
    }

    /* Mobile sizes */
    .heading.mobile {
        gap: 12px;
        padding: 0 0 3px;
    }
    .mobile .icon {
        width: 38px;
        height: 38px;
        filter: drop-shadow(1.5px 1.5px 4.5px rgba(77, 77, 77, 0.20));
    }
    .heading.mobile .htxt {
        font-size: 24px;
        font-weight: 720;
        letter-spacing: -0.72px; /* -3% */
        filter: none;
    }

    /* After the mobile sizes, to win over them */
    .heading.inblock { padding: 0; }
</style>
