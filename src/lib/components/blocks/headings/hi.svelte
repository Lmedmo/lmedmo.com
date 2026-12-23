<!-- v4 h1 (desktop): 80px icon + Mulish Black 48px + 40px end-of-line arrow -->
<script lang="ts">
    import { asset } from "$app/paths";
    import type { AssetPath } from "$app/types";
    import type { AppIconTemp } from "#lib/config";
    import { AppConfig, AppState, themebodytxt } from "#lib/config";

    let { htxt, icon, eol = true }: { htxt: string, icon?: AppIconTemp, eol?: boolean } = $props();

    let iconpath = $derived(icon ? asset(`${icon.pack}/${icon.key}.svg` as AssetPath) : "");
    let color: string = $derived(themebodytxt(AppState.theme));
    const arrowsrc = asset("icons/ui/arrow-eol-40p.svg" as AssetPath);
</script>


<div class="heading" style:max-width="{AppConfig.contentmaxwidth}px">
  {#if icon}
    <img class="icon" src={iconpath} alt="" />
  {/if}
    <div class="headingbox">
        <h2 class="htxt" style:color>{htxt}</h2>
      {#if eol}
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
        padding: 25px 0 2px 3px;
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
        font-family: "Mulish", sans-serif;
        font-size: 48px;
        font-weight: 825;
        line-height: normal;
        letter-spacing: -0.48px; /* -1% */
        font-feature-settings: "case" on, "liga" off;
        filter: drop-shadow(2px 2px 2.5px rgba(51, 51, 51, 0.20));
    }
    .eol {
        display: block;
        flex-shrink: 0;
        width: 40px;
        height: 40px;
    }
</style>
