<script lang="ts">
    import type { AppPageCfgTemp, AppIconTemp, AppThemeOpt } from '#lib/config';
    import { AppState } from '#lib/config';
    import { 
        SHOWMENU_DOL_ICON,
        SHOWMENU_LOD_ICON,
        SHOWMENU_D_NOFILL_ICON,
        SHOWMENU_L_NOFILL_ICON,
        HOME_L_NOFILL_ICON,
        HOME_D_NOFILL_ICON,
        RESUME_D_NOFILL_ICON,
        RESUME_L_NOFILL_ICON,
        SETTINGS_DOL_ICON,
        SETTINGS_LOD_ICON,
        SETTINGS_D_NOFILL_ICON,
        SETTINGS_L_NOFILL_ICON
    } from '#lib/config';
    import ActionbarButton from './actionbarbutton.svelte';
    import MuiNavButton from './navbutton.svelte';
    import Themebuttondrawer from './themebuttondrawer.svelte';

    let {
        currentpage,
        sidebartoggle = $bindable(false)
    }: {
        currentpage: AppPageCfgTemp;
        sidebartoggle: boolean // appconfig: AppConfigTemp
    } = $props();

    let theme: AppThemeOpt = $derived(AppState.theme);
    let lightmode: boolean = $derived(theme === 'light');

    let selectfill = $derived(currentpage.colors.btnGrad); // nav buttons only

    let homebtnstate: boolean = $derived(currentpage.url === "/");
    let aboutbtnstate: boolean = $derived(!homebtnstate);

    let draweropen: boolean = $state(false);
    let drawerel: HTMLDivElement | undefined = $state();

    // Close the theme drawer when a click lands outside it and its settings button (same as the titlebar drawer)
    function onwindowclick(e: MouseEvent) {
        if (draweropen && drawerel && !drawerel.contains(e.target as Node)) {
            draweropen = false;
        }
    }

    // Actionbar: Selected icons carry their own fill: black on light theme, white on dark theme
    let sidebaricon: AppIconTemp = $derived(lightmode ? SHOWMENU_D_NOFILL_ICON : SHOWMENU_L_NOFILL_ICON);
    let sidebarselicon: AppIconTemp = $derived(lightmode ? SHOWMENU_LOD_ICON : SHOWMENU_DOL_ICON);

    let settingsicon: AppIconTemp = $derived(lightmode ? SETTINGS_D_NOFILL_ICON : SETTINGS_L_NOFILL_ICON);
    let settingsselicon: AppIconTemp = $derived(lightmode ? SETTINGS_LOD_ICON : SETTINGS_DOL_ICON);

    // Navigation icons (home, about) are no-fill
    let homeicon: AppIconTemp = $derived(lightmode ? HOME_D_NOFILL_ICON : HOME_L_NOFILL_ICON);
    let abouticon: AppIconTemp = $derived(lightmode ? RESUME_D_NOFILL_ICON : RESUME_L_NOFILL_ICON);
</script>

<svelte:window onclick={onwindowclick} />


<div class="actionbar" class:dark={!lightmode}>
    <div class="contentbox">
      <!--% Left Corner -->
        <div class="pane glasspane circle">
            <ActionbarButton bind:selected={sidebartoggle}
                iconA={sidebaricon}
                iconB={sidebarselicon}
                label="Toggle menu"
                opens
            />
        </div>
        
      <!--% Center -->
        <div class="pane glasspane pill">
            <MuiNavButton bind:selected={homebtnstate} icon={homeicon} selectedicon={HOME_L_NOFILL_ICON} link="/" {selectfill}/>
            <MuiNavButton bind:selected={aboutbtnstate} icon={abouticon} selectedicon={RESUME_L_NOFILL_ICON} link="/resume/skills" {selectfill}/>
        </div>
        
      <!--% Right Corner -->
        <div class="buttondrawer" bind:this={drawerel}>
          {#if draweropen}
            <Themebuttondrawer />
          {/if}
            <div class="pane glasspane circle">
                <ActionbarButton bind:selected={draweropen}
                    iconA={settingsicon}
                    iconB={settingsselicon}
                    label="Settings"
                    opens
                />
            </div>
        </div>
    </div>
</div>


<style>
    .actionbar { --bar: 255 255 255; }
    .actionbar.dark { --bar: 34 34 34; }

    .actionbar {
        position: sticky;
        bottom: 0;
        left: 0;
        right: 0;
        display: flex;
        box-sizing: border-box;
        min-height: 96px;
        padding: 18px 16px 20px 15px;
        justify-content: center;
        align-items: flex-end;
        align-self: stretch;
        background: linear-gradient(180deg, rgb(var(--bar) / 0), rgb(var(--bar) / 0.75) 50%, rgb(var(--bar)));
    }
    .contentbox {
        display: flex;
        flex: 1 0 0;
        justify-content: space-between;
        align-items: flex-end;
        align-self: stretch;
    }

    /* buttonpane (Figma): holds the control buttons. Its glass is .glasspane in +layout.svelte. */
    .pane {
        display: inline-flex;
        box-sizing: border-box;
        justify-content: center;
        align-items: center;
        border-radius: 30px;
    }
    .circle { padding: 5px; }
    .pill { padding: 5px 6px; gap: 6px; }

    .buttondrawer {
        display: inline-flex;
        flex-direction: column;
        justify-content: flex-end;
        align-items: flex-end;
        gap: 10px;
    }
</style>
