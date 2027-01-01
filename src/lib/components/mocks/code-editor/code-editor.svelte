<script lang="ts">
    import type { TextBlockCfgTemp } from '#lib/config';
    import type { BasicInfoTemp } from '#lib/data';
    import { AppConfig, AppState, FONTCFG_RED_HAT_MONO, to_txtstyle } from '#lib/config';
    import Bracket from './bracket.svelte';
    import Field from './field.svelte';
    import FiletabBar from './filetab-bar.svelte';
    import Pathbar from './pathbar.svelte';
    import Value from './value.svelte';
    import { innerWidth } from 'svelte/reactivity/window';

    let { info }: { info: BasicInfoTemp } = $props();

    let breadcrumb = ["lmedmo", "resume", "src", "lib", "data", "basic.json"];

    let fullname: string = $derived(`${info.first_name} ${info.last_name}`);
    let email: string = $derived(info.meta.links.find(l => l.type === "Email")?.displayname || "");
    let github: string = $derived(info.meta.links.find(l => l.type === "GitHub")?.displayname || "");
    let bg: string = $derived(info.background);

    // --edsz: the editor text size (regular - 2), shared by the line numbers and the code lines so both
    // columns use the same size and 24px line box, and each line of code sits level with its number.
    let style = $derived(`max-width: ${AppConfig.contentmaxwidth}px; --edsz: ${FONTCFG_RED_HAT_MONO.reg.sz - 2}px;`);
    let mobile: boolean = $derived((innerWidth.current ?? AppConfig.desktopminwidth) < AppConfig.desktopminwidth);

    let lnumtxtstyle: string = $derived.by(() => {
        let cfg: TextBlockCfgTemp = {
            fontlvloptvals: { ...FONTCFG_RED_HAT_MONO.reg, sz: FONTCFG_RED_HAT_MONO.reg.sz - 2 }, // editor text runs 2px under the regular size
            fontfam: FONTCFG_RED_HAT_MONO.fontfamily,
            // fontfam: "Red-Hat-Mono",
            // lvl: "reg",
            color: "#808080",
            fontstyle: "normal",
            // letspace: -0.36,
            txtalign: "left",
            shdwstyle: "1px 1px 2px rgba(16, 16, 16, 0.20)",
            fxstyle: "font-variant-numeric: stacked-fractions; font-feature-settings: 'case' on, 'ss01' on;",
        }
        return to_txtstyle(cfg);
    });

    //let lnpadstyle: string = $derived(`padding-left: ${(indentLvl >= 1) ? indentLvl * 30 : 8}px;`);

    let calcpad = (indentLvl: number): string => {
        return `padding-left: ${(indentLvl >= 1) ? indentLvl * 30 : 8}px;`;
    }
</script>


<div class="code-editor" class:dark={AppState.theme === "dark"} class:mobile {style}>
    <div class="editorwindow">
        <FiletabBar />

        <div class="body">
            <Pathbar txtarr={breadcrumb} />

            <div class="editor">
                <div class="line" id="ln_i">
                    <div class="lnum" style={lnumtxtstyle}>1</div>
                    <div class="lntxt" style={calcpad(0)}>
                        <Bracket type="open" indentLvl={0} />
                    </div>
                </div>
                <div class="line" id="ln-ii">
                    <div class="lnum" style={lnumtxtstyle}>2</div>
                    <div class="lntxt" style={calcpad(1)}>
                        <Field txt={"fullname"} indentLvl={1} />
                        <Value txt={fullname} indentLvl={1} />,
                    </div>
                </div>

                {@render blankline(3)}

                <div class="line" id="ln-iv">
                    <div class="lnum" style={lnumtxtstyle}>4</div>
                    <div class="lntxt" style={calcpad(1)}>
                        <Field txt={"contact"} indentLvl={1} />
                        <Bracket type="open" indentLvl={1} />
                    </div>
                </div>
                <div class="line" id="ln-v">
                    <div class="lnum" style={lnumtxtstyle}>5</div>
                    <div class="lntxt" style={calcpad(2)}>
                        <Field txt={"email"} indentLvl={2} />
                        <Value txt={email} indentLvl={2} />,
                    </div>
                </div>
                <div class="line" id="ln-vi">
                    <div class="lnum" style={lnumtxtstyle}>6</div>
                    <div class="lntxt" style={calcpad(2)}>
                        <Field txt={"github"} indentLvl={2} />
                        <Value txt={github} indentLvl={2} />
                    </div>
                </div>
                <div class="line" id="ln-vii">
                    <div class="lnum" style={lnumtxtstyle}>7</div>
                    <div class="lntxt" style={calcpad(1)}>
                        <Bracket type="close" indentLvl={1} />
                    </div>
                </div>

                {@render blankline(8)}

                <div class="line" id="ln-ix">
                    <div class="lnum" style={lnumtxtstyle}>9</div>
                    <div class="lntxt" style={calcpad(1)}>
                        <Field txt={"background"} indentLvl={1} />
                        <Value txt={bg} indentLvl={1} />
                    </div>
                </div>
                <div class="line" id="ln-x">
                    <div class="lnum" style={lnumtxtstyle}>10</div>
                    <div class="lntxt" style={calcpad(0)}>
                        <Bracket type="close" indentLvl={0} />
                    </div>
                </div>

                {@render blankline(11)}
                {@render blankline(12)}
                {@render blankline(13)}
                {@render blankline(14)}
                {@render blankline(15)}

                <div class="editor-pane"></div>
            </div>
        </div>
    </div>
