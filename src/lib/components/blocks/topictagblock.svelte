<script lang="ts">
    import type { TextBlockCfgTemp, TopicTagTemp } from '#lib/config';
    import { findtopic, FONTCFG_SONO } from '#lib/config';
    import { Txt, Iconblock } from '#lib/components';

    let { keyword }: { keyword: string } = $props();

    let topictag: TopicTagTemp = $derived(findtopic(keyword));

    let name = $derived(topictag.name);
    let icon = $derived(topictag.icon);

    let color = $derived(icon.color);
    let boost = $derived(icon.boostcontrast);

    let txtstylecfg: TextBlockCfgTemp = $derived({
        fontlvloptvals: FONTCFG_SONO.tag,
        fontfam: FONTCFG_SONO.fontfamily,
        // fontfam: "Sono",
        // lvl: "tag",
        color: color,
        fontstyle: "normal",
        txtalign: "left",
        fxstyle: "font-variation-settings: 'MONO' 1; font-kerning: none; font-feature-settings: 'case' on, 'ss03' on;",
    });

    let tagstyle = $derived.by(() => {
        if (boost){
            return `
                border: 1px solid ${color};
                background: 
                    linear-gradient(0deg, rgba(255, 255, 255, 0.80) 0%, rgba(255, 255, 255, 0.80) 100%), hsl(from ${color} h s calc(l + 30));
            `
        } else {
            return `
                border: 1px solid ${color};
                background: 
                    linear-gradient(0deg, rgba(255, 255, 255, 0.80) 0%, rgba(255, 255, 255, 0.80) 100%), ${color};
            `
        }
    });
</script>


<div class="topictag" style={tagstyle}>
    <Iconblock {icon} style={"tag"} />

    <div class="txtbox">
        <Txt txt={name} {txtstylecfg} />
    </div>
</div>


<style>
    .topictag {
        display: flex;
        padding: 4px 12px 4px 4px;
        align-items: center;
        gap: 6px;
        border-radius: 10px;
        corner-shape: squircle;      
        background-blend-mode: hard-light, normal;
        box-shadow: 1px 1px 2px 0 rgba(48, 48, 48, 0.20);
    }
    .txtbox {
        display: flex;
        align-items: center;
        line-height: normal;
        white-space: nowrap;
    }
</style>