<!-- Shows text from the Markdown parser, picking the basic block for each piece: Txt, Code or an icon, wrapped in
     Strk, Undr and Hl as needed. Blocks that contain text (list items, quotes, ...) use this and only
     take care of their own marker and layout.

     The parent must let text flow: directly inside a flex container, each piece becomes its own column. -->
<script lang="ts">
    import type { TextBlockCfgTemp } from "#lib/config";
    import type { CvHighlight, CvSpan } from "#lib/data/cv/types.ts";
    import { AppState, findicon, FONTCFG_MULISH, themebodytxt } from "#lib/config";
    import { Code, Hl, Iconblock, Strk, Txt, Undr } from "#lib/components";

    let {
        txt,
        txtstylecfg
    }: {
        txt: string | CvSpan[],
        txtstylecfg?: TextBlockCfgTemp  // base style; body text if not given
    } = $props();

    let cfg: TextBlockCfgTemp = $derived(txtstylecfg ?? {
        fontlvloptvals: FONTCFG_MULISH.reg,
        fontfam: FONTCFG_MULISH.fontfamily,
        color: themebodytxt(AppState.theme),
        fxstyle: "font-feature-settings: 'case' on, 'liga' off;"
    });

    // Neighbors with the same highlight share one box, e.g. ==some **bold** text==
    let runs = $derived.by(() => {
        const out: { highlight?: CvHighlight, spans: CvSpan[] }[] = [];
        for (const span of typeof txt === "string" ? [{ text: txt }] as CvSpan[] : txt) {
            const last = out.at(-1);
            if (last && last.highlight === span.highlight) last.spans.push(span);
            else out.push({ highlight: span.highlight, spans: [span] });
        }
        return out;
    });
</script>


{#each runs as run}
    {#if run.highlight}
        <Hl color={run.highlight}>{@render pieces(run.spans)}</Hl>
    {:else}
        {@render pieces(run.spans)}
    {/if}
{/each}


{#snippet pieces(spans: CvSpan[])}
    {#each spans as span}
        {@render struck(span)}
    {/each}
{/snippet}

{#snippet struck(span: CvSpan)}
    {#if span.strike}
        <Strk color={cfg.color}>{@render underlined(span)}</Strk>
    {:else}
        {@render underlined(span)}
    {/if}
{/snippet}

{#snippet underlined(span: CvSpan)}
    {#if span.underline}
        <Undr color={cfg.color}>{@render plain(span)}</Undr>
    {:else}
        {@render plain(span)}
    {/if}
{/snippet}

{#snippet plain(span: CvSpan)}
    {#if span.icon}
        <span class="icon"><Iconblock icon={findicon(span.icon)} style="tag" /></span>
    {:else if span.code}
        <Code txt={span.text} color={cfg.color} bold={span.bold} italic={span.italic} />
    {:else}
        <Txt txt={span.text} txtstylecfg={cfg} bold={span.bold} italic={span.italic} />
    {/if}
{/snippet}


<style>
    .icon {
        display: inline-flex;
        vertical-align: middle;
        position: relative;
        top: -1px; /* centers it on the text */
    }
</style>
