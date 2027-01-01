<!-- The settings button, with a drawer to choose the light or dark theme -->
<script lang="ts">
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
    import ActionbarButton from '../mobileui/actionbarbutton.svelte';
    import TbarDrawer from './tbardrawer.svelte';

    let lightmode: boolean = $derived(AppState.theme === 'light');
    let darkmode: boolean = $derived(AppState.theme === 'dark');
</script>


<!-- Selected buttons use the filled 3D icon; resting buttons use the no-fill icon.
     Light mode uses dark-gear art, dark mode uses light-gear art. -->
<TbarDrawer
    icon={lightmode ? SETTINGS_D_NOFILL_ICON : SETTINGS_L_NOFILL_ICON}
    selicon={lightmode ? SETTINGS_LOD_ICON : SETTINGS_DOL_ICON}
    label="Settings"
>
    <ActionbarButton selected={lightmode} iconA={SUN_NOFILL_ICON} iconB={SUN_ICON} iconstyle="tbar" label="Light theme" onclick={() => setTheme('light')} />
    <ActionbarButton selected={darkmode} iconA={MOON_NOFILL_ICON} iconB={MOON_ICON} iconstyle="tbar" label="Dark theme" onclick={() => setTheme('dark')} />
</TbarDrawer>
