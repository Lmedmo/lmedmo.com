<script lang="ts">
    import type { TextBlockCfgTemp } from "#lib/config";
    import { AppState, FONTCFG_SONO, to_txtstyle } from "#lib/config";

    let txt: string = $derived("basic.json");

    let txtstyle: string = $derived.by(() => {
        let cfg: TextBlockCfgTemp = {
            // fontlvloptvals: FONTCFG_SONO.cap,
            fontfam: FONTCFG_SONO.fontfamily,
            lvl: "none",
            size: 15,
            wght: 480,
            polychromatic: false,
            color: "#56C804",
            fontstyle: "normal",
            letspace: -0.98,
            txtalign: "left",
            shdwstyle: "1px 1px 2px rgba(37, 37, 37, 0.25)",
            fxstyle: "font-kerning: none; font-feature-settings: 'ss03' on;",
            overridelvlwght: true,
        }
        return to_txtstyle(cfg);
    });
</script>

<div class="filetab-bar" class:dark={AppState.theme === "dark"}>
    <div class="arrow">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
            <g clip-path="url(#clip0_654_5)">
                <g filter="url(#filter0_dii_654_5)">
                    <path d="M14.276 19.9661L7.44792 13.138C6.81941 12.5095 6.81941 11.4905 7.44792 10.862L14.276 4.03388C14.9045 3.40537 15.9235 3.40537 16.5521 4.03388C17.1806 4.66239 17.1806 5.68141 16.5521 6.30991L12.0035 10.8585C11.1183 11.7437 11.1183 12.2563 12.0035 13.1415L16.5521 17.6901C17.1806 18.3186 17.1806 19.3376 16.5521 19.9661C15.9235 20.5946 14.9045 20.5946 14.276 19.9661Z" fill="#55CC00"/>
                </g>
            </g>
            <defs>
                <filter id="filter0_dii_654_5" x="3.77656" y="1.1625" width="18.0469" height="24.875" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                    <feFlood flood-opacity="0" result="BackgroundImageFix"/>
                    <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
                    <feOffset dx="0.8" dy="1.6"/>
                    <feGaussianBlur stdDeviation="2"/>
                    <feComposite in2="hardAlpha" operator="out"/>
                    <feColorMatrix type="matrix" values="0 0 0 0 0.12549 0 0 0 0 0.12549 0 0 0 0 0.12549 0 0 0 0.2 0"/>
                    <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_654_5"/>
                    <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_654_5" result="shape"/>
                    <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
                    <feOffset dx="-0.4" dy="-0.4"/>
                    <feGaussianBlur stdDeviation="0.4"/>
                    <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
                    <feColorMatrix type="matrix" values="0 0 0 0 0.12549 0 0 0 0 0.12549 0 0 0 0 0.12549 0 0 0 0.15 0"/>
                    <feBlend mode="normal" in2="shape" result="effect2_innerShadow_654_5"/>
                    <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
                    <feOffset dx="0.4" dy="0.4"/>
                    <feGaussianBlur stdDeviation="0.4"/>
                    <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
                    <feColorMatrix type="matrix" values="0 0 0 0 0.988235 0 0 0 0 0.988235 0 0 0 0 0.988235 0 0 0 0.65 0"/>
                    <feBlend mode="normal" in2="effect2_innerShadow_654_5" result="effect3_innerShadow_654_5"/>
                </filter>
                <clipPath id="clip0_654_5">
                    <rect width="24" height="24" fill="white"/>
                </clipPath>
            </defs>
        </svg>
    </div>

    <div class="filetab">
        <div class="textbox">
            <span style={txtstyle}>{txt}</span>
        </div>
    </div>
</div>

