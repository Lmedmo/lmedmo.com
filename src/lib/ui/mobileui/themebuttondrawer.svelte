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
<div class="drawerpane glasspane" transition:slide={{duration: 200, axis: 'y'}}>
    <div class="buttonbox">
        <ActionbarButton selected={!lightmode} iconA={MOON_NOFILL_ICON} iconB={MOON_ICON} label="Dark theme" onclick={setDark} />
        <ActionbarButton selected={lightmode} iconA={SUN_NOFILL_ICON} iconB={SUN_ICON} label="Light theme" onclick={setLight} />
    </div>
</div>


<style>
    /* Its glass is .glasspane in +layout.svelte */
    .drawerpane {
        display: flex;
        box-sizing: border-box;
        padding: 6px 5px;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        border-radius: 30px;
    }

    .buttonbox {
        position: relative;
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 6px;
    }
</style>
