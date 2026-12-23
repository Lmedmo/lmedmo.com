<!-- v4 h3 (desktop): 50px icon + Mulish Bold 28px + 28px end-of-line arrow -->
<script lang="ts">
    import { asset } from "$app/paths";
    import type { AssetPath } from "$app/types";
    import type { AppIconTemp } from "#lib/config";
    import { AppConfig, AppState, themebodytxt } from "#lib/config";

    let { htxt, icon, eol = true }: { htxt: string, icon?: AppIconTemp, eol?: boolean } = $props();

    let iconpath = $derived(icon ? asset(`${icon.pack}/${icon.key}.svg` as AssetPath) : "");
    let dark: boolean = $derived(AppState.theme === "dark");
    let color: string = $derived(themebodytxt(AppState.theme));
    const arrowsrc = asset("icons/ui/arrow-eol-28p.svg" as AssetPath);
</script>


<div class="heading" class:dark style:max-width="{AppConfig.contentmaxwidth}px">
  {#if icon}
    <img class="icon" src={iconpath} alt="" />
  {/if}
    <div class="headingbox">
        <h4 class="htxt" style:color>{htxt}</h4>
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
</style>