<style>
    .filetab-bar {
        display: flex;
        padding: 10px 10px 8px 14px;
        align-items: center;
        gap: 8px;
        align-self: stretch;
        border-radius: 25px 25px 0 0;
        /* Same glass recipe as the CanvasNav pane: a top-down sheen over a light wash of the editor's green */
        background:
            linear-gradient(180deg,
                rgba(255, 255, 255, 0.55) 0%,
                rgba(255, 255, 255, 0.20) 45%,
                rgba(255, 255, 255, 0.10) 70%,
                rgba(255, 255, 255, 0.25) 100%),
            linear-gradient(140deg,
                rgba(85, 204, 0, 0.16) 10%,
                rgba(85, 204, 0, 0.07) 55%,
                rgba(85, 204, 0, 0.13) 95%);
        box-shadow: inset 0 1px 1px 0 rgba(255, 255, 255, 0.85);
    }
    /* Dark: smoked glass with the same tint and a soft top highlight (CanvasNav's dark pane) */
    .filetab-bar.dark {
        background:
            linear-gradient(180deg,
                rgba(255, 255, 255, 0.15) 0%,
                rgba(255, 255, 255, 0.05) 45%,
                rgba(255, 255, 255, 0.00) 70%,
                rgba(255, 255, 255, 0.05) 100%),
            linear-gradient(140deg,
                color-mix(in srgb, #55CC00 11%, rgba(28, 28, 28, 0.55)) 10%,
                color-mix(in srgb, #55CC00 4%, rgba(28, 28, 28, 0.55)) 55%,
                color-mix(in srgb, #55CC00 8%, rgba(28, 28, 28, 0.55)) 95%);
        box-shadow: inset 0 1px 1px 0 rgba(255, 255, 255, 0.22);
    }
    .arrow {
        display: flex;
        width: 24px;
        height: 24px;
        aspect-ratio: 1/1;
        justify-content: center;
        align-items: center;
    }
    /* Neutral glass: a faint white rim, a barely-there lift over the bar (light) or smoke (dark), a soft
       top highlight and a background blur. The inner box is just a sheen, so the tab reads as one pane. */
    .filetab {
        display: flex;
        justify-content: center;
        align-items: center;
        border-radius: 18px;
        border: 1.5px solid rgba(255, 255, 255, 0.45);
        background: linear-gradient(180deg, rgba(255, 255, 255, 0.14) 0%, rgba(255, 255, 255, 0.08) 100%);
        box-shadow:
            inset 0 1px 0 0 rgba(255, 255, 255, 0.35),
            1px 2px 8px 0 rgba(37, 37, 37, 0.10);
        -webkit-backdrop-filter: blur(6px) saturate(80%);
        backdrop-filter: blur(6px) saturate(80%);
    }
    .textbox {
        display: flex;
        padding: 10px 12px 10px 15px;
        justify-content: center;
        align-items: center;
        border-radius: 18px;
        background: linear-gradient(180deg, rgba(255, 255, 255, 0.18) 0%, rgba(255, 255, 255, 0.03) 100%);
    }
    .dark .filetab {
        border-color: rgba(255, 255, 255, 0.12);
        /* Dark: a light smoke, just a shade darker than the bar */
        background: linear-gradient(180deg, rgba(0, 0, 0, 0.14) 0%, rgba(0, 0, 0, 0.20) 100%);
        box-shadow:
            inset 0 1px 0 0 rgba(255, 255, 255, 0.08),
            1px 2px 8px 0 rgba(0, 0, 0, 0.22);
    }
    .dark .textbox {
        background: linear-gradient(180deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0) 100%);
    }

    /* Figma's corner smoothing at 60% (see "Smooth corners" in sectiontabs.svelte), at radii that look about as round as the
       ones above. Browsers without corner-shape keep the round corners above. */
    @supports (corner-shape: superellipse(1.78)) {
        .filetab-bar { border-radius: 21.75px 21.75px 0 0; corner-shape: superellipse(1.78); }
        .filetab, .textbox { border-radius: 15.7px; corner-shape: superellipse(1.78); }
    }
</style>