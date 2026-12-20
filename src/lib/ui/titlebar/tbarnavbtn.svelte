<script lang="ts">
    import type { AppIconTemp, AppPageCfgTemp, AppTheme } from "#lib/config";
    import { AppConfig, isSelected, AppState } from "#lib/config";
    import { Iconblock } from "#lib/components";

    let {
        tabpagecfg,
        activpgcfg
    }: {
        tabpagecfg: AppPageCfgTemp,
        activpgcfg: AppPageCfgTemp
    } = $props();

    let theme: AppTheme = $derived(AppState.theme);
    let tabicon: AppIconTemp = $derived(theme === "light" ? tabpagecfg.iconset.tabDark : tabpagecfg.iconset.tabLight);
    let seltabicon: AppIconTemp = $derived(tabpagecfg.iconset.tabLight);
    // Selected-state gradients from the design (one per accent: R, O, Y, G, B, P), keyed by the page accent color.
    // Accents without a design variant fall back to the page's own gradient colors.
    const SELECTED_GRADIENTS: Record<string, string> = {
        "#FF4422": "linear-gradient(102.65deg, #FF6633 9.18%, #FF4314 52.2%, #EB2F00 95.22%)", // red
        "#FF7300": "linear-gradient(102.65deg, #FF9E1F 9.18%, #FF7300 52.2%, #EB5600 95.22%)", // orange
        "#FFE733": "linear-gradient(102.65deg, #FFEC3D 9.18%, #FFD82D 52.2%, #FFBE0A 95.22%)", // yellow
        "#55CC00": "linear-gradient(102.65deg, #86E500 9.18%, #55CC00 52.2%, #00B22D 95.22%)", // green
        "#77DD00": "linear-gradient(102.65deg, #86E500 9.18%, #55CC00 52.2%, #00B22D 95.22%)", // green (certificates)
        "#0080FF": "linear-gradient(112.4deg, #4DB5FF 5%, #0080FF 50%, #0055CC 95%)",           // blue
        "#A022FF": "linear-gradient(102.65deg, #D22DFF 9.18%, #AA15FF 52.2%, #8C00F0 95.22%)"  // purple
    };

    let selStyle = $derived.by(() => {
        let c = activpgcfg.colors;
        let grad = SELECTED_GRADIENTS[c.main.toUpperCase()]
            ?? `linear-gradient(102.65deg, ${c.tabGradL} 9.18%, ${c.main} 52.2%, ${c.tabGradD} 95.22%)`;
        return `background: ${grad};`;
    });

    let tabUrl = $derived.by(() => {
        if (tabpagecfg.redirects) {
            let rtps = AppConfig.rt_pages;

            let rtp = rtps.find((rtpg) => rtpg.page_id === tabpagecfg.id);

            if (typeof(rtp) !== 'undefined') {
                let destination = AppConfig.pages.find((pg) => pg.id === rtp.default_redirect_page_id);

                if (typeof(destination) !== 'undefined') {
                    console.log("Redirect destination found:", destination.url);
                    return destination.url;
                }
            }
        } else {
            console.log(`Tab page '${tabpagecfg.name}' (${tabpagecfg.url}) does not redirect`);
            return tabpagecfg.url
        }
    });

</script>


{#if (isSelected(tabpagecfg, activpgcfg))}
    <a class="tbarnavbtn selected" class:dark={theme === "dark"} href={tabUrl} style={selStyle} aria-current="page">
        <Iconblock icon={seltabicon} style={"ttab"} />
        <span class="label">{tabpagecfg.name}</span>
    </a>
{:else}
    <a class="tbarnavbtn" class:dark={theme === "dark"} href={tabUrl}>
        <Iconblock icon={tabicon} style={"ttab"} />
        <span class="label">{tabpagecfg.name}</span>
    </a>
{/if}


<style>
    /* Normal: no fill. Icon 36px, label Mulish 20px / 420 */
    .tbarnavbtn {
        position: relative;
        display: flex;
        box-sizing: border-box;
        padding: 2px 12px 2px 6px;
        margin: 0px;
        align-items: center;
        gap: 4px;
        text-decoration: none;
        border-radius: 21px;
        cursor: pointer;
        background-color: transparent;
        color: #4d4d4d;
    }
    .tbarnavbtn.dark { color: #FFFFFF; }
    .label {
        font-family: 'Mulish', sans-serif;
        font-size: 20px;
        font-weight: 420;
        font-feature-settings: "case" 1, "liga" 0;
        white-space: nowrap;
    }
    .tbarnavbtn:focus-visible { outline: 2px solid #0080FF; outline-offset: 2px; }

    /* Hover (same in light and dark): translucent glass pill with a light rim */
    .tbarnavbtn:not(.selected):hover {
        border-radius: 20px;
        background: radial-gradient(ellipse at 50% 50%, rgba(255, 255, 255, 0.35) 0%, rgba(208, 208, 208, 0.35) 100%);
        box-shadow:
            1px 1px 3px 0 rgba(48, 48, 48, 0.15),
            inset 0.6px 0.4px 1.2px 0 rgba(255, 255, 255, 0.75),
            inset -0.5px -0.3px 1.2px 0 rgba(255, 255, 255, 0.75);
        backdrop-filter: blur(1.5px);
    }

    /* Selected: page-accent gradient (inline), no border. Inner highlights give the raised 3D look. */
    .tbarnavbtn.selected {
        cursor: default;
        color: #FFFFFF;
        box-shadow:
            inset -1px -2px 2px 0 rgba(255, 255, 255, 0.30),
            inset 2px 1px 2px 0 rgba(255, 255, 255, 0.40);
        filter: drop-shadow(2px 2px 1.5px rgba(48, 48, 48, 0.18));
    }
</style>
