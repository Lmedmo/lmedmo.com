<script lang="ts">
    import type { AppPageCfgTemp, AppIconTemp, SidebarDisplayOpt } from '$lib/config';
    import { slide } from 'svelte/transition';
    import { 
        MAB_HOME, MAB_SIDEBAR, MAB_RESUME, MAB_SETTINGS, LIGHTMODE_ICON, DARKMODE_ICON
    } from '$lib/config';
    import ActionbarButton from './actionbarbutton.svelte';
    import MuiNavButton from './navbutton.svelte';

    let {
        currentpage,
        sidebardisplay,
        sidebartoggle = $bindable(false)
    }: {
        currentpage: AppPageCfgTemp;
        sidebardisplay: SidebarDisplayOpt;
        sidebartoggle: boolean // appconfig: AppConfigTemp
    } = $props();

    let activepagecfg: AppPageCfgTemp = $derived(currentpage);
    let url = $derived(activepagecfg.url);
    let color = $derived(activepagecfg.colors.main);

    let homebtnstate: boolean = $derived(activepagecfg.url === "/");
    let aboutbtnstate: boolean = $derived(!homebtnstate);
    let draweropen: boolean = $state(false);
    let lightmode: boolean = $state(true);
    let darkmode: boolean = $derived(!lightmode);

    let sidebaricon: AppIconTemp = MAB_SIDEBAR;
    let homeicon: AppIconTemp = MAB_HOME;
    let abouticon: AppIconTemp = MAB_RESUME;
    let settingsicon: AppIconTemp = MAB_SETTINGS;
    let lightmodeicon: AppIconTemp = LIGHTMODE_ICON;
    let darkmodeicon: AppIconTemp = DARKMODE_ICON;
</script>


<div class="actionbar">
    <div class="contentbox">
      <!--% Left Corner -->
      {#if sidebardisplay !== "none"}
        <div class="buttonbox">
            <ActionbarButton bind:selected={sidebartoggle} icon={sidebaricon} iconstyleopt={'mobl'} {color} />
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
                <ActionbarButton bind:selected={lightmode} icon={lightmodeicon} iconstyleopt={'mobl'} {color}/>
                <ActionbarButton bind:selected={darkmode} icon={darkmodeicon} iconstyleopt={'mobl'} {color}/>
                
            </div>
          {/if}
            <div class="buttonbox">
                <ActionbarButton bind:selected={draweropen} icon={settingsicon} iconstyleopt={'mobl'} {color}/>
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
        max-height: 82px;
        padding: 10px;
        justify-content: center;
        align-items: flex-end;
        align-self: stretch;
        background: 
            linear-gradient(180deg, 
                rgba(255, 255, 255, 0.00) 0%,
                rgba(255, 255, 255, 0.80) 50%,
                #FFF 100%
            );
    }
    .contentbox {
        display: flex;
        justify-content: space-between;
        align-items: flex-end;
        align-self: stretch;
        flex: 1 0 0;
    }
    .buttonbox {
        display: inline-flex;
        justify-content: center;
        align-items: center;
        padding: 6px;
        border-radius: 18px;
        border: 1px solid #E0E0E0;
        background: rgba(32, 32, 32, 0.75);
        box-shadow: -2px -2px 3px 0 rgba(0, 0, 0, 0.16) inset, 3px 4px 4px 0 rgba(0, 0, 0, 0.25);
        backdrop-filter: blur(2.5px);
    }
    .groupbox {
        display: inline-flex;
        padding: 6px 7px;
        justify-content: center;
        align-items: center;
        gap: 6px;
        border-radius: 18px;
        border: 1px solid #E0E0E0;
        background: rgba(32, 32, 32, 0.75);
        box-shadow:
            -2px -2px 3px 0 rgba(0, 0, 0, 0.16) inset,
            3px 4px 4px 0 rgba(0, 0, 0, 0.25);
        backdrop-filter: blur(2.5px);
    }
    .buttondrawer {
        display: inline-flex;
        flex-direction: column;
        justify-content: flex-end;
        align-items: flex-end;
        gap: 25px;
    }
    .drawerbuttons {
        display: flex;
        padding: 7px 6px;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        gap: 6px;
        border-radius: 18px;
        border: 1px solid #FFF;
        background: rgba(226, 226, 226, 0.75);
        box-shadow: 3px 3px 5px 0 rgba(85, 85, 85, 0.15);
        backdrop-filter: blur(2px);
    }
</style>