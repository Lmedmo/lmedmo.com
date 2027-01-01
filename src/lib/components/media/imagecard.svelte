<script lang="ts">
    import type { AppDocObj } from "#lib/config";
    import { AppState } from "#lib/config";

    let {
        doc,
        alt,
        maxwidth,
    }: {
        doc: AppDocObj,
        alt?: string,
        maxwidth?: number, // px; without it the card fills the space it gets
    } = $props();

    // Fall back to a readable label built from the file name ("financeapp_db.png" -> "financeapp db")
    let alttxt = $derived(alt ?? doc.filename.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " "));

    // Natural size of the loaded image; its ratio is exposed as --imgratio so a parent row
    // can size cards in proportion (flex-grow by ratio = equal heights, widths filling the row)
    let natw: number = $state(0);
    let nath: number = $state(0);
    let ratio = $derived(natw && nath ? natw / nath : 1);

    let dark: boolean = $derived(AppState.theme === "dark");

    //~ Full-screen preview ------------------------------------------------------------- */
    // A modal <dialog> sits in the browser's top layer (above the titlebar, sidebar and action bar),
    // closes on Esc natively, and its ::backdrop darkens and blurs the page behind it.
    const PREVIEW_SCALE = 0.88; // share of the viewpane's width the preview spans

    let trigger: HTMLButtonElement | undefined = $state();
    let dialog: HTMLDialogElement | undefined = $state();
    let open: boolean = $state(false);
    let panew: number = $state(0);

    // Width of the page content (the viewpane this card sits in), or the window if there is none
    function measure() {
        const pane = trigger?.closest(".viewpane");
        panew = pane ? pane.getBoundingClientRect().width : window.innerWidth;
    }

    function openpreview() {
        measure();
        open = true; // renders the full-size <img> only while the preview is up
        dialog?.showModal();
    }

    function closepreview() {
        dialog?.close(); // fires onclose, which resets the state
    }

    // Width is 88% of the viewpane, but never so wide that the image would be taller than 88% of the screen
    let previewstyle = $derived(`width: min(${Math.round(panew * PREVIEW_SCALE)}px, calc(88dvh * ${ratio}));`);
</script>

<svelte:window onresize={() => { if (open) measure(); }} />


<!-- imagecard: a project screenshot framed as a rounded card; click/tap opens it full screen.
     Light = white rim + soft drop shadow (matches nestedinfocard), dark = inner highlight rim. -->
<div class="imagecard" style="--imgratio: {ratio};" style:max-width={maxwidth ? `${maxwidth}px` : undefined}>
    <button class="imageframe trigger" class:dark type="button" bind:this={trigger} onclick={openpreview}
        aria-label={`View ${alttxt} full screen`} aria-haspopup="dialog"
    >
        <img class="image" src={doc.filepath} alt={alttxt} loading="lazy" decoding="async"
            bind:naturalWidth={natw} bind:naturalHeight={nath}
        />
    </button>
</div>

<!-- Clicking anywhere (image or darkened backdrop) closes; Esc is handled by the dialog itself -->
<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
<dialog class="imgpreview" class:dark bind:this={dialog} aria-label={alttxt}
    onclick={closepreview} onclose={() => (open = false)}
