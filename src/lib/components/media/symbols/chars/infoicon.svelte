<script lang="ts">
    import {
        TASKS_ICON,
        TASK_R_ICON,
        TASK_O_ICON,
        TASK_Y_ICON,
        TASK_G_ICON,
        TASK_B_ICON,
        TASK_P_ICON,
    } from "#lib/config";
    import { asset } from "$app/paths";
    import type { AssetPath } from "$app/types";


    let {
        accentcolor,
        sizeXY,
    }: {
        accentcolor?: string,
        sizeXY?: number,
    } = $props();
    
    let color = $derived(accentcolor ?? '#E0E0E0');

    let [ symbolsrc, symbolalt, iconstyle ] = $derived.by(() => {
        let src = asset(`icons/custom/${TASKS_ICON.key}.svg` as AssetPath);
        let alt = "info_symbol";
        let s = `
            width: ${sizeXY}px;
            height: ${sizeXY}px;
            border-radius: 7.57px;
            box-shadow: 0.8px 1px 1.5px 0 rgba(32, 32, 32, 0.20);
        `;

        switch (color) {
            case "#FF4422": { 
                src = asset(`icons/custom/${TASK_R_ICON.key}.svg` as AssetPath); break; 
            }
            case "#FF7300": { 
                src = asset(`icons/custom/${TASK_O_ICON.key}.svg` as AssetPath); break; 
            }
            case "#FFE733": { 
                src = asset(`icons/custom/${TASK_Y_ICON.key}.svg` as AssetPath); break; 
            }
            case "#77DD00": { 
                src = asset(`icons/custom/${TASK_G_ICON.key}.svg` as AssetPath); break; 
            }
            case "#0080FF": { 
                src = asset(`icons/custom/${TASK_B_ICON.key}.svg` as AssetPath); break; 
            }
            case "#A022FF": { 
                src = asset(`icons/custom/${TASK_P_ICON.key}.svg` as AssetPath); break;
            }
        }
        return [src, alt, s ];
    });

    let size = $derived(sizeXY ?? 64);
</script>


<div class="symbol" style={`width: ${size}px; height: ${size}px;`}>
    <img class="icon" src={symbolsrc} alt={symbolalt} style={iconstyle} />
</div>


<style>
    .symbol {
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 7.57px;
        box-shadow: 1px 1px 1.5px 0 rgba(32, 32, 32, 0.20);
    }

    /* Figma's corner smoothing at 60% (see "Smooth corners" in sectiontabs.svelte), at radii that look about as round as the
       ones above. Browsers without corner-shape keep the round corners above. */
    @supports (corner-shape: superellipse(1.78)) {
        .symbol { border-radius: 6.6px; corner-shape: superellipse(1.78); }
    }
</style>