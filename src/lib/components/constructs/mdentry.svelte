<!-- Everything below an entry's own heading in a cv-*.md file, for inside an InfoCard: text and images,
     "####" sections, then download buttons. %%Links%% go beside the heading instead, with MdLinks. -->
<script lang="ts">
    import type { CvEntry } from "#lib/data/cv/types.ts";
    import { cvfile, cvicon } from "#lib/data/cv/resolve.ts";
    import { H4, IconTxtBtn, MdBlocks } from "#lib/components";

    let { entry, accentcolor }: { entry: CvEntry, accentcolor: string } = $props();
</script>


<MdBlocks blocks={entry.blocks} name={entry.name} {accentcolor} />

{#each entry.sections as section}
    <div class="section">
        <div class="heading"><H4 htxt={section.heading} icon={section.iconkey ? cvicon(section.iconkey) : undefined} /></div>
        <MdBlocks blocks={section.blocks} name={entry.name} {accentcolor} />
    </div>
{/each}

<!-- A file that is missing from docs.svelte.ts is left out; `bun run check:cv` reports it -->
{#if entry.attachments.length}
    <div class="btnrow" class:underimage={entry.images.length > 0}>
      {#each entry.attachments as file}
        {@const doc = cvfile(file.file)}
        {#if doc}
            <IconTxtBtn action="download" href={doc.filepath} assetname={doc.filename} maintxt={file.label} subtxt={file.note} {accentcolor} />
        {/if}
      {/each}
    </div>
{/if}


<style>
    .section {
        display: flex;
        flex-direction: column;
        align-self: stretch;
    }
    .section:not(:first-child) { padding-top: 14px; }
    .heading { padding-left: 7px; } /* lines up with the text below it */

    /* Buttons side by side; they wrap when the card is too narrow */
    .btnrow {
        display: flex;
        flex-wrap: wrap;
        justify-content: flex-end;
        align-self: stretch;
        gap: 12px;
        padding-top: 12px;
    }
    /* Below images, lined up with their left edge; otherwise on the right */
    .btnrow.underimage {
        justify-content: flex-start;
        padding-left: 7px;
    }
</style>
