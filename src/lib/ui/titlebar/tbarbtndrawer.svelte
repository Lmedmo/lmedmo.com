<script lang="ts">
    import type { AppIconTemp, AppThemeOpt } from '#lib/config';
    import {
        AppState,
        setTheme,
        SETTINGS_LOD_ICON,
        SETTINGS_DOL_ICON,
        SETTINGS_D_NOFILL_ICON,
        SETTINGS_L_NOFILL_ICON,
        SUN_ICON,
        SUN_NOFILL_ICON,
        MOON_ICON,
        MOON_NOFILL_ICON
    } from '#lib/config';
    import { Iconblock } from '#lib/components';
    import { fade } from 'svelte/transition';

    let theme: AppThemeOpt = $derived(AppState.theme);
    let lightmode: boolean = $derived(theme === 'light');
    let darkmode: boolean = $derived(theme === 'dark');

    let draweropen: boolean = $state(false);

    // Selected buttons use the filled 3D icon; resting buttons use the no-fill icon.
    // Light mode uses dark-gear art, dark mode uses light-gear art.
    let settingsicon: AppIconTemp = $derived.by(() => {
        if (draweropen) return lightmode ? SETTINGS_LOD_ICON : SETTINGS_DOL_ICON;
        return lightmode ? SETTINGS_D_NOFILL_ICON : SETTINGS_L_NOFILL_ICON;
    });
    let lighticon: AppIconTemp = $derived(lightmode ? SUN_ICON : SUN_NOFILL_ICON);
    let darkicon: AppIconTemp = $derived(darkmode ? MOON_ICON : MOON_NOFILL_ICON);

    let rootel: HTMLDivElement | undefined = $state();

    function toggleDrawer() {
        draweropen = !draweropen;
    }

    // Close the drawer when a click lands anywhere outside this component
    function onwindowclick(e: MouseEvent) {
        if (draweropen && rootel && !rootel.contains(e.target as Node)) {
            draweropen = false;
        }
    }
</script>

<svelte:window onclick={onwindowclick} />


<div class="tbarbtndrawer" class:dark={darkmode} bind:this={rootel}>
    <!--% Settings button pane -->
    <div class="tbarbtnpane">
        <button
            class="tbarbtn"
            class:selected={draweropen}
            aria-label="Settings"
            aria-expanded={draweropen}
            onclick={toggleDrawer}
        >
            <Iconblock icon={settingsicon} style={"tbar"} />
        </button>
    </div>

    <!--% Theme drawer -->
    {#if draweropen}
        <div class="drawerpane" transition:fade={{ duration: 150 }}>
            <button class="tbarbtn" class:selected={lightmode} aria-label="Light mode" aria-pressed={lightmode} onclick={() => setTheme('light')}>
                <Iconblock icon={lighticon} style={"tbar"} />
            </button>
            <button class="tbarbtn" class:selected={darkmode} aria-label="Dark mode" aria-pressed={darkmode} onclick={() => setTheme('dark')}>
                <Iconblock icon={darkicon} style={"tbar"} />
            </button>
        </div>
    {/if}
</div>


<style>
    .tbarbtndrawer {
        position: relative;
        display: flex;
        flex-direction: column;
        align-items: center;
        flex-shrink: 0;
    }

    /* Panes: light = white radial glass, dark = grey radial glass */
    .tbarbtnpane, .drawerpane {
        position: relative;
        display: flex;
        box-sizing: border-box;
        justify-content: center;
        align-items: center;
    }
    .tbarbtnpane {
        padding: 4px;
        border-radius: 24px;
        background: radial-gradient(
            50% 50% at 50% 50%,
            rgba(255, 255, 255, 0.855) 35%,
            rgba(255, 255, 255, 0.72) 90%,
            rgba(255, 255, 255, 0.675) 100%
        );
        box-shadow:
            4px 3px 10px 0 rgba(128, 128, 128, 0.20),
            inset 3px 2px 5px 0 rgba(255, 255, 255, 0.60),
            inset -3px -2px 5px 0 rgba(255, 255, 255, 0.60);
        backdrop-filter: blur(1.5px);
    }
    .tbarbtndrawer.dark .tbarbtnpane {
        background: radial-gradient(
            50% 50% at 50% 50%,
            rgba(85, 85, 85, 0.57) 35%,
            rgba(85, 85, 85, 0.48) 90%,
            rgba(85, 85, 85, 0.45) 100%
        );
        box-shadow:
            3px 3px 12px 0 rgba(85, 85, 85, 0.30),
            inset 2px 2px 2px 0 rgba(255, 255, 255, 0.18),
            inset -2px -2px 2px 0 rgba(255, 255, 255, 0.18);
        backdrop-filter: blur(2.5px);
    }

    /* Drawer drops below the button pane, centered under the settings button */
    .drawerpane {
        position: absolute;
        top: calc(100% + 4px);
        left: 50%;
        transform: translateX(-50%);
        z-index: 1;
        padding: 4px 5px;
        gap: 6px;
        border-radius: 30px;
        box-shadow:
            3px 4px 10px 0 rgba(64, 64, 64, 0.20),
            inset 2px 2px 5px 0 rgba(255, 255, 255, 0.70),
            inset -2px -2px 5px 0 rgba(255, 255, 255, 0.45);
        backdrop-filter: blur(2.5px);
    }
    .drawerpane::before {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: inherit;
        background: rgba(240, 240, 240, 0.45);
        mix-blend-mode: soft-light;
        pointer-events: none;
    }
    .tbarbtndrawer.dark .drawerpane {
        background: radial-gradient(
            50% 50% at 50% 50%,
            rgba(85, 85, 85, 0.57) 35%,
            rgba(85, 85, 85, 0.48) 90%,
            rgba(85, 85, 85, 0.45) 100%
        );
        box-shadow:
            3px 3px 12px 0 rgba(85, 85, 85, 0.30),
            inset 2px 2px 2px 0 rgba(255, 255, 255, 0.18),
            inset -2px -2px 2px 0 rgba(255, 255, 255, 0.18);
    }
    .tbarbtndrawer.dark .drawerpane::before { display: none; }

    /* Round buttons. Normal: no fill. Hover: frosted-glass circle. Selected: the 3D icon art is the button. */
    .tbarbtn {
        position: relative;
        display: flex;
        padding: 0;
        justify-content: center;
        align-items: center;
        box-sizing: border-box;
        width: 40px;
        height: 40px;
        border: 0.95px solid transparent;
        border-radius: 24px;
        background: transparent;
        cursor: pointer;
        transition: background-color 120ms ease, box-shadow 120ms ease;
    }
    .tbarbtn:not(.selected):hover {
        border-color: rgba(255, 255, 255, 0.20);
        background: radial-gradient(circle, rgba(244, 244, 244, 0.36) 70%, rgba(224, 224, 224, 0.34) 95%, rgba(218, 218, 218, 0.28) 100%);
        box-shadow:
            0.95px 0.95px 2.86px 0 rgba(48, 48, 48, 0.15),
            inset 0.57px 0.38px 1.14px 0 rgba(255, 255, 255, 0.75),
            inset -0.48px -0.29px 1.14px 0 rgba(255, 255, 255, 0.75);
        backdrop-filter: blur(2.86px);
    }
    .tbarbtn.selected { cursor: default; }
    .tbarbtn:focus-visible { outline: 2px solid #0080FF; outline-offset: 2px; }
</style>
