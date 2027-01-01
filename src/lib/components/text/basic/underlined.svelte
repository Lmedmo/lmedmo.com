<!-- Underlines whatever is inside it -->
<script lang="ts">
    import type { Snippet } from "svelte";

    let {
        color,
        children
    }: {
        color?: string,     // of the line; give the text's color, or it takes the page's
        children: Snippet
    } = $props();
</script>


<u style:color={color}>{@render children()}</u>


<style>
    u {
        text-decoration: underline 1.5px;
        text-underline-offset: 3px;
    }
</style>
