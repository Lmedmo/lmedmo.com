<script lang="ts">
    import type { AppIconTemp, AppThemeOpt } from "#lib/config";
    import { AppState } from "#lib/config";
    import { Iconblock } from "#lib/components";

    /**
     * Circular icon button (Figma: circlebutton).
     * States, per theme:
     *  - normal:   icon only, no fill
     *  - hovered:  frosted-glass circle (light: pale glass, dark: grey glass, darken-blended)
     *  - selected: the selected icon (it carries its own 3D fill) + soft drop shadow
     *
     * By default a click toggles `selected`. Pass `onclick` to handle the click yourself
     * instead (e.g. radio-style buttons such as the theme drawer).
     */
    let {
        iconA, // Normal / hovered icon
        iconB, // Selected icon
        selected = $bindable(false),
        label = "",
        onclick = undefined,
    }: {
        iconA: AppIconTemp,
        iconB: AppIconTemp,
        selected?: boolean,
        label?: string,
        onclick?: () => void,
    } = $props();

    let theme: AppThemeOpt = $derived(AppState.theme);
    let icon: AppIconTemp = $derived(selected ? iconB : iconA);

    function handleclick() {
        if (onclick) onclick();
        else selected = !selected;
    }
</script>


<button
    class="btn"
    class:selected
    class:dark={theme === "dark"}
    aria-pressed={selected}
    aria-label={label || undefined}
    onclick={handleclick}
>
    <Iconblock icon={icon} style={"mobl"} />
</button>


<style>
    .btn {
        position: relative;
        display: flex;
        box-sizing: border-box;
        padding: 0;
        justify-content: center;
        align-items: center;
        border: none;
        border-radius: 24px;
        background: transparent;
        cursor: pointer;
        -webkit-tap-highlight-color: transparent;
    }
    .btn > :global(*) { position: relative; }
    .btn:focus-visible {
        outline: 2px solid #0080FF;
        outline-offset: 2px;
    }
    /* Glass layer for the hovered state (kept on a pseudo-element so dark can blend) */
    .btn::before {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: inherit;
        pointer-events: none;
        opacity: 0;
    }

    /* Hovered (only on devices that can really hover, so taps don't leave it stuck) */
    @media (hover: hover) {
        .btn:not(.selected):hover {
            box-shadow:
                2px 2px 3px 0 rgba(68, 68, 68, 0.15),
                0.571px 0.381px 1.143px 0 rgba(255, 255, 255, 0.75) inset,
                -0.476px -0.286px 1.143px 0 rgba(255, 255, 255, 0.75) inset;
            outline: 0.952px solid rgba(255, 255, 255, 0.20);
            outline-offset: -0.952px;
        }
        .btn:not(.selected):hover::before {
            opacity: 1;
            background: radial-gradient(circle farthest-side,
                rgba(244, 244, 244, 0.36) 70%,
                rgba(224, 224, 224, 0.34) 95%,
                rgba(218, 218, 218, 0.28) 100%
            );
            backdrop-filter: blur(2.857px);
        }
        .btn.dark:not(.selected):hover {
            outline: none;
            box-shadow:
                2px 2px 3px 0 rgba(68, 68, 68, 0.15),
                1px 1px 2px 0 rgba(255, 255, 255, 0.30) inset,
                -1px -1px 2px 0 rgba(255, 255, 255, 0.35) inset;
        }
        .btn.dark:not(.selected):hover::before {
            background: radial-gradient(circle farthest-side,
                rgba(221, 221, 221, 0.54) 70%,
                rgba(187, 187, 187, 0.51) 95%,
                rgba(170, 170, 170, 0.42) 100%
            );
            mix-blend-mode: darken;
        }
    }

    /* Selected: the 3D icon supplies the fill */
    .btn.selected {
        filter: drop-shadow(2px 2px 1.5px rgba(68, 68, 68, 0.15));
    }
</style>
