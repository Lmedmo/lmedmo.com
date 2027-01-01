<!-- v4 desktopheader: page icon (96px) + page title (Be Vietnam Pro Black, 58px), with a soft drop shadow over both -->
<script lang="ts">
    import { AppConfig, AppState, themebodytxt } from "#lib/config";

    let {
        hdrtxt,
        imgpath = ""
    }: {
        hdrtxt: string,
        imgpath?: string
    } = $props();

    let color: string = $derived(themebodytxt(AppState.theme));
    let maxW: number = AppConfig.contentmaxwidth;
</script>


<div class="desktopheader">
    <div class="content" style={`max-width: ${maxW}px`}>
    {#if imgpath}
        <div class="iconbox">
            <img class="icon" src={imgpath} alt="" />
        </div>
    {/if}
        <div class="titlebox">
            <h1 class="title" style:color>{hdrtxt}</h1>
        </div>
    </div>
</div>


<style>
    .desktopheader {
        display: flex;
        box-sizing: border-box;
        justify-content: center;
        align-items: center;
        align-self: stretch;
        /* Same side padding as .section (section.svelte): both are centered in what is left, so any difference
           here makes their left edges drift apart at some window widths */
        padding: 80px 25px 20px 85px;
        filter: drop-shadow(5px 5px 10px rgba(0, 0, 0, 0.15));
    }
    .content {
        display: flex;
        flex-direction: row;
        flex-wrap: wrap;
        align-items: center;
        align-content: center;
        flex: 1 0 0;
        gap: 15px 25px;
    }
    .iconbox {
        display: flex;
        flex-shrink: 0;
        align-items: center;
    }
    .icon {
        display: block;
        width: 96px;
        height: 96px;
        object-fit: contain;
    }
    .titlebox {
        display: flex;
        flex: 1 0 0;
        min-width: 1px;
        align-items: center;
    }
    .title {
        margin: 0;
        font-family: "Be-Vietnam-Pro", sans-serif;
        font-size: 58px;
        font-weight: 900;
        font-style: normal;
        line-height: normal;
        letter-spacing: -1.74px; /* -3% */
        font-feature-settings: "case" on, "liga" off;
        white-space: nowrap;
    }
</style>
