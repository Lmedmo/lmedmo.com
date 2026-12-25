<script lang="ts">
    import type { ButtonStyleOpt, ButtonCfgTemp } from '#lib/config';
    import { toBtnStyle, DEFAULT_ICON } from '#lib/config';
    import { Iconblock } from '#lib/components';

    let { 
        action,
        btnstyle,
        href,
        assetname,
        selected = $bindable(false),
        icon = DEFAULT_ICON,
        iconstyle = "btn"
     }: ButtonCfgTemp & { btnstyle: ButtonStyleOpt } = $props();

    let btntype = $derived(action);
    let link = $derived(href);
    let file = $derived(assetname ? assetname : ""); //~ Used for downloadable files

    let hovered: boolean = $state(false);

    let style = $derived(toBtnStyle(btnstyle, hovered));

    function onclick() {
        selected = !selected
    }
    function onmouseenter() {
        hovered = true;
    }
    function onmouseleave() {
        hovered = false;
    }
</script>


<!-- Download Link -->
{#if btntype === "download"}
    <a class="btn" href={link} download={file} {onmouseenter} {onmouseleave} style={style}>   
        <Iconblock icon={icon} style={iconstyle} />
    </a>

<!-- Email Link -->
{:else if btntype === "mailto"}
    <a class="btn" href="mailto:{link}" {onmouseenter} {onmouseleave} style={style}>
        <Iconblock icon={icon} style={iconstyle} />
    </a>

<!-- Internal Link -->
{:else if btntype === "navto"}
    <a class="btn" href={link} {onmouseenter} {onmouseleave} style={style}>
        <Iconblock icon={icon} style={iconstyle} />
    </a>

<!-- External Link -->
{:else if btntype === "linkto"}
    <a class="btn" href={link} target="_blank" rel="noopener noreferrer" {onmouseenter} {onmouseleave} style={style}>
        <Iconblock icon={icon} style={iconstyle} />
    </a>

<!-- State Setter -->
{:else if btntype === "flipto"}
    <button class="btn" type="button" {onmouseenter} {onmouseleave} style={style} {onclick}>
        <Iconblock icon={icon} style={iconstyle} />
    </button>

<!-- Directory Link -->
{:else if btntype === "findir"}
    <div>
        <input class="btn" type="file" {onmouseenter} {onmouseleave} style={style} />
    </div>
{/if}


<style>
    .btn {
        display: flex;
        justify-content: center;
        align-items: center;
        border: none;
        cursor: pointer;
        text-decoration: none;
    }
</style>