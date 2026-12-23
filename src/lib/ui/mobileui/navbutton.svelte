<script lang="ts">
    import type { AppIconTemp, AppThemeOpt } from "#lib/config";
    import { AppState } from "#lib/config";
    import { Iconblock } from "#lib/components";

    /**
     * Pill nav button (Figma: pillbutton), inside the pill buttonpane.
     *  - normal:   icon only
     *  - hovered:  frosted-glass pill (light: pale glass, dark: grey glass, darken-blended)
     *  - selected: page gradient fill (`selectfill`) + white icon + soft drop shadow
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

    let theme: AppThemeOpt = $derived(AppState.theme);
</script>


{#if selected}
<div class="btn selected" style:background={selectfill} aria-current="page">
    <Iconblock icon={selectedicon} style={"mobl"} />
</div>
{:else}
<a class="btn" class:dark={theme === "dark"} href={link}>
    <Iconblock icon={icon} style={"mobl"} />
</a>
{/if}

<style>
    .btn {
        position: relative;
        display: inline-flex;
        box-sizing: border-box;
        padding: 0 14px;
        align-items: center;
        justify-content: center;
        text-decoration: none;
        border-radius: 24px;
        cursor: pointer;
        -webkit-tap-highlight-color: transparent;
    }
    .btn > :global(*) { position: relative; }
    .btn:focus-visible {
        outline: 2px solid #0080FF;
        outline-offset: 2px;
    }
    /* Glass layer for the hovered state (pseudo-element so dark can blend) */
    a.btn::before {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: inherit;
        pointer-events: none;
        opacity: 0;
    }

    @media (hover: hover) {
        a.btn:hover {
            outline: 1px solid rgba(255, 255, 255, 0.20);
            outline-offset: -1px;
            box-shadow:
                2px 2px 3px 0 rgba(68, 68, 68, 0.15),
                0.6px 0.4px 1.2px 0 rgba(255, 255, 255, 0.75) inset,
                -0.5px -0.3px 1.2px 0 rgba(255, 255, 255, 0.75) inset;
        }
        a.btn:hover::before {
            opacity: 1;
            background: radial-gradient(ellipse farthest-side,
                rgba(244, 244, 244, 0.36) 70%,
                rgba(224, 224, 224, 0.34) 95%,
                rgba(218, 218, 218, 0.28) 100%
            );
            backdrop-filter: blur(3px);
        }
        a.btn.dark:hover {
            box-shadow:
                2px 2px 3px 0 rgba(68, 68, 68, 0.15),
                1px 1px 2px 0 rgba(255, 255, 255, 0.65) inset,
                -1px -1px 2px 0 rgba(255, 255, 255, 0.65) inset;
        }
        a.btn.dark:hover::before {
            background: radial-gradient(ellipse farthest-side,
                rgba(221, 221, 221, 0.54) 70%,
                rgba(187, 187, 187, 0.51) 95%,
                rgba(170, 170, 170, 0.42) 100%
            );
            backdrop-filter: blur(2.857px);
            mix-blend-mode: darken;
        }
    }

    .btn.selected {
        cursor: default;
        filter: drop-shadow(2px 2px 1.5px rgba(68, 68, 68, 0.15));
        box-shadow:
            1px 1px 2px 0 rgba(255, 255, 255, 0.65) inset,
            -1px -1px 2px 0 rgba(255, 255, 255, 0.65) inset;
    }
</style>
