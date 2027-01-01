<!-- Icon link button: the title bar's links, and the links beside headings on the résumé pages (mdlinks.svelte) -->
<script lang="ts">
    import { asset } from "$app/paths";
    import type { AssetPath } from "$app/types";
    import type { AppIconTemp, LinkTypeOption, AppThemeOpt, ButtonIconSet } from "#lib";
    import {
        AppState,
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
        HUGGINGFACE_DOL_NOFILL_ICON,
        HUGGINGFACE_HOVER_ICON,
        HUGGINGFACE_LOD_NOFILL_ICON,
        PHONE_DOL_NOFILL_ICON,
        PHONE_HOVER_ICON,
        PHONE_LOD_NOFILL_ICON,
        DISCORD_DOL_NOFILL_ICON,
        DISCORD_HOVER_ICON,
        DISCORD_LOD_NOFILL_ICON,
        X_HOVER_ICON,
        X_DOL_NOFILL_ICON,
        X_LOD_NOFILL_ICON
    } from "#lib/config";

    let {
    	type, // "GitHub" | "LinkedIn" | "X" | "Website" | "Email" | "Phone" | "Discord"
    	url,
    	label = type, // For screen readers
    }: {
		type: LinkTypeOption,
		url: string,
		label?: string,
    } = $props();

    // Web pages open in a new tab; mailto: and tel: don't, which could leave an empty tab behind
    let target = $derived(url.startsWith("http") ? "_blank" : undefined);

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
            case "Phone":
                return { light: PHONE_DOL_NOFILL_ICON, dark: PHONE_LOD_NOFILL_ICON, hover: PHONE_HOVER_ICON }
            case "Discord":
                return { light: DISCORD_DOL_NOFILL_ICON, dark: DISCORD_LOD_NOFILL_ICON, hover: DISCORD_HOVER_ICON }
            case "Hugging Face":
                return { light: HUGGINGFACE_DOL_NOFILL_ICON, dark: HUGGINGFACE_LOD_NOFILL_ICON, hover: HUGGINGFACE_HOVER_ICON }
            case "X":
                return { light: X_DOL_NOFILL_ICON, dark: X_LOD_NOFILL_ICON, hover: X_HOVER_ICON }
            default:
                return { light: LINK_DOL_NOFILL_ICON, dark: LINK_LOD_NOFILL_ICON, hover: LINK_HOVER_ICON }
        }
    })

    let resticon: AppIconTemp = $derived(theme === "light" ? iconset.light : iconset.dark);

    function iconsrc(icon: AppIconTemp) {
        return asset(`${icon.pack}/${icon.key}.svg` as AssetPath);
    }
</script>

<!-- Both icons are always there, stacked, so CSS can fade between them: on hover (or keyboard focus) the
     colored badge grows in over the plain icon, and the button lifts a little. It sinks while pressed. -->
<a class="linkbtn" href={url} aria-label={label} {target} rel={target && "noopener noreferrer"}>
    <img class="rest" src={iconsrc(resticon)} alt="" />
    <img class="badge" src={iconsrc(iconset.hover)} alt="" fetchpriority="low" />
</a>

<style>
    .linkbtn {
        display: grid;
        height: 40px;
        width: 40px;
        flex-shrink: 0;
        border-radius: 50%;
        cursor: pointer;
        transition: transform 220ms var(--spring); /* --spring is set in +layout.svelte */
    }
    img {
        grid-area: 1 / 1; /* on top of each other */
        width: 100%;
        height: 100%;
        transition: opacity 160ms ease, transform 260ms var(--spring);
    }
    .badge {
        opacity: 0;
        transform: scale(0.55);
    }

    /* Active state. Hover only where there is a real pointer: on touch screens it would stick after a tap. */
    @media (hover: hover) {
        .linkbtn:hover { transform: translateY(-1px) scale(1.06); }
        .linkbtn:hover .badge { opacity: 1; transform: none; }
        .linkbtn:hover .rest { opacity: 0; }
    }
    .linkbtn:focus-visible {
        outline: 2px solid #0080FF;
        outline-offset: 2px;
    }
    .linkbtn:focus-visible .badge { opacity: 1; transform: none; }
    .linkbtn:focus-visible .rest { opacity: 0; }

    /* After hover, to win over it */
    .linkbtn:active {
        transform: scale(0.92);
        transition-duration: 80ms;
    }

    /* Reduced motion: only the fade */
    @media (prefers-reduced-motion: reduce) {
        .linkbtn, .linkbtn:hover, .linkbtn:active, .badge { transform: none; }
        img { transition: opacity 160ms ease; }
    }
</style>
