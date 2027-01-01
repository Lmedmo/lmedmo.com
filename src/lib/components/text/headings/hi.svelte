<!-- v4 h1: 80px icon + Be Vietnam Pro Bold 46px + 40px end-of-line arrow
     Mobile: 62px icon + 36px text, no arrow -->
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
    let mobile: boolean = $derived(ismobile());
    let color: string = $derived(themebodytxt(AppState.theme));
    const arrowsrc = asset("icons/ui/arrow-eol-40p.svg" as AssetPath);
</script>


<div class="heading" class:mobile class:inblock style:max-width="{AppConfig.contentmaxwidth}px">
  {#if icon}
    <img class="icon" src={iconpath} alt="" />
  {/if}
    <div class="headingbox">
        <h2 class="htxt" style:color>{htxt}</h2>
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
        gap: 22px;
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
    .headingbox {
        display: flex;
        min-width: 0;
        align-items: center;
    }
    .htxt {
        margin: 0;
        font-family: "Be-Vietnam-Pro", sans-serif;
        font-size: 46px;
        font-weight: 700;
        font-style: normal;
        line-height: normal;
        letter-spacing: -1.38px; /* -3% */
        font-feature-settings: "case" on, "liga" off;
        filter: drop-shadow(2px 2px 2.5px rgba(51, 51, 51, 0.20));
    }
    .eol {
        display: block;
        flex-shrink: 0;
        width: 40px;
        height: 40px;
    }

    /* Mobile sizes */
    .heading.mobile { gap: 16px; padding: 40px 0 0 3px; }
    .mobile .icon {
        width: 62px;
        height: 62px;
        filter: drop-shadow(4.441px 4.441px 8.327px rgba(0, 0, 0, 0.15));
    }
    .mobile .htxt {
        font-size: 36px;
        letter-spacing: -1.08px; /* -3% */
        filter: none;
    }

    /* After the mobile sizes, to win over them */
    .heading.inblock { padding: 0; }
</style>
