<script lang="ts">
    import type { BasicInfoTemp, LinkTemp } from "$lib/data";
    import type { AppPageCfgTemp } from "$lib/config";
    import { asset } from '$app/paths';
    import { AppConfig } from "$lib/config";
    import { BASIC_INFO } from "$lib/data";
    import { Titlebar } from "$lib/ui";

	let { children } = $props();

    let pages: AppPageCfgTemp[] = AppConfig.pages;
    let info: BasicInfoTemp = BASIC_INFO;
    
    let fullname: string = $derived(`${info.first_name} ${info.last_name}`);
    let links: LinkTemp[] = $derived(info.meta.links);

    let fontpath = $derived(asset('/fonts/fonts.css'));
</script>

<svelte:head>
    <title>{fullname}</title>
    <meta name="description" content="Personal Website" />
	<link rel="stylesheet" href={fontpath} />
</svelte:head>

<div class="f0">
    <Titlebar title={fullname} {pages} {links} />
    <div class="f1_pageBox">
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
		bottom: 0px;
		left: 0px;
      /* Layout */
		display: flex;
		box-sizing: border-box;
		flex-direction: column;
		align-items: center;
        align-self: stretch;
        flex: 1 0 0;
		padding: 6px;
        gap: 8px;
		overflow: hidden;
        background: linear-gradient(121deg, #ffffff00 50%, #ffffff80 100%), #F4F4F4;
    }
    .f1_pageBox {
        display: flex;
        box-sizing: border-box;
        min-width: 370px;
        flex-direction: column;
        align-items: center;
        flex: 1 0 0;
        align-self: stretch;
        overflow: hidden;
        /* overflow-y: hidden;
        overflow-x: hidden; */
    }
</style>
