<script lang="ts">
    import type { ButtonStyleOpt, ButtonCfgTemp, TextBlockCfgTemp } from '#lib/config';
    import { Txt } from '#lib/components';
    import { FONTCFG_SONO, toBtnStyle } from '#lib/config';

    let { 
        action,
        btnstyle,
        href,
        assetname,
        selected = $bindable(false),
        maintxt = "",
        subtxt = ""
    }: ButtonCfgTemp & { btnstyle: ButtonStyleOpt } = $props();

    let btntype = $derived(action);
    let link = $derived(href);
    let main = $derived(maintxt);
    let sub = $derived(subtxt);
    let file = $derived(assetname ? assetname : "");

    //let href = $derived(btncfg.href);
    //let assetname = $derived(btncfg.assetname ? btncfg.assetname : "");

    let regMaintxt: TextBlockCfgTemp = {
        fontlvloptvals: FONTCFG_SONO.btn,
        fontfam: "Sono",
        // lvl: "btn",
        color: "#A6FF66",
        fontstyle: "normal",
        // letspace: -0.75,
        shdwstyle: "2px 1px 2px rgba(0, 0, 0, 0.22)",
    };
    let regSubtxt: TextBlockCfgTemp = {
        fontlvloptvals: FONTCFG_SONO.btn,
        fontfam: "Sono",
        // lvl: "btn",
        color: "#A9A9A9",
        fontstyle: "normal",
        // letspace: -1.5,
        shdwstyle: "2px 1px 2px rgba(0, 0, 0, 0.22)",
    };

    let hovMaintxt: TextBlockCfgTemp = {
        fontlvloptvals: FONTCFG_SONO.btn,
        fontfam: "Sono",
        // lvl: "btn",
        color: "rgba(48, 48, 48, 0.90)",
        fontstyle: "normal",
        // letspace: -0.75,
        shdwstyle: "-0.8px -0.4px 1.8px rgba(255, 255, 255, 0.60), 0.6px 0.5px 1.5px rgba(0, 0, 0, 0.30)",
    };
    let hovSubtxt: TextBlockCfgTemp = {
        fontlvloptvals: FONTCFG_SONO.btn,
        fontfam: "Sono",
        // lvl: "btn",
        color: "rgba(251, 251, 251, 0.95)",
        fontstyle: "normal",
        // letspace: -1.5,
        shdwstyle: "-0.8px -0.4px 1.9px rgba(255, 255, 255, 0.50), 0.8px 0.6px 1.8px rgba(0, 0, 0, 0.25)",
    };


    let hovered: boolean = $state(false);

    //let style = $derived(hovered ? hovBgShd : regBgShd);
    let style = $derived.by(() => {
        let s = toBtnStyle(btnstyle, hovered)
        return s
    });
    let maintxtstyle = $derived(hovered ? hovMaintxt : regMaintxt);
    let subtxtstyle = $derived(hovered ? hovSubtxt : regSubtxt);

    function onmouseenter() {
        hovered = true;
    }
    function onmouseleave() {
        hovered = false;
    }
</script>


<!-- Download Link -->
{#if btntype === "download"}
    <a class="btn" href={link} download={file} {style} {onmouseenter} {onmouseleave}>
        {@render contents()}
    </a>

<!-- Email Link -->
{:else if btntype === "mailto"}
    <a class="btn" href="mailto:{link}" {style} {onmouseenter} {onmouseleave}>
        {@render contents()}
    </a>

<!-- Internal Link -->
{:else if btntype === "navto"}
    <a class="btn" href={link} {style} {onmouseenter} {onmouseleave}>
        {@render contents()}
    </a>

<!-- External Link -->
{:else if btntype === "linkto"}
    <a class="btn" href={link} target="_blank" rel="noopener noreferrer" {style} {onmouseenter} {onmouseleave}>
        {@render contents()}
    </a>
{/if}

{#snippet contents()}
    <div class="btntxt">
        <Txt txt={main} txtstylecfg={maintxtstyle} />
      {#if subtxt}
        <Txt txt={sub} txtstylecfg={subtxtstyle} />
      {/if}
    </div>
{/snippet}


<style>
    .btn {
        display: flex;
        padding: 10px 15px 10px 10px;
        justify-content: center;
        align-items: center;
        gap: 5px;
        border-radius: 12px;
        border: none;
        cursor: pointer;
        text-decoration: none;
    }
    .btntxt {
        display: flex;
        padding-bottom: 1px;
        justify-content: center;
        align-items: center;
        gap: 10px;
    }
</style>