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
    // The shadow is drawn with filter: drop-shadow so it follows the icon's own (squircle) outline.
    // A box-shadow follows the element's border-radius instead, which shows in the corners behind
    // rounded icon artwork. drop-shadow takes no spread value, so "x y blur spread color" -> "x y blur color".
    function toDropShadow(shd: string): string {
        if (!shd || shd === "none") return "none";
        const m = shd.trim().match(/^(\S+)\s+(\S+)\s+(\S+)\s+\S+\s+(.+)$/);
        return m ? `drop-shadow(${m[1]} ${m[2]} ${m[3]} ${m[4]})` : `drop-shadow(${shd})`;
    }

    let iconstyle = $derived.by(() => {
        let s: AppIconStyleTemp = geticonstyle(style);

        let stylestr  = `
            width: ${s.xy}px;
            height: ${s.xy}px;
            border-radius: ${s.br}px;
            filter: ${toDropShadow(s.shd)};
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