>
  {#if open}
    <div class="imageframe previewframe" class:dark style={previewstyle}>
        <img class="image" src={doc.filepath} alt={alttxt} decoding="async" />
    </div>
    <div class="closepane glasspane">
        <button class="closebtn glassbtn" class:dark type="button" aria-label="Close preview" onclick={closepreview}>
            <svg class="btnface" width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                <path d="M1.5 1.5l11 11M12.5 1.5l-11 11" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
            </svg>
        </button>
    </div>
  {/if}
</dialog>


<style>
    .imagecard {
        display: flex;
        padding: 4px 0;
        justify-content: center;
        align-items: center;
        align-self: stretch;
        /* Narrowest a card gets in a row: past this the row wraps (on phones) instead of shrinking */
        min-width: 240px;
    }

    /* Shared rounded frame (card and preview) */
    .imageframe {
        position: relative;
        display: flex;
        box-sizing: border-box;
        width: 100%;
        border: 2px solid #FFFFFF;
        border-radius: 28px;
        overflow: clip;
        background: rgba(255, 255, 255, 0.60);
        box-shadow: 4px 4px 15px 0 rgba(77, 77, 77, 0.10);
    }
    /* Inset shadows paint under an <img>, so the dark rim highlight sits on an overlay above it */
    .imageframe.dark {
        border: none;
        background: rgba(0, 0, 0, 0.35);
        box-shadow: 4px 4px 10px 0 rgba(64, 64, 64, 0.10);
    }
    .imageframe.dark::after {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: inherit;
        corner-shape: inherit;
        box-shadow:
            2px 2px 5px 0 rgba(255, 255, 255, 0.35) inset,
            -2px -2px 5px 0 rgba(255, 255, 255, 0.35) inset;
        pointer-events: none;
    }
    .image {
        display: block;
        width: 100%;
        height: auto;
        border-radius: 26px; /* frame radius minus the 2px rim */
    }
    .imageframe.dark .image {
        border-radius: inherit;
    }

    /* Card as a button: reset the native button look, hint that it opens */
    .trigger {
        padding: 0;
        margin: 0;
        font: inherit;
        color: inherit;
        cursor: zoom-in;
        transition: transform 220ms var(--spring), box-shadow 160ms ease; /* --spring is set in +layout.svelte */
        -webkit-tap-highlight-color: transparent;
    }
    /* Only with a real pointer: on touch screens hover would stick after a tap */
    @media (hover: hover) {
        .trigger:hover {
            transform: translateY(-1px) scale(1.01);
            box-shadow: 5px 6px 18px 0 rgba(77, 77, 77, 0.18);
        }
    }
    /* After hover, to win over it. Less than the small buttons: the same percentage moves a large card's edges further. */
    .trigger:active {
        transform: scale(0.985);
        transition-duration: 80ms;
    }
    .trigger:focus-visible {
        outline: 2px solid #0080FF;
        outline-offset: 2px;
    }

    /* Preview dialog: fills the screen (transparent) and centers the framed image */
    .imgpreview {
        position: fixed;
        inset: 0;
        width: 100%;
        height: 100%;
        max-width: none;
        max-height: none;
        margin: 0;
        padding: 0;
        border: none;
        background: transparent;
        overflow: hidden;
        cursor: zoom-out;
    }
    .imgpreview[open] {
        display: flex;
        justify-content: center;
        align-items: center;
    }
    .imgpreview::backdrop {
        background: rgba(32, 32, 32, 0.35);
        backdrop-filter: blur(6px);
    }
    .imgpreview.dark::backdrop {
        background: rgba(0, 0, 0, 0.55);
    }
    .previewframe {
        flex: none;
        max-width: none;
        border-radius: 22px;
        box-shadow: 6px 8px 30px 0 rgba(0, 0, 0, 0.30);
        animation: previewin 180ms ease-out;
    }
    .previewframe .image {
        border-radius: 20px;
    }
    .previewframe.dark .image {
        border-radius: inherit;
    }

    /* Close button, in the top-right corner of the screen: a glass pane and button like the titlebar's (.glasspane and
       .glassbtn in +layout.svelte) */
    .closepane {
        position: absolute;
        top: 12px;
        right: 12px;
        padding: 4px;
        border-radius: 50%;
    }
    .closebtn {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 40px;
        height: 40px;
        padding: 0;
        border: none;
        border-radius: 50%;
        color: #404040;
        background: transparent;
    }
    .closebtn.dark { color: #FFFFFF; }

    /* Keep the page from scrolling under the open preview */
    :global(html:has(dialog.imgpreview[open])) {
        overflow: hidden;
    }

    @keyframes previewin {
        from { opacity: 0; transform: scale(0.96); }
        to   { opacity: 1; transform: scale(1); }
    }
    @media (prefers-reduced-motion: reduce) {
        .trigger, .trigger:hover, .trigger:active { transition: none; transform: none; }
        .previewframe { animation: none; }
    }

    /* Figma's corner smoothing at 60% (see "Smooth corners" in sectiontabs.svelte), at radii that look about as round as the
       ones above. Browsers without corner-shape keep the round corners above. */
    @supports (corner-shape: superellipse(1.78)) {
        .imageframe { border-radius: 24.4px; corner-shape: superellipse(1.78); }
        .image { border-radius: 22.6px; corner-shape: superellipse(1.78); }
        .previewframe { border-radius: 19.1px; corner-shape: superellipse(1.78); }
        .previewframe .image { border-radius: 17.4px; corner-shape: superellipse(1.78); }
        .imageframe.dark .image { border-radius: inherit; corner-shape: superellipse(1.78); }
    }
</style>
