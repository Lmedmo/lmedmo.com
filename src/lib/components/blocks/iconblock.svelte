<script lang="ts">
    import type { AppIconTemp, AppIconStyleOpt, AppIconStyleTemp } from "$lib/config";
    import { geticonstyle, getpanestyle } from "$lib/config";

    let { 
        icon,
        style,
        showpane = false,
        panecolor
    }: {
        icon: AppIconTemp,
        style: AppIconStyleOpt,
        showpane?: boolean,
        panecolor?: string
    } = $props();


    let panestyle = $derived.by(() => {
        let s: AppIconStyleTemp = getpanestyle(style);

        let stylestr = `
            border: 2px solid ${panecolor}40;
            border-radius: ${s.br}px;
            padding: ${s.pad}px;
            box-shadow: ${s.shd};
            background: linear-gradient(0deg, rgba(0, 0, 0, 0.20) 0%, rgba(0, 0, 0, 0.20) 100%), rgba(255, 255, 255, 0.95);
        `;
        
        return stylestr
    });

    let iconstyle = $derived.by(() => {
        let s: AppIconStyleTemp = geticonstyle(style, showpane);

        let stylestr  = `
            width: ${s.xy}px;
            height: ${s.xy}px;
            border-radius: ${s.br}px;
            box-shadow: ${s.shd};
        `;

        return stylestr
    });
</script>


<div class="iconbox">
  {#if showpane}
    <div class="iconpane" style={panestyle}>
        <img class="icon" src={icon.src} alt={icon.alt} style={iconstyle} />
    </div>
  {:else}
    <img class="icon" src={icon.src} alt={icon.alt} style={iconstyle} />
  {/if}
</div>


<style>
    .iconbox {
        display: inline-flex;
        align-items: center;
    }
    .iconpane {
        display: flex;
        justify-content: center;
        align-items: center;
        corner-shape: squircle;
        background-blend-mode: difference, color-burn;
        backdrop-filter: blur(15px);
    }
    .icon {
        aspect-ratio: 1/1;
        corner-shape: squircle;
    }
</style>