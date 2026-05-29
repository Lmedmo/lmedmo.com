<script lang="ts">
    import type { LinkTemp } from "$lib/data";
    import { LinkIcon, GithubIcon, LinkedinIcon, XIcon } from "$lib/components/symbols";

    let {
        link,
        accentcolor
    }: {
        link: LinkTemp,
        accentcolor: string
    } = $props();

    let color = $derived(accentcolor);

    let size: number = 42;

    let desc = $derived(link.type);
</script>

<a href={link.url} target="_blank" rel="noopener noreferrer">
    {#if (desc === "GitHub")}
        <GithubIcon {color} {size} />
    {:else if (desc === "X")}
        <XIcon {color} {size} />
    {:else if (desc === "LinkedIn")}
        <LinkedinIcon {color} {size}/>
    {:else}
        <LinkIcon {color} {size} />
    {/if}
</a>