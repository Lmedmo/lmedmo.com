<!-- %%Links%% of an entry in a cv-*.md file: a row of icon buttons, for the right side of its heading.
     They are the title bar's own link buttons; the url decides the icon. -->
<script lang="ts">
    import type { CvEntry } from "#lib/data/cv/types.ts";
    import { cvlinktype } from "#lib/data/cv/resolve.ts";
    import TbarLinkBtn from "#lib/ui/titlebar/tbarlinkbtn.svelte";

    let { entry }: { entry: CvEntry } = $props();
</script>


{#if entry.links.length}
    <div class="links">
      {#each entry.links as link}
        <TbarLinkBtn type={cvlinktype(link.url)} url={link.url} label={`${link.label}: ${entry.name}`} />
      {/each}
    </div>
{/if}


<style>
    .links {
        display: flex;
        flex-shrink: 0;
        align-items: center;
        gap: 10px;
        margin-left: auto; /* to the right, whatever the heading's width */
    }
</style>
