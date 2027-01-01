<!-- Pieces of text side by side, with an accent divider between them if `showsep` is set.
     Plain text in its own colors by default; pass `piece` to show each one another way, e.g. as a heading. -->
<script lang="ts">
    import type { Snippet } from "svelte";
    import type { TextBlockCfgTemp } from "#lib/config";
    import { Tdiv } from "#lib/components";
    import { to_txtstyle } from "#lib/config";

    let { 
        txtspanarr,
        txtcolorarr = [],
        stylecfg,
        showsep,
        accentcolor,
        piece
    }: {
        txtspanarr: string[],
        txtcolorarr?: string[],
        stylecfg?: TextBlockCfgTemp,
        showsep?: boolean,
        accentcolor?: string,
        piece?: Snippet<[string]>   // then txtcolorarr and stylecfg are not used
    } = $props();

    let style = $derived(stylecfg ? to_txtstyle(stylecfg) : "");
</script>


<div class="polychromatic-text">
    {#each txtspanarr as span, i}
        {#if piece}
            {@render piece(span)}
        {:else}
            <span style={`color: ${txtcolorarr[i]}; ${style}`}>{span}</span>
        {/if}
        {#if showsep && i < txtspanarr.length - 1}
            <Tdiv {accentcolor} />
        {/if}
    {/each}
</div>


<style>
    .polychromatic-text {
        display: flex;
        align-items: center;
        align-content: center;
        gap: 0 12px;
        align-self: stretch;
        flex-wrap: wrap;
    }
</style>
