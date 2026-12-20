<script lang="ts">
    import type { BasicInfoTemp, LinkTemp } from "#lib/data";
    import type { AppPageCfgTemp, AppTheme } from "#lib/config";
    import { asset } from '$app/paths';
    import type { AssetPath } from "$app/types";
    import { AppConfig, NODEGRID_L_TILEPATH, NODEGRID_D_TILEPATH, LMEDMO_GRAD_ICON, AppState } from "#lib/config";
    import { BASIC_INFO } from "#lib/data";
    import { Titlebar } from "#lib/ui";

	let { children } = $props();

    let pages: AppPageCfgTemp[] = AppConfig.pages;
    let info: BasicInfoTemp = BASIC_INFO;

    let fullname: string = $derived(`${info.first_name} ${info.last_name}`);
    let links: LinkTemp[] = $derived(info.meta.links);

    let bgr_ci: string = "#FAFAFA"; // #0043C6
    let bgr_cii: string = "#EEE"; // #00B2FF
    let bg_blendm: string = "plus-lighter, normal"; // soft-light, normal

    let styleL = `
        border: 1px solid #000000;
        box-shadow: 1px 1px 10px 2px rgba(255, 255, 255, 0.30);
        background:
            url(${NODEGRID_L_TILEPATH}) 0% 0% / 2% auto repeat,
            linear-gradient(97deg, #FAFAFA 3%, #EEE 85%);
        background-blend-mode: plus-lighter, normal;
    `;
    let styleD = `
        border: 1px solid #000000;
        box-shadow: 1px 1px 10px 2px rgba(255, 255, 255, 0.30);
        background:
            url(${NODEGRID_D_TILEPATH}) 0% 0% / 2% auto repeat,
            linear-gradient(97deg, #252525 3%, #151515 85%);
    `;
    
    let theme: AppTheme = $derived(AppState.theme);

    let bg = $derived(theme === "light" ? styleL : styleD);
    let fontpath = $derived(asset('fonts/fonts.css'));
    const faviconpath = asset(`${LMEDMO_GRAD_ICON.pack}/${LMEDMO_GRAD_ICON.key}.svg` as AssetPath);
</script>

<svelte:head>
    <title>{fullname}</title>
    <link rel="icon" href={faviconpath} />
    <meta name="description" content="Personal Website" />
	<link rel="stylesheet" href={fontpath} />
</svelte:head>

<div class="f0" style={bg}>
    <Titlebar title={fullname} {pages} {links} />
    <div class="pagecontentbox">
        {@render children()}
    </div>
</div>


<style>
    .f0 {
      /* Positioning */
        position: absolute;
		z-index: 0;
		top: 0px;
		right: 0px;
		min-height: 100%;
		left: 0px;

      /* Layout */
		display: flex;
		box-sizing: border-box;
		flex-direction: column;
		align-items: center;
        align-self: stretch;
        flex: 1 0 0;
    }
    .pagecontentbox {
        display: flex;
        padding: 0 5px;
        align-items: flex-start;
        flex: 1 0 0;
        align-self: stretch;
        box-sizing: border-box;
    }
</style>
