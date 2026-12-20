<script lang="ts">
    import type { AppPageCfgTemp, AppIconTemp, SidebarDisplayOpt, AppTheme } from '#lib/config';
    import { setTheme, AppState } from '#lib/config';
    import { slide } from 'svelte/transition';
    import { 
        QUESTION_L_ICON,
        SHOWMENU_DOL_ICON,
        SHOWMENU_LOD_ICON,
        SHOWMENU_D_NOFILL_ICON,
        SHOWMENU_L_NOFILL_ICON,
        HOME_DOL_ICON,
        HOME_LOD_ICON,
        HOME_L_NOFILL_ICON,
        HOME_D_NOFILL_ICON,
        RESUME_DOL_ICON,
        RESUME_LOD_ICON,
        RESUME_D_NOFILL_ICON,
        RESUME_L_NOFILL_ICON,
        SETTINGS_DOL_ICON,
        SETTINGS_LOD_ICON,
        SETTINGS_D_NOFILL_ICON,
        SETTINGS_L_NOFILL_ICON,
        SUN_ICON,
        MOON_ICON,

        MOON_NOFILL_ICON
,

        SUN_NOFILL_ICON,

        AppConfig


    } from '#lib/config';
    import ActionbarButton from './actionbarbutton.svelte';
    import MuiNavButton from './navbutton.svelte';
    import { Iconblock } from '#lib/components';

    let {
        currentpage,
        sidebardisplay,
        sidebartoggle = $bindable(false)
    }: {
        currentpage: AppPageCfgTemp;
        sidebardisplay: SidebarDisplayOpt;
        sidebartoggle: boolean // appconfig: AppConfigTemp
    } = $props();

    let theme: AppTheme = $derived(AppState.theme);

    let activepagecfg: AppPageCfgTemp = $derived(currentpage);
    let url = $derived(activepagecfg.url);
    let color = $derived(activepagecfg.colors.main);

    let homebtnstate: boolean = $derived(activepagecfg.url === "/");
    let aboutbtnstate: boolean = $derived(!homebtnstate);
    let draweropen: boolean = $state(false);

    let lightmode: boolean = $derived(theme === 'light');
    let darkmode: boolean = $derived(theme === 'dark');

    let sidebaricon: AppIconTemp = $derived(lightmode ? SHOWMENU_D_NOFILL_ICON : SHOWMENU_L_NOFILL_ICON);
    let settingsicon: AppIconTemp = $derived(lightmode ? SETTINGS_D_NOFILL_ICON : SETTINGS_L_NOFILL_ICON);
    let lighticon: AppIconTemp = $derived(lightmode ? SUN_ICON : SUN_NOFILL_ICON);
    let darkicon: AppIconTemp = $derived(darkmode ? MOON_ICON : MOON_NOFILL_ICON);
    let homeicon: AppIconTemp = $derived(lightmode ? HOME_D_NOFILL_ICON : HOME_L_NOFILL_ICON);
    let abouticon: AppIconTemp = $derived(lightmode ? RESUME_D_NOFILL_ICON : RESUME_L_NOFILL_ICON);

    // Theme buttons: the active theme's button is "selected" (blue gradient in dark, art-only in light)
    function setDark() {
        setTheme('dark');
    }
    function setLight() {
        setTheme('light');
    }
    // let settingsicon: AppIconTemp = $derived.by(()=>{
    //     if (draweropen && lightmode){
    //         return SETTINGS_DOL_ICON;
    //     } else if (draweropen && darkmode){
    //         return SETTINGS_LOD_ICON;
    //     } else if (!draweropen && lightmode){
    //         return SETTINGS_D_NOFILL_ICON;
    //     } else if (!draweropen && darkmode){
    //         return SETTINGS_L_NOFILL_ICON;
    //     }
    //     return QUESTION_L_ICON;
    // });

</script>


