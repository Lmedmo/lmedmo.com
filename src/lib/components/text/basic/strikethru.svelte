<!-- Strikes through whatever is inside it -->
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


<s style:color={color}>{@render children()}</s>


<style>
    s { text-decoration: line-through 1.5px; }
</style>
