<script lang="ts">
    import { asset } from "$app/paths";
    import type { AssetPath } from "$app/types";
    import type { AppIconTemp, LinkTypeOption, AppThemeOpt, ButtonIconSet } from "#lib";
    import { AppState } from "#lib";
    import {
        EMAIL_HOVER_ICON,
        EMAIL_DOL_NOFILL_ICON,
        EMAIL_LOD_NOFILL_ICON,
        LINK_HOVER_ICON,
        LINK_DOL_NOFILL_ICON,
        LINK_LOD_NOFILL_ICON,
        LINKEDIN_HOVER_ICON,
        LINKEDIN_DOL_NOFILL_ICON,
        LINKEDIN_LOD_NOFILL_ICON,
        GITHUB_HOVER_ICON,
        GITHUB_DOL_NOFILL_ICON,
        GITHUB_LOD_NOFILL_ICON,
        X_HOVER_ICON,
        X_DOL_NOFILL_ICON,
        X_LOD_NOFILL_ICON
    } from "#lib";

    let {
    	type, // "GitHub" | "LinkedIn" | "X" | "Website" | "Email" | "Phone" | "Discord"
    	url,
    }: {
		type: LinkTypeOption,
		url: string,
    } = $props();

    let theme: AppThemeOpt = $derived(AppState.theme);

    let iconset: ButtonIconSet = $derived.by(()=>{
        switch (type) {
            case "Email":
                return { light: EMAIL_DOL_NOFILL_ICON, dark: EMAIL_LOD_NOFILL_ICON, hover: EMAIL_HOVER_ICON }
            case "GitHub":
                return { light: GITHUB_DOL_NOFILL_ICON, dark: GITHUB_LOD_NOFILL_ICON, hover: GITHUB_HOVER_ICON }
            case "Website":
                return { light: LINK_DOL_NOFILL_ICON, dark: LINK_LOD_NOFILL_ICON, hover: LINK_HOVER_ICON }
            case "LinkedIn":
                return { light: LINKEDIN_DOL_NOFILL_ICON, dark: LINKEDIN_LOD_NOFILL_ICON, hover: LINKEDIN_HOVER_ICON }
            case "X":
                return { light: X_DOL_NOFILL_ICON, dark: X_LOD_NOFILL_ICON, hover: X_HOVER_ICON }
            default:
                return { light: LINK_DOL_NOFILL_ICON, dark: LINK_LOD_NOFILL_ICON, hover: LINK_HOVER_ICON }
        }
    })

    let hovered = $state(false)
    
    let linkicon: AppIconTemp = $derived.by(()=>{
        if (hovered){
            return iconset.hover
        } else if (theme === "light"){
            return iconset.light
        } else {
            return iconset.dark
        }
    });

    let iconsrc = $derived(asset(`${linkicon.pack}/${linkicon.key}.svg` as AssetPath))

    function onmouseenter() {
        hovered = true;
    }
    function onmouseleave() {
        hovered = false;
    }
</script>

<a class={"linkbtn"} href={url} {onmouseenter} {onmouseleave} target="_blank" rel="noopener noreferrer">
    <img src={iconsrc} alt={linkicon.alt} />
</a>

<style>
    .linkbtn {
        display: flex;
        flex-direction: column;
        box-sizing: border-box;
        background: none;
        border: none;
        aspect-ratio: 1/1;
        height: 40px;
        width: 40px;
        justify-content: center;
        align-items: center;
        flex-shrink: 0;
        cursor: pointer;
    }
    img {
        display: flex;
        box-sizing: border-box;
        width: 100%;
        height: 100%;
        justify-content: center;
        align-items: center;
    }
</style>