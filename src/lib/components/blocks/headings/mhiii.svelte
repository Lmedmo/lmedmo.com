<!-- v4 mobile h3: 38px icon + Mulish Bold 24px -->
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
    <h4 class="htxt" style:color>{htxt}</h4>
</div>


<style>
    .heading {
        display: flex;
        box-sizing: border-box;
        align-items: center;
        align-self: stretch;
        gap: 12px;
        padding-bottom: 3px;
    }
    .icon {
        display: block;
        flex-shrink: 0;
        width: 38px;
        height: 38px;
        object-fit: contain;
        filter: drop-shadow(1.5px 1.5px 4.5px rgba(77, 77, 77, 0.20));
    }
    .htxt {
        margin: 0;
        min-width: 0;
        font-family: "Mulish", sans-serif;
        font-size: 24px;
        font-weight: 720;
        line-height: normal;
        letter-spacing: -0.72px; /* -3% */
        font-feature-settings: "case" on, "liga" off;
    }
</style>
