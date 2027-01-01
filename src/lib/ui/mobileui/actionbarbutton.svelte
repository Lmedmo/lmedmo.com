<script lang="ts">
    import type { AppIconStyleOpt, AppIconTemp } from "#lib/config";
    import { Iconblock } from "#lib/components";

    /**
     * Circular icon button (Figma: circlebutton), of the mobile action bar, the titlebar, and the arrows beside the
     * docked section tabs.
     * States, per theme:
     *  - normal:   icon only, no fill
     *  - hovered, focused, pressed: a clear glass circle (.glassbtn in +layout.svelte)
     *  - selected: the selected icon (it carries its own 3D fill) + soft drop shadow
     * What's selected grows in.
     *
     * By default a click toggles `selected`. Pass `onclick` to handle the click yourself
     * instead (e.g. radio-style buttons such as the theme drawer).
     *
     * With `href` it is a link. That, and a button that just does something (`momentary`), has no selected state, so it
     * shows the selected icon while it is pressed.
     */
    let {
        iconA, // Normal / hovered icon
        iconB, // Selected icon
        selected = $bindable(false),
        label = "",
        iconstyle = "mobl",
        opens = false,
        href = undefined,
        momentary = Boolean(href),
        onclick = undefined,
    }: {
        iconA: AppIconTemp,
        iconB: AppIconTemp,
        selected?: boolean,
        label?: string,
        iconstyle?: AppIconStyleOpt, // sets the size
        opens?: boolean, // It opens something, rather than being a choice: screen readers say "expanded", not "pressed"
        href?: string,
        momentary?: boolean,
        onclick?: (e: MouseEvent) => void,
    } = $props();


    function handleclick(e: MouseEvent) {
        if (onclick) onclick(e);
        else if (!momentary) selected = !selected;
    }
</script>


<!-- Always a real link or button, which the check cannot see -->
<!-- svelte-ignore a11y_no_static_element_interactions -->
<svelte:element this={href ? "a" : "button"}
    class="btn glassbtn"
    class:selected
    class:momentary
    {href}
    title={momentary ? label : undefined}
    aria-pressed={opens || momentary ? undefined : selected}
    aria-expanded={opens ? selected : undefined}
    aria-label={label || undefined}
    onclick={handleclick}
>
    <!-- Both icons are always there, stacked, so CSS can fade between them -->
    <span class="icons btnface">
        <span class="rest"><Iconblock icon={iconA} style={iconstyle} /></span>
        <span class="badge"><Iconblock icon={iconB} style={iconstyle} /></span>
    </span>
</svelte:element>


<style>
    .btn {
        display: flex;
        box-sizing: border-box;
        padding: 0;
        justify-content: center;
        align-items: center;
        border: none;
        border-radius: 24px;
        background: transparent;
    }

    .icons { display: grid; }
    .rest, .badge {
        grid-area: 1 / 1; /* on top of each other */
        display: flex;
        transition: opacity 160ms ease, transform 260ms var(--spring); /* --spring is set in +layout.svelte */
    }
    .badge {
        opacity: 0;
        transform: scale(0.55);
        filter: drop-shadow(2px 2px 1.5px rgba(68, 68, 68, 0.15));
    }

    /* Selected: the 3D icon supplies the fill */
    .btn.selected .badge, .btn.momentary:active .badge { opacity: 1; transform: none; }
    .btn.selected .rest, .btn.momentary:active .rest { opacity: 0; }

    /* Reduced motion: only the fades */
    @media (prefers-reduced-motion: reduce) {
        .rest, .badge { transform: none; transition: opacity 160ms ease; }
    }
</style>
