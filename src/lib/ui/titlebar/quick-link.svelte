<script lang="ts">
    import type { LinkTemp } from "$lib/data";
    import { LinkBtn, GithubBtn, LinkedinBtn, XBtn, EmailBtn } from "$lib/components/symbols";

    let {
        link,
        accentcolor
    }: {
        link: LinkTemp,
        accentcolor: string
    } = $props();

    let color = $derived(accentcolor);

    let size: number = 46;

    let desc = $derived(link.type);
</script>

<a href={link.url} target="_blank" rel="noopener noreferrer">
    {#if (desc === "GitHub")}
        <GithubBtn {color} {size} />
    {:else if (desc === "X")}
        <XBtn {color} {size} />
    {:else if (desc === "LinkedIn")}
        <LinkedinBtn {color} {size}/>
    {:else if (desc === "Email")}
        <EmailBtn {color} {size} />
    {:else}
        <LinkBtn {color} {size} />
    {/if}
</a>
