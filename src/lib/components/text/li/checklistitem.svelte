<!-- "- [ ] item" / "- [x] item": checkbox in the accent color, 20px (mobile 18px). Shows a state; it is not clickable. -->
<script lang="ts">
    import type { Snippet } from "svelte";
    import type { CvSpan } from "#lib/data/cv/types.ts";
    import { ismobile } from "#lib/config";
    import { CheckBox } from "#lib/components";
    import ListItem from "./listitem.svelte";

    let {
        txt,
        label,
        iconkey,
        checked = false,
        indentlvl = 1,
        boxcolor,
        children
    }: {
        txt: string | CvSpan[],
        label?: string,
        iconkey?: string,
        checked?: boolean,
        indentlvl?: number,
        boxcolor: string,
        children?: Snippet
    } = $props();

    let size = $derived(ismobile() ? 18 : 20);
</script>


<ListItem {txt} {label} {iconkey} {indentlvl} {marker} {children} />

{#snippet marker()}
    <div class="box"><CheckBox {checked} color={boxcolor} {size} /></div>
{/snippet}


<style>
    /* Same offset as a bullet: centers the box on the first line */
    .box { padding-top: 7px; }
</style>
