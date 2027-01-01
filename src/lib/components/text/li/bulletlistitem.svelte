<!-- "- item": arrow or doughnut bullet, 20px (mobile 18px) -->
<script lang="ts">
    import type { Snippet } from "svelte";
    import type { CvSpan } from "#lib/data/cv/types.ts";
    import { ismobile } from "#lib/config";
    import { DeltaArrow, Doughnut } from "#lib/components";
    import ListItem from "./listitem.svelte";

    let {
        txt,
        label,
        iconkey,
        indentlvl = 1,
        bullet = "deltaarrow",
        bulletcolor,
        children
    }: {
        txt: string | CvSpan[],
        label?: string,
        iconkey?: string,
        indentlvl?: number,
        bullet?: "deltaarrow" | "doughnut",
        bulletcolor: string,
        children?: Snippet
    } = $props();

    let size = $derived(ismobile() ? 18 : 20);
    let Bullet = $derived(bullet === "doughnut" ? Doughnut : DeltaArrow);
</script>


<ListItem {txt} {label} {iconkey} {indentlvl} {marker} {children} />

{#snippet marker()}
    <div class="bullet"><Bullet color={bulletcolor} {size} /></div>
{/snippet}


<style>
    /* 2px below the text's top (5px), as in KVP: centers the bullet on the first line */
    .bullet { display: flex; padding-top: 7px; }
</style>