<div class="actionbar" class:dark={darkmode}>
    <div class="contentbox">
      <!--% Left Corner -->
      {#if sidebardisplay !== "none"}
        <div class="buttonbox">
            <ActionbarButton bind:selected={sidebartoggle} iconA={sidebaricon} iconB={SHOWMENU_DOL_ICON} {color} />
        </div>
      {/if}
        
      <!--% Center -->
        <div class="groupbox">
            <MuiNavButton bind:selected={homebtnstate} icon={homeicon} iconstyleopt={'mobl'} link="/" {color}/>
            <MuiNavButton bind:selected={aboutbtnstate} icon={abouticon} iconstyleopt={'mobl'} link="/resume/skills" {color}/>
        </div>
        
      <!--% Right Corner -->
        <div class="buttondrawer">
          {#if draweropen}
            <div class="drawerbuttons" transition:slide={{duration: 200, axis: 'y'}}>
                <button class="btn" class:selected={lightmode} onclick={setLight}>
                    <Iconblock icon={lighticon} style={"mobl"} />
                </button>
                <button class="btn" class:selected={darkmode} onclick={setDark}>
                    <Iconblock icon={darkicon} style={"mobl"} />
                </button>
                <!-- <ActionbarButton bind:selected={lightmode} iconA={SUN_NOFILL_ICON} iconB={SUN_ICON} {color}/>
                <ActionbarButton bind:selected={darkmode} iconA={MOON_NOFILL_ICON} iconB={MOON_ICON} {color}/> -->
            </div>
          {/if}
            <div class="buttonbox">
                <ActionbarButton bind:selected={draweropen} iconA={settingsicon} iconB={SETTINGS_DOL_ICON} {color}/>
            </div>
        </div>
    </div>
</div>


<style>
    .actionbar {
        /* Positioning */
        position: sticky;
        bottom: 0px;
        left: 0px;
        right: 0px;

        /* Layout */
        display: flex;
        box-sizing: border-box;
        min-height: 91px;
        padding: 18px 15px 15px;
        justify-content: center;
        align-items: flex-end;
        align-self: stretch;
        background:
            linear-gradient(180deg,
                rgba(255, 255, 255, 0.00) 0%,
                rgba(255, 255, 255, 0.75) 50%,
                #FFF 100%
            );
    }
    .actionbar.dark {
        background:
            linear-gradient(180deg,
                rgba(34, 34, 34, 0.00) 0%,
                rgba(34, 34, 34, 0.75) 50%,
                #222 100%
            );
    }
    .contentbox {
        display: flex;
        justify-content: space-between;
        align-items: flex-end;
        align-self: stretch;
        flex: 1 0 0;
    }

    /* Glass panes that hold the control buttons */
    .buttonbox, .groupbox {
        position: relative;
        display: inline-flex;
        box-sizing: border-box;
        justify-content: center;
        align-items: center;
        border-radius: 30px;
        box-shadow:
            3px 4px 10px 0 rgba(64, 64, 64, 0.20),
            2px 2px 5px 0 rgba(255, 255, 255, 0.70) inset,
            -2px -2px 5px 0 rgba(255, 255, 255, 0.45) inset;
        backdrop-filter: blur(2.5px);
    }
    .buttonbox { padding: 5px; }
    .groupbox { padding: 5px 6px; gap: 6px; }
    /* Light: pale layer soft-light blended with the page behind the pane */
    .buttonbox::before, .groupbox::before {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: inherit;
        background: rgba(240, 240, 240, 0.45);
        mix-blend-mode: soft-light;
        pointer-events: none;
    }
    .buttonbox > :global(*), .groupbox > :global(*) { position: relative; }
    .actionbar.dark .buttonbox, .actionbar.dark .groupbox {
        background: rgba(48, 48, 48, 0.34);
        box-shadow:
            3px 3px 12px 0 rgba(85, 85, 85, 0.30),
            2px 2px 2px 0 rgba(255, 255, 255, 0.35) inset,
            -2px -2px 2px 0 rgba(255, 255, 255, 0.35) inset;
    }
    .actionbar.dark .buttonbox::before, .actionbar.dark .groupbox::before { display: none; }

    .buttondrawer {
        display: inline-flex;
        flex-direction: column;
        justify-content: flex-end;
        align-items: flex-end;
        gap: 10px;
    }
    .drawerbuttons {
        display: flex;
        box-sizing: border-box;
        padding: 6px 5px;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        gap: 6px;
        border-radius: 30px;
        background: rgba(221, 221, 221, 0.30);
        box-shadow:
            3px 4px 10px 0 rgba(64, 64, 64, 0.20),
            2px 2px 5px 0 rgba(255, 255, 255, 0.70) inset,
            -2px -2px 5px 0 rgba(255, 255, 255, 0.45) inset;
        backdrop-filter: blur(2.5px);
    }
    .actionbar.dark .drawerbuttons {
        background: rgba(85, 85, 85, 0.48);
        box-shadow:
            3px 4px 10px 0 rgba(64, 64, 64, 0.20),
            2px 2px 3px 0 rgba(255, 255, 255, 0.25) inset,
            -2px -1px 2px 0 rgba(255, 255, 255, 0.15) inset;
    }
    /* Theme buttons: frosted-glass circle; the active theme is `selected` */
    .btn {
        display: flex;
        padding: 0;
        justify-content: center;
        align-items: center;
        border: 0.95px solid rgba(255, 255, 255, 0.20);
        border-radius: 24px;
        background: radial-gradient(circle, rgba(244, 244, 244, 0.36) 70%, rgba(224, 224, 224, 0.34) 95%, rgba(218, 218, 218, 0.28) 100%);
        box-shadow:
            0.95px 0.95px 2.86px 0 rgba(48, 48, 48, 0.15),
            0.57px 0.38px 1.14px 0 rgba(255, 255, 255, 0.75) inset,
            -0.48px -0.29px 1.14px 0 rgba(255, 255, 255, 0.75) inset;
        backdrop-filter: blur(2.86px);
        cursor: pointer;
    }
    .btn:hover {
        filter: brightness(1.08);
    }
    .btn.selected {
        border-color: transparent;
        background: transparent;
        box-shadow: none;
        backdrop-filter: none;
        filter: drop-shadow(1px 1px 1.5px rgba(0, 0, 0, 0.15));
    }
    .actionbar.dark .btn.selected {
        background: linear-gradient(100deg, #4DB5FF 5%, #0080FF 50%, #0055CC 95%);
        box-shadow:
            1px 1px 2px 0 rgba(255, 255, 255, 0.35) inset,
            -1px -1px 3px 0 rgba(255, 255, 255, 0.25) inset;
    }
</style>
