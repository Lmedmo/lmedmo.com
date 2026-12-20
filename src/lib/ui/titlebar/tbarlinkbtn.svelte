<script lang="ts">
    import { AppState, type AppIconTemp, type LinkTypeOption, type AppTheme } from "#lib";
    import { Iconblock, LinkBtn, GithubBtn, LinkedinBtn, XBtn, EmailBtn } from "#lib/components";

    let {
    	type,
    	displayname,
    	url,
    	icon,
    	hovicon,
        accentcolor
    }: {
		type: LinkTypeOption,
		displayname: string,
		url: string,
		icon?: AppIconTemp,
		hovicon?: AppIconTemp,
        accentcolor: string
    } = $props();

    let theme: AppTheme = $derived(AppState.theme);
    let color = $derived(theme === "light" ? "#000000" : "#FFFFFF");
    // let linkicon = $derived(icon);
	// let hovericon = $derived(hovicon);
	// let txt = $derived(displayname);

    let size: number = 40;
    // Resting icons are white on the dark title bar panes; accent color is still used for hover
    // let restcolor: string = "#FFFFFF";

    let desc = $derived(type);
</script>

<a href={url} target="_blank" rel="noopener noreferrer">
    {#if (desc === "GitHub")}
        <GithubBtn {color} {size} iconcolor={color} />
        <!-- <Iconblock icon={linkicon} style={"link"} /> -->
    {:else if (desc === "X")}
        <XBtn {color} {size} iconcolor={color} />
        <!-- <Iconblock icon={linkicon} style={"link"} /> -->
    {:else if (desc === "LinkedIn")}
        <LinkedinBtn {color} {size} iconcolor={color}/>
        <!-- <Iconblock icon={linkicon} style={"link"} /> -->
    {:else if (desc === "Email")}
        <EmailBtn {color} {size} iconcolor={color} />
		<!-- <Iconblock icon={linkicon} style={"link"} /> -->
    {:else}
        <LinkBtn {color} {size} iconcolor={color} />
        <!-- <Iconblock icon={linkicon} style={"link"} /> -->
    {/if}
</a>
