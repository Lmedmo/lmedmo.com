<script lang="ts">
    import type { AppIconTemp, SidebarDisplayOpt } from '$lib/config';
    import { IconButton } from '$lib/components';
    import { MAB_HOME, MAB_SIDEBAR, MAB_RESUME, MAB_SETTINGS, LIGHTMODE_ICON, DARKMODE_ICON } from '$lib/config';

    let {
        sidebardisplay,
        sidebartoggle = $bindable(false)
    }: {
        sidebardisplay: SidebarDisplayOpt;
        sidebartoggle: boolean // appconfig: AppConfigTemp
    } = $props();

    let draweropen: boolean = $state(false);
    let lightmode: boolean = $state(true);
    let darkmode: boolean = $derived(!lightmode);

    let buttonbxstyle = $derived(`
        padding: 10px;
        border-radius: 16px;
        background: rgba(80, 80, 80, 0.90);
        box-shadow:
            2px 2px 3px 0 rgba(255, 255, 255, 0.30) inset,
            -2px -2px 3px 0 rgba(0, 0, 0, 0.16) inset,
            3px 4px 4px 0 rgba(0, 0, 0, 0.25);
        backdrop-filter: blur(2.5px);
    `);

    let sidebaricon: AppIconTemp = MAB_SIDEBAR;
    let homeicon: AppIconTemp = MAB_HOME;
    let resumeicon: AppIconTemp = MAB_RESUME;
    let settingsicon: AppIconTemp = MAB_SETTINGS;
    let lightmodeicon: AppIconTemp = LIGHTMODE_ICON;
    let darkmodeicon: AppIconTemp = DARKMODE_ICON;
</script>


<div class="actionbar">
    <div class="contentbox">
      <!--% Left Corner -->
      {#if sidebardisplay !== "none"}
        <div class="buttonbox" style={buttonbxstyle}>
            <IconButton action={"flipto"} btnstyle={"mobl"} href="" bind:selected={sidebartoggle} icon={sidebaricon} iconstyle={"mobl"}/>
        </div>
      {/if}
        
      <!--% Center -->
        <div class="groupbox">
            <div class="buttongroup" style={buttonbxstyle}>
                <IconButton action={"navto"} btnstyle={"mobl"} href="" icon={homeicon} iconstyle={"mobl"} />
                <IconButton action={"navto"} btnstyle={"mobl"} href="" icon={resumeicon} iconstyle={"mobl"} />
            </div>
        </div>
        
      <!--% Right Corner -->
        <div class="buttondrawer">
          {#if draweropen}
            <div class="drawerbuttons">
                <div class="themebutton">
                    <IconButton action={"flipto"} btnstyle={"mobl"} href="" bind:selected={lightmode} icon={lightmodeicon} iconstyle={"mobl"}/>
                </div>
                <div class="themebutton">
                    <IconButton action={"flipto"} btnstyle={"mobl"} href="" bind:selected={darkmode} icon={darkmodeicon} iconstyle={"mobl"}/>
                </div>
            </div>
          {/if}
            <div class="buttonbox" style={buttonbxstyle}>
                <IconButton action={"flipto"} btnstyle={"mobl"} href="" bind:selected={draweropen} icon={settingsicon} iconstyle={"mobl"}/>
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
        justify-content: center;
        align-items: flex-end;
        align-self: stretch;
        flex: 1 0 0;
    }
    .buttonbox {
        display: inline-flex;
        justify-content: center;
        align-items: center;
    }
    .groupbox {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        align-self: stretch;
        flex: 1 0 0;
    }
    .buttongroup {
        display: flex;
        padding: 10px;
        justify-content: center;
        align-items: center;
        gap: 8px;
        border-radius: 16px;
        background: rgba(80, 80, 80, 0.90);
        box-shadow:
            2px 2px 3px 0 rgba(255, 255, 255, 0.30) inset,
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
        padding: 8px;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        gap: 8px;
        border-radius: 16px;
        background: rgba(208, 208, 208, 0.55);
        box-shadow:
            2px 2px 3px 0 rgba(255, 255, 255, 0.30) inset,
            -2px -2px 3px 0 rgba(255, 255, 255, 0.16) inset,
            3px 4px 6px 0 rgba(0, 0, 0, 0.10);
        backdrop-filter: blur(2.5px);
    }
    .themebutton {
        display: flex;
        padding: 2px;
        justify-content: center;
        align-items: center;
        border-radius: 8px;
        background: rgba(255, 255, 255, 0.20);
        box-shadow:
            1px 1px 1px 0 rgba(255, 255, 255, 0.45) inset,
            -1px -1px 1px 0 rgba(255, 255, 255, 0.45) inset,
            1px 1px 3px 0 rgba(0, 0, 0, 0.15);
    }
</style>