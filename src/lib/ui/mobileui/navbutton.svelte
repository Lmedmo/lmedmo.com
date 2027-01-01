<script lang="ts">
    import type { AppIconTemp } from "#lib/config";
    import { Iconblock } from "#lib/components";

    /**
     * Pill nav button (Figma: pillbutton), inside the pill buttonpane.
     *  - normal:   icon only
     *  - hovered, focused, pressed: a clear glass pill (.glassbtn in +layout.svelte)
     *  - selected: page gradient fill (`selectfill`) + white icon + soft drop shadow
     * What's selected grows in.
     */
    let {
        link,
        icon,
        selectedicon,
        selectfill = "#0080EE",
        selected = $bindable(),
    }: {
        link: string,
        icon: AppIconTemp,
        selectedicon: AppIconTemp,
        selectfill: string,
        selected: boolean,
    } = $props();

</script>


<!-- One element for both states, so the fill and the icons can animate between them.
     Without an href, the selected one is not a link: it can't be clicked or focused. -->
<a class="btn glassbtn" class:selected
    href={selected ? undefined : link}
    aria-current={selected ? "page" : undefined}
>
    <span class="fill" style:background={selectfill}></span>
    <span class="icons btnface">
        <span class="rest"><Iconblock {icon} style={"mobl"} /></span>
        <!-- Hidden from screen readers: the same name twice -->
        <span class="selicon" aria-hidden="true"><Iconblock icon={selectedicon} style={"mobl"} /></span>
    </span>
</a>


<style>
    .btn {
        display: inline-flex;
        box-sizing: border-box;
        padding: 0 14px;
        align-items: center;
        justify-content: center;
        text-decoration: none;
        border-radius: 24px;
    }

    /* The selected state's gradient */
    .fill {
        position: absolute;
        inset: 0;
        border-radius: inherit;
        pointer-events: none;
        opacity: 0;
        transform: scale(0.55);
        transition: opacity 160ms ease, transform 260ms var(--spring); /* --spring is set in +layout.svelte */
        filter: drop-shadow(2px 2px 1.5px rgba(68, 68, 68, 0.15));
        box-shadow:
            1px 1px 2px 0 rgba(255, 255, 255, 0.65) inset,
            -1px -1px 2px 0 rgba(255, 255, 255, 0.65) inset;
    }

    .icons { display: grid; }
    .rest, .selicon {
        grid-area: 1 / 1; /* on top of each other */
        display: flex;
        transition: opacity 160ms ease;
    }
    .selicon { opacity: 0; }

    .btn.selected .fill { opacity: 1; transform: none; }
    .btn.selected .selicon { opacity: 1; }
    .btn.selected .rest { opacity: 0; }

    /* Reduced motion: only the fades */
    @media (prefers-reduced-motion: reduce) {
        .fill { transform: none; transition: opacity 160ms ease; }
    }
</style>
