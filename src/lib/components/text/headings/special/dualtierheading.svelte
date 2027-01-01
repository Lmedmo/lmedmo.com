<!-- Dual-tier heading: icon (80px, mobile 62px) beside two lines, each its own heading component.
       Tier 1: H1, or several H1s with accent dividers between them (PolyChromaTxt)
       Tier 2: H3
     The headings set their own font and mobile size. -->
<script lang="ts">
    import { asset } from "$app/paths";
    import type { AssetPath } from "$app/types";
    import { AppConfig, findicon, ismobile } from "#lib/config";
    import { H1, H3, PolyChromaTxt } from "#lib/components";

    let {
        t1,
        t2,
        accentcolor,
        iconkey
    }: {
        t1: string[],
        t2?: string,
        accentcolor: string,
        iconkey?: string
    } = $props();

    let icon = $derived(iconkey ? findicon(iconkey) : undefined);
</script>


<div class="heading" class:mobile={ismobile()} style:max-width="{AppConfig.contentmaxwidth}px">
  {#if icon}
    <img class="icon" src={asset(`${icon.pack}/${icon.key}.svg` as AssetPath)} alt="" />
  {/if}
    <div class="tiers">
      {#if t1.length > 1}
        <PolyChromaTxt txtspanarr={t1} showsep={true} {accentcolor} piece={title} />
      {:else}
        {@render title(t1[0])}
      {/if}
      {#if t2}
        <H3 htxt={t2} eol={false} inblock />
      {/if}
    </div>
</div>

{#snippet title(txt: string)}
    <H1 htxt={txt} eol={false} inblock />
{/snippet}


<style>
    .heading {
        display: flex;
        box-sizing: border-box;
        align-items: center;
        align-self: stretch;
        gap: 18px;
        padding: 35px 0 2px 3px;
    }
    .icon {
        display: block;
        flex-shrink: 0;
        width: 80px;
        height: 80px;
        object-fit: contain;
        filter: drop-shadow(5.152px 5.152px 9.659px rgba(0, 0, 0, 0.15));
    }
    .tiers {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        flex: 1 0 0;
        min-width: 0;
    }

    /* Mobile: the titles often wrap, so the icon stays at the top */
    .heading.mobile {
        align-items: flex-start;
        gap: 14px;
        padding-top: 30px;
    }
    .mobile .icon {
        width: 62px;
        height: 62px;
        filter: drop-shadow(4.441px 4.441px 8.327px rgba(0, 0, 0, 0.15));
    }
</style>
