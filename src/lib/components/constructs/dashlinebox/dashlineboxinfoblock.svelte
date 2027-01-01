<script lang="ts">
    import type { Snippet } from "svelte";
    import type{ TextBlockCfgTemp } from "#lib/config";
    import { asset } from "$app/paths";
    import { AppConfig, AppState, FONTCFG_ALEO } from "#lib/config";
    import { innerWidth } from 'svelte/reactivity/window';
    import { Txt, BoxSelectNode } from "#lib/components";
    // import Node from "./boxselectnode.svelte";

    let { 
        content, 
        htxt 
    }: { 
        content: Snippet,
        htxt: string
    } = $props();

    let nodecolor = $derived(AppState.page.colors.main);

    let lr_dash = asset("imgs/ui/dashes/flxdash--120x30px-XY--30px-padLR-hi_res-e5.png");
    let vert_dash = asset("imgs/ui/dashes/flxdash--30x120px-XY--30px-padTB-hi_res-e5.png");

    let lr_style = $derived(`background: url(${lr_dash}) 0px 0px / contain repeat-x;`);
    let vert_style = $derived(`background: url(${vert_dash}) 0px 0px / contain repeat-y;`);

    let dark: boolean = $derived(AppState.theme === "dark");
    let mobile: boolean = $derived((innerWidth.current ?? AppConfig.desktopminwidth) < AppConfig.desktopminwidth);

    let cardheadingcfg: TextBlockCfgTemp = $derived({
        fontlvloptvals: FONTCFG_ALEO.hiii,
        fontfam: FONTCFG_ALEO.fontfamily,
        // fontfam: "Aleo",
        // lvl: "h3", // 'size: 24', and 'wght: 640' implied by def,
        color: dark ? "#FFFFFF" : "#303030",
        fontstyle: "italic",
        shdwstyle: `text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.25);`,
    });
</script>


<div class="dashlinebox-infoblock">
    <div class="dashlinebox" class:mobile>
        <!--? TOP Horizontal-Line (w/ node endcaps) -->
          <div class="horz-nodecap-dash-ln">
              <BoxSelectNode fill={nodecolor} pad={"R"} />
              <div class="flxdash-lr-filler" style={lr_style}></div>
              <div class="flxdash-lr-filler" style={lr_style}></div>
              <BoxSelectNode fill={nodecolor} pad={"L"} />
          </div>
        <!--?-->
      
          <!--& MIDDLE contents: vertical-line, {textblockBoxCard}, vertical-line  -->
          <div class="ln-textblockBox-ln">
            <!--~ Vertical-Line (no nodes) -->
              <div class="vert-nodecap-dash-ln">
                  <div class="flxdash-vert-filler" style={vert_style}></div>
                  <div class="flxdash-vert-filler" style={vert_style}></div>
              </div>
            <!--~-->
      
            <!--% Textblock Card -->
              <div class="contentcard" class:dark>
                  <div class="headingBox">
                      <Txt txt={htxt} txtstylecfg={cardheadingcfg} />
                  </div>
                  {@render content()}
              </div>
            <!--%-->
      
            <!--~ Vertical-Line (no nodes) -->
              <div class="vert-nodecap-dash-ln">
                  <div class="flxdash-vert-filler" style={vert_style}></div>
                  <div class="flxdash-vert-filler" style={vert_style}></div>
              </div>
            <!--~-->
          </div>
          <!--&-->
      
        <!--? BOTTOM Horizontal-Line (w/ node endcaps) -->
          <div class="horz-nodecap-dash-ln">
              <BoxSelectNode fill={nodecolor} pad={"R"} />
              <div class="flxdash-lr-filler" style={lr_style}></div>
              <div class="flxdash-lr-filler" style={lr_style}></div>
              <BoxSelectNode fill={nodecolor} pad={"L"} />
          </div>
        <!--?-->
    </div>
</div>


<style>
    .dashlinebox-infoblock {
        display: flex;
        justify-content: center;
        align-items: flex-start;
        align-self: stretch;
    }
    .dashlinebox {
        display: flex;
        max-width: 900px;
        padding: 20px;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        flex: 1 0 0;
    }
    /* Mobile: no side padding, so the dashed box spans the same width as the CanvasNav pane above it */
    .dashlinebox.mobile {
        padding: 20px 0;
    }
    .ln-textblockBox-ln {
        display: flex;
        box-sizing: border-box;
        padding: 3px 4.5px;
        justify-content: center;
        align-items: center;
        gap: 7.5px
    }
    .contentcard {
        display: flex;
        padding: 25px 20px 30px 25px;
        gap: 10px;
        flex-direction: column;
        align-items: flex-start;
        flex: 1 0 0;
        border-radius: 20px;
        border: 1px solid rgba(85, 204, 0, 0.40);
        background: linear-gradient(145deg, rgba(255, 255, 255, 0.80) 26.45%, rgba(255, 255, 255, 0.85) 56.88%, rgba(246, 246, 246, 0.39) 87.31%);
        background-blend-mode: multiply;
        box-shadow: 6px 5px 15px 0 rgba(32, 32, 32, 0.05);
        backdrop-filter: blur(7.5px);
    }
    /* Dark: smoked charcoal card with an inner highlight, like the other dark panes */
    .contentcard.dark {
        background: linear-gradient(145deg, rgba(48, 48, 48, 0.85) 26.45%, rgba(40, 40, 40, 0.80) 56.88%, rgba(32, 32, 32, 0.50) 87.31%);
        background-blend-mode: normal;
        box-shadow:
            6px 5px 15px 0 rgba(0, 0, 0, 0.20),
            2px 2px 3px 0 rgba(255, 255, 255, 0.08) inset,
            -2px -2px 3px 0 rgba(255, 255, 255, 0.05) inset;
    }
    .headingBox {
        display: flex;
        padding: 3px 0;
        align-items: center;
        /* align-content: flex-start; */
        align-self: stretch;
        /* flex-wrap: wrap; */
        /* flex: 1 0 0; */
    }
    
    /* Horizontal-Line */
    .horz-nodecap-dash-ln {
        display: flex;
        box-sizing: border-box;
        justify-content: center;
        align-items: center;
        align-self: stretch;
    }
    .flxdash-lr-filler {
        display: flex;
        box-sizing: border-box;
        height: 3px;
        justify-content: space-between;
        align-items: center;
        flex: 1 0 0;
        border-radius: 1.5px;
    }
    
    /* Vertical-Line */
    .vert-nodecap-dash-ln {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        align-self: stretch;
    }
    .flxdash-vert-filler {
        display: flex;
        width: 3px;
        flex-direction: column;
        justify-content: space-between;
        align-items: center;
        flex: 1 0 0;
        border-radius: 1.5px;
    }

    /* Figma's corner smoothing at 60% (see "Smooth corners" in sectiontabs.svelte), at radii that look about as round as the
       ones above. Browsers without corner-shape keep the round corners above. */
    @supports (corner-shape: superellipse(1.78)) {
        .contentcard { border-radius: 17.4px; corner-shape: superellipse(1.78); }
    }
</style>