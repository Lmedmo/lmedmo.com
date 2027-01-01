<!-- Shows content parsed from a cv-*.md file. Each kind of block goes to its own component, one to one;
     pages only place the headings, cards and buttons around it. -->
<script lang="ts">
    import type { Snippet } from "svelte";
    import type { CvBlock, CvListItem } from "#lib/data/cv/types.ts";
    import { cvfile, cvtopic } from "#lib/data/cv/resolve.ts";
    import {
        AlphaListItem, AsideBlock, BulletTxt, CheckListItem, CodeBlock, Hdiv, ImageCard, Inline, NumberListItem, Quote, TopicTag
    } from "#lib/components";

    let { blocks, accentcolor, name = "" }: {
        blocks: CvBlock[],
        accentcolor: string,
        name?: string       // the entry's; describes images that have no alt text
    } = $props();
</script>


{#each blocks as block}
    {#if block.kind === "text"}
        <p><Inline txt={block.spans} /></p>
    {:else if block.kind === "list"}
        {@render list(block.items)}
    {:else if block.kind === "quote"}
        <Quote quotxt={block.spans} color={accentcolor} />
    {:else if block.kind === "code"}
        <CodeBlock txt={block.text} lang={block.lang} {accentcolor} />
    {:else if block.kind === "divider"}
        <Hdiv height={2} color={accentcolor} />
    {:else if block.kind === "images"}
        <!-- A file that is missing from docs.svelte.ts is left out; `bun run check:cv` reports it -->
        {@const images = block.images.map((i) => ({ ...i, doc: cvfile(i.file) })).filter((i) => i.doc)}
        {#if images.length}
            <div class="imagerow">
              {#each images as { doc, label, width }}
                {#if doc}<ImageCard {doc} alt={label || `${name} image`} maxwidth={width} />{/if}
              {/each}
            </div>
        {/if}
    {:else if block.kind === "aside"}
        {@const { label, iconkey, topics, text } = block.aside}
        <AsideBlock labeltxt={label} labeliconkey={iconkey} {accentcolor}>
            {#snippet blocks()}
                {#if topics}
                    {#each topics as topic}<TopicTag keyword={cvtopic(topic)?.key ?? topic} />{/each}
                {:else}
                    {#each text as spans}<p class="asidetxt"><Inline txt={spans} /></p>{/each}
                {/if}
            {/snippet}
        </AsideBlock>
    {/if}
{/each}


{#snippet list(items: CvListItem[])}
    {#each items as item}
        {@render listitem(item, item.children.length ? nested : undefined)}

        {#snippet nested()}{@render list(item.children)}{/snippet}
    {/each}
{/snippet}

{#snippet listitem({ marker, spans, label, iconkey }: CvListItem, children?: Snippet)}
    {#if marker.kind === "number"}
        <NumberListItem txt={spans} {label} {iconkey} num={marker.num} numcolor={accentcolor} {children} />
    {:else if marker.kind === "alpha"}
        <AlphaListItem txt={spans} {label} {iconkey} char={marker.char} charcolor={accentcolor} {children} />
    {:else if marker.kind === "check"}
        <CheckListItem txt={spans} {label} {iconkey} checked={marker.checked} boxcolor={accentcolor} {children} />
    {:else}
        <BulletTxt txt={spans} {label} {iconkey} bulletcolor={accentcolor} {children} />
    {/if}
{/snippet}


<style>
    /* Lines up with list items and KVPs */
    p {
        align-self: stretch;
        margin: 0;
        padding: 5px 7px 0 7px;
    }
    /* Images side by side, wrapping when the card is too narrow. Each grows by its own proportions, so
       they end up equally tall. (Times 10 because a portrait image alone, below 1, wouldn't fill the row.) */
    .imagerow {
        display: flex;
        flex-wrap: wrap;
        align-items: flex-start;
        align-self: stretch;
        gap: 0 20px;
        padding: 12px 7px 0 7px;
    }
    .imagerow > :global(.imagecard) { flex: calc(var(--imgratio, 1) * 10) 1 0; }

    /* Paragraphs in an aside: each on its own row, although tags there sit side by side */
    .asidetxt {
        flex: 1 0 100%;
        min-width: 0;
        padding: 0 3px;
    }
</style>
