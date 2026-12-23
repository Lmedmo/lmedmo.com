<script lang="ts">
    import type { AppThemeOpt } from '#lib/config';
    import { slide } from 'svelte/transition';
    import { AppState, setTheme, SUN_ICON, SUN_NOFILL_ICON, MOON_ICON, MOON_NOFILL_ICON } from '#lib/config';
    import ActionbarButton from './actionbarbutton.svelte';

    let theme: AppThemeOpt = $derived(AppState.theme);
    let lightmode: boolean = $derived(theme === 'light');

    function setDark() {
        setTheme('dark');
    }
    function setLight() {
        setTheme('light');
    }
</script>


<!-- drawerpane (Figma: drawerpane): vertical glass pane holding the theme circle buttons -->
<div class="drawerpane" class:dark={!lightmode} transition:slide={{duration: 200, axis: 'y'}}>
    <div class="buttonbox">
        <ActionbarButton selected={!lightmode} iconA={MOON_NOFILL_ICON} iconB={MOON_ICON} label="Dark theme" onclick={setDark} />
        <ActionbarButton selected={lightmode} iconA={SUN_NOFILL_ICON} iconB={SUN_ICON} label="Light theme" onclick={setLight} />
    </div>
</div>


<style>
    .drawerpane {
        position: relative;
        display: flex;
        box-sizing: border-box;
        padding: 6px 5px;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        border-radius: 30px;
        backdrop-filter: blur(2.5px);
        box-shadow:
            3px 4px 10px 0 rgba(64, 64, 64, 0.20),
            2px 2px 5px 0 rgba(255, 255, 255, 0.70) inset,
            -2px -2px 5px 0 rgba(255, 255, 255, 0.45) inset;
    }
    /* Light: pale layer soft-light blended with the page behind the pane */
    .drawerpane::before {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: inherit;
        background: rgba(240, 240, 240, 0.45);
        mix-blend-mode: soft-light;
        pointer-events: none;
    }
    .drawerpane.dark {
        background: radial-gradient(ellipse farthest-side,
            rgba(85, 85, 85, 0.57) 35%,
            rgba(85, 85, 85, 0.48) 90%,
            rgba(85, 85, 85, 0.45) 100%
        );
        box-shadow:
            3px 3px 12px 0 rgba(85, 85, 85, 0.30),
            2px 2px 2px 0 rgba(255, 255, 255, 0.18) inset,
            -2px -2px 2px 0 rgba(255, 255, 255, 0.18) inset;
    }
    .drawerpane.dark::before { display: none; }

    .buttonbox {
        position: relative;
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 6px;
    }
</style>
