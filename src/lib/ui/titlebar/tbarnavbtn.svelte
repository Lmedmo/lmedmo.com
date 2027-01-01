<script lang="ts">
    import type { AppIconTemp, AppPageCfgTemp, AppThemeOpt } from "#lib/config";
    import { AppConfig, isSelected, AppState } from "#lib/config";
    import { Iconblock } from "#lib/components";

    let {
        tabpagecfg,
        activpgcfg
    }: {
        tabpagecfg: AppPageCfgTemp,
        activpgcfg: AppPageCfgTemp
    } = $props();

    let theme: AppThemeOpt = $derived(AppState.theme);
    let darktabicon = $derived(tabpagecfg.iconset.tabDark);
    let lighttabicon = $derived(tabpagecfg.iconset.tabLight);
    let tabicon: AppIconTemp = $derived(theme === "light" ? darktabicon : lighttabicon);

    let selected: boolean = $derived(isSelected(tabpagecfg, activpgcfg));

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


<!-- One element for both states, so the fill, icons and label can animate between them, like the mobile action bar's
     nav buttons (navbutton.svelte). Hover, focus and press are .glassbtn in +layout.svelte. -->
<a class="tbarnavbtn glassbtn" class:selected class:dark={theme === "dark"} href={tabUrl} aria-current={selected ? "page" : undefined}>
    <span class="fill" style:background={activpgcfg.colors.btnGrad}></span>
    <span class="face btnface">
        <span class="icons">
            <span class="rest"><Iconblock icon={tabicon} style={"ttab"} /></span>
            <!-- Hidden from screen readers: the same name twice -->
            <span class="selicon" aria-hidden="true"><Iconblock icon={lighttabicon} style={"ttab"} /></span>
        </span>
        <span class="label">{tabpagecfg.name}</span>
    </span>
</a>


<style>
    /* Normal: no fill. Icon 36px, label Mulish 20px / 420 */
    .tbarnavbtn {
        --press: 0.96;
        display: flex;
        box-sizing: border-box;
        padding: 2px 12px 2px 6px;
        text-decoration: none;
        border-radius: 21px;
        color: #4d4d4d;
        transition: color 160ms ease;
    }
    .tbarnavbtn.dark, .tbarnavbtn.selected { color: #FFFFFF; }
    .face {
        display: flex;
        align-items: center;
        gap: 4px;
    }
    .label {
        font-family: 'Mulish', sans-serif;
        font-size: 20px;
        font-weight: 420;
        font-feature-settings: "case" 1, "liga" 0;
        white-space: nowrap;
    }

    /* Selected: page-accent gradient, no border. Inner highlights give the raised 3D look. */
    .fill {
        position: absolute;
        inset: 0;
        border-radius: inherit;
        pointer-events: none;
        opacity: 0;
        transform: scale(0.55);
        transition: opacity 160ms ease, transform 260ms var(--spring); /* --spring is set in +layout.svelte */
        box-shadow:
            inset -1px -2px 2px 0 rgba(255, 255, 255, 0.30),
            inset 2px 1px 2px 0 rgba(255, 255, 255, 0.40);
        filter: drop-shadow(2px 2px 1.5px rgba(48, 48, 48, 0.18));
    }
    .icons { display: grid; }
    .rest, .selicon {
        grid-area: 1 / 1; /* on top of each other */
        display: flex;
        transition: opacity 160ms ease;
    }
    .selicon { opacity: 0; }

    .selected .fill { opacity: 1; transform: none; }
    .selected .selicon { opacity: 1; }
    .selected .rest { opacity: 0; }

    /* Reduced motion: only the fades */
    @media (prefers-reduced-motion: reduce) {
        .fill { transform: none; transition: opacity 160ms ease; }
    }
</style>