</div>

{#snippet blankline(num: number)}
    <div class="line">
        <div class="lnum" style={lnumtxtstyle}>{num}</div>
        <div class="lntxt" style={calcpad(0)}><!--BLANK--></div>
    </div>
{/snippet}


<style>
    .code-editor {
        display: flex;
        box-sizing: border-box;
        min-width: 0;
        padding: 20px 13px 0 13px;
        justify-content: center;
        align-items: flex-start;
        align-self: stretch;
    }
    /* Mobile: the whole editor fits the viewpane with ~7px each side. The centered Section already insets
       its contents 13px, so drop the side padding and reach 6px back out into that inset. */
    .code-editor.mobile {
        padding: 20px 0 0 0;
        margin: 0 -6px;
    }
    .editorwindow {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        flex: 1 0 0;
        min-width: 0; /* let the window shrink to the viewpane instead of growing to its longest line */
        border-radius: 25px 25px 0 0;
        background: linear-gradient(180deg, rgba(255, 255, 255, 0.20) 0%, rgba(255, 255, 255, 0.00) 100%);
        box-shadow:
            2px 2px 5px 0 rgba(255, 255, 255, 0.35) inset,
            -2px 1px 5px 0 rgba(255, 255, 255, 0.40) inset,
            -10px -5px 20px 0 rgba(186, 255, 137, 0.05);
        mask-image: linear-gradient(rgb(255, 255, 255) 0%, rgb(255, 255, 255) 60%, transparent);
        backdrop-filter: blur(17.5px);
    }
    .body {
        position: relative; /* anchors .editor-pane, so it ends at the window's edge on every screen size */
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        align-self: stretch;
        border-top: 1px solid #5C0;
        /* Path bar + line-number gutter: a quieter step of the tab bar's glass (sheen over a faint green wash) */
        background:
            linear-gradient(180deg, rgba(255, 255, 255, 0.30) 0%, rgba(255, 255, 255, 0.12) 40%, rgba(255, 255, 255, 0.05) 100%),
            linear-gradient(140deg, rgba(85, 204, 0, 0.06) 10%, rgba(85, 204, 0, 0.03) 60%, rgba(85, 204, 0, 0.05) 95%);
        backdrop-filter: blur(10px);
    }
    .editor {
        display: flex;
        padding: 0 10px 0 15px;
        flex-direction: column;
        align-items: flex-start;
        gap: 1px;
        align-self: stretch;
    }
    .line {
        display: flex;
        align-items: flex-start;
        align-content: flex-start;
        white-space: normal;
        gap: 12px;
        align-self: stretch;
        z-index: 1;
    }
    .editor-pane {
        position: absolute;
        left: 51px;
        top: 42px;
        bottom: 0px;
        right: 0px;
        z-index: 0;
        border-radius: 15px 0 0 0;
        border-top: 1px solid rgba(0, 0, 0, 0.10);
        border-left: 1px solid rgba(0, 0, 0, 0.10);
        background: #FFF;
        background-blend-mode: overlay;
    }
    /* Dark: charcoal pane with a faint light rim, so the bright syntax colors read clearly */
    .dark .editor-pane {
        border-top-color: rgba(255, 255, 255, 0.12);
        border-left-color: rgba(255, 255, 255, 0.12);
        background: rgba(24, 24, 24, 0.88);
    }
    /* Dark: the window's white frosting and rims dimmed, so it reads as smoked glass instead of grey */
    .dark .editorwindow {
        background: linear-gradient(180deg, rgba(255, 255, 255, 0.06) 0%, rgba(255, 255, 255, 0.00) 100%);
        box-shadow:
            2px 2px 5px 0 rgba(255, 255, 255, 0.12) inset,
            -2px 1px 5px 0 rgba(255, 255, 255, 0.14) inset,
            -10px -5px 20px 0 rgba(186, 255, 137, 0.04);
    }
    .dark .body {
        /* Dark: a lighter smoke than the tab bar, with the same faint tint and sheen */
        background:
            linear-gradient(180deg, rgba(255, 255, 255, 0.06) 0%, rgba(255, 255, 255, 0.02) 45%, rgba(255, 255, 255, 0.00) 100%),
            linear-gradient(140deg,
                color-mix(in srgb, #55CC00 5%, rgba(28, 28, 28, 0.35)) 10%,
                color-mix(in srgb, #55CC00 2%, rgba(28, 28, 28, 0.30)) 60%,
                color-mix(in srgb, #55CC00 4%, rgba(28, 28, 28, 0.25)) 95%);
    }
    .lnum {
        display: flex;
        min-width: 24px;
        min-height: 24px;
        flex-direction: column;
        justify-content: flex-start;
        align-items: flex-end;
        line-height: 24px;
    }
    .lntxt {
        display: inline;
        min-width: 0;
        min-height: 24px;
        font-size: var(--edsz);
        line-height: 24px;
        padding-left: 8px;
        align-items: start;
        flex: 1 0 0;
        overflow-wrap: anywhere; /* long unbroken values (the email address) wrap instead of overflowing */
    }
    #ln_i {
        padding-top: 10px;
    }

    /* Figma's corner smoothing at 60% (see "Smooth corners" in sectiontabs.svelte), at radii that look about as round as the
       ones above. Browsers without corner-shape keep the round corners above. */
    @supports (corner-shape: superellipse(1.78)) {
        .editor-pane { border-radius: 13px 0 0 0; corner-shape: superellipse(1.78); }
    }
</style>
