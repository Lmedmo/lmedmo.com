<!-- v4 h4: Mulish Bold 20px on desktop and mobile, optional 26px icon.
     Inside another block (e.g. the AsideBlock label), `font` changes any part of the text style; the
     heading then also leaves out its own padding and shadow, so the block decides those. -->
<script lang="ts">
    import { asset } from "$app/paths";
    import type { AssetPath } from "$app/types";
    import type { AppIconTemp, TextBlockCfgTemp } from "#lib/config";
    import { AppConfig, AppState, ismobile, themebodytxt, to_txtstyle } from "#lib/config";

    let {
        htxt,
        icon,
        font
    }: {
        htxt: string,
        icon?: AppIconTemp,
        font?: Partial<TextBlockCfgTemp>    // only what differs from the defaults below
    } = $props();

    let mobile: boolean = $derived(ismobile());
    let style: string = $derived(to_txtstyle({
        fontfam: "Mulish",
        size: 20,
        wght: 720,
        letspace: -0.6, // -3%
        color: themebodytxt(AppState.theme),
        fxstyle: `font-feature-settings: "case" on, "liga" off;`,
        ...font
    }));
    let iconpath = $derived(icon ? asset(`${icon.pack}/${icon.key}.svg` as AssetPath) : "");
</script>


<div class="heading" class:mobile class:inblock={!!font} style:max-width="{AppConfig.contentmaxwidth}px">
  {#if icon}
    <img class="icon" src={iconpath} alt="" />
  {/if}
    <h5 class="htxt" {style}>{htxt}</h5>
</div>


<style>
    .heading {
        display: flex;
        box-sizing: border-box;
        align-items: center;
        align-self: stretch;
        gap: 8px;
        padding: 3px 0;
    }
    .icon {
        display: block;
        flex-shrink: 0;
        width: 26px;
        height: 26px;
        object-fit: contain;
        filter: drop-shadow(0.6px 0.6px 1.8px rgba(61, 61, 61, 0.15));
    }
    .htxt {
        margin: 0;
        min-width: 0;
        line-height: normal;
        filter: drop-shadow(1.2px 0.8px 0.9px rgba(48, 48, 48, 0.20));
    }

    /* Mobile: same size, tighter spacing and no text shadow */
    .heading.mobile { padding: 0 0 3px 0; }
    .mobile .htxt { filter: none; }

    /* Styled by the block it is in */
    .heading.inblock { min-width: 0; padding: 0; }
    .inblock .htxt { filter: none; }
</style>
