<script lang="ts">
    import { asset } from '$app/paths';
    import type { AssetPath } from '$app/types';
    import type { AppIconTemp, TextBlockCfgTemp } from "#lib/config";
    import { Txt } from "#lib/components";
    import { findicon, DEFAULT_ICON, FONTCFG_SONO, AppState } from "#lib/config";

    let { 
        url,
        labeltxt, 
        accentcolor,
        icon,
        iconkey
    }: { 
        url: string,
        labeltxt: string, 
        accentcolor: string,
        icon?: AppIconTemp,
        iconkey?: string, 
    } = $props();

    let color = $derived(accentcolor);

    let txtcolor = $derived(`hsl(from ${color} h calc(s - 20) calc(l - 8))`);

    let hovered: boolean = $state(false);

    let btnicon: AppIconTemp = $derived.by(() => {
        if (icon) {
            return icon;
        } else if (iconkey) {
            return findicon(iconkey);
        } else {
            return DEFAULT_ICON;
        }
    });

    let txtstyle: TextBlockCfgTemp = $derived({
        fontlvloptvals: FONTCFG_SONO.cnav,
        fontfam: FONTCFG_SONO.fontfamily,
        // Hovered labels sit on a light pane, so they keep the accent text in both themes
        color: hovered ? txtcolor : (AppState.theme === "dark" ? "#FFFFFF" : "#4D4D4D"),
        fontstyle: "normal",
        txtalign: "center",
        shdwstyle: "",
        fxstyle: "",
    });

    let labelstyle = $derived.by(() => {
        if (hovered) {
            return `
                background:
                    radial-gradient(50% 50% at 50% 50%,
                        #e9e9e9d9 5%,
                        #f0f0f0e6 60%,
                        #f5f5f5bf 100%),
                        ${color}80;
                box-shadow: 
                    2px 1.5px 4px 0 #ffffffe6 inset,
                    -2px -2px 4px 0 #fffffff2 inset,
                    -0.5px -1px 3px 0 #00000026 inset,
                    0 0 5px 2px ${color}40,
                    -2px -1px 10px 0 #fffffff5,
                    5px 5px 10px 0 #90909033;
                background-blend-mode: hard-light, normal;
                backdrop-filter: blur(2px);
            `;
        }
    });
    let btniconsrc = $derived(asset(`${btnicon.pack}/${btnicon.key}.svg` as AssetPath));
    let iconstyle = $derived.by(() => {
        if (hovered) {
            return `
                box-shadow: 0 0 8px 2px ${color}73;
            `;
        } else {
            return `
                box-shadow: 2px 3px 7px 1px rgba(0, 0, 0, 0.20);
            `;
        }
    });

	function onmouseenter(){
		hovered = true;
	}
	function onmouseleave(){
		hovered = false;
	}
</script>


<a class="canvasnavbutton" href={url} {onmouseenter} {onmouseleave}>
    <img class="icon" src={btniconsrc} alt={btnicon.alt} style={iconstyle} />
  
    <div class="labelbox" style={labelstyle}>
        <Txt txt={labeltxt} txtstylecfg={txtstyle} />
    </div>
</a>


<style>
    .canvasnavbutton {
        display: flex;
        flex-direction: column;
        min-width: 128px;
        max-width: 156px;
        align-items: center;
        gap: 8px;
        flex: 1 0 0;
        background: none;
        border: none;
        cursor: pointer;
        text-decoration: none;
    }
    .icon {
        display: flex;
        box-sizing: border-box;
        width: 96px;
        height: 96px;
        justify-content: center;
        align-items: center;
        aspect-ratio: 1/1;
        /* corner-shape: squircle; */
        /* corner-shape: superellipse(2); */
        /* border-radius: 18.28px; */
        border-radius: 24px;
        background: none;
        /* background: rgba(255, 255, 255, 0.00); */
        flex-shrink: 0;
    }
    .labelbox {
        display: flex;
        padding: 3px 8px;
        justify-content: center;
        align-items: center;
        border-radius: 16px;
    }
</style>