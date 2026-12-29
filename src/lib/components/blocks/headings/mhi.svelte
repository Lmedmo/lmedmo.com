<!-- v4 mobile h1: 62px icon + Be Vietnam Pro Bold 38px -->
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
    <h2 class="htxt" style:color>{htxt}</h2>
</div>


<style>
    .heading {
        display: flex;
        box-sizing: border-box;
        align-items: center;
        align-self: stretch;
        gap: 16px;
        padding: 30px 0 0 3px;
    }
    .icon {
        display: block;
        flex-shrink: 0;
        width: 62px;
        height: 62px;
        object-fit: contain;
        filter: drop-shadow(4.441px 4.441px 8.327px rgba(0, 0, 0, 0.15));
    }
    .htxt {
        margin: 0;
        min-width: 0;
        font-family: "Be-Vietnam-Pro", sans-serif;
        font-size: 38px;
        font-weight: 700;
        font-style: normal;
        line-height: normal;
        letter-spacing: -1.14px; /* -3% */
        font-feature-settings: "case" on, "liga" off;
    }
</style>
