<script lang="ts">
    import { asset } from '$app/paths';
    import type { AssetPath } from '$app/types';
    import type { AppIconTemp, AppIconStyleOpt, AppIconStyleTemp } from "#lib/config";
    import { geticonstyle } from "#lib/config";

    let {
        icon,
        style,
    }: {
        icon: AppIconTemp,
        style: AppIconStyleOpt,
    } = $props();

    // icons/custom
    let iconsrc = $derived(asset(`${icon.pack}/${icon.key}.svg` as AssetPath));
    let iconstyle = $derived.by(() => {
        let s: AppIconStyleTemp = geticonstyle(style);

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
    <img class="icon" src={iconsrc} alt={icon.alt} style={iconstyle} />
</div>


<style>
    .iconbox {
        display: inline-flex;
        align-items: center;
    }
    .icon {
    	display: block;
        aspect-ratio: 1/1;
        /* corner-shape: squircle; */
    }
</style>
