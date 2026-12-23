<!-- v4 mobile h2: 50px icon + Mulish Bold 30px -->
<script lang="ts">
    import { asset } from "$app/paths";
    import type { AssetPath } from "$app/types";
    import type { AppIconTemp } from "#lib/config";
    import { AppConfig, AppState, themebodytxt } from "#lib/config";

    let { htxt, icon }: { htxt: string, icon?: AppIconTemp } = $props();

    let color: string = $derived(themebodytxt(AppState.theme));
    let iconpath = $derived(icon ? asset(`${icon.pack}/${icon.key}.svg` as AssetPath) : "");
</script>


<div class="heading" style:max-width="{AppConfig.contentmaxwidth}px">
  {#if icon}
    <img class="icon" src={iconpath} alt="" />
  {/if}
    <h3 class="htxt" style:color>{htxt}</h3>
</div>


<style>
    .heading {
        display: flex;
        box-sizing: border-box;
        align-items: center;
        align-self: stretch;
        gap: 14px;
    }
    .icon {
        display: block;
        flex-shrink: 0;
        width: 50px;
        height: 50px;
        object-fit: contain;
        filter: drop-shadow(2px 2px 6px rgba(77, 77, 77, 0.20));
    }
    .htxt {
        margin: 0;
        min-width: 0;
        font-family: "Mulish", sans-serif;
        font-size: 30px;
        font-weight: 730;
        line-height: normal;
        letter-spacing: -0.6px; /* -2% */
        font-feature-settings: "case" on, "liga" off;
    }
</style>
