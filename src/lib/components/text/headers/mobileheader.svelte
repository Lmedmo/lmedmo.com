<!-- v4-mobileheader: page icon (75px) + page title (Be Vietnam Pro Black, 45px) -->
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


<div class="mobileheader" style:max-width="{maxW}px">
  {#if imgpath}
    <div class="iconbox">
        <img class="icon" src={imgpath} alt="" />
    </div>
  {/if}
    <h1 class="title" style:color>{hdrtxt}</h1>
</div>


<style>
    .mobileheader {
        display: flex;
        box-sizing: border-box;
        flex-wrap: wrap;
        align-items: center;
        align-content: center;
        align-self: stretch;
        gap: 15px 14px;
        min-height: 150px;
        padding: 65px 15px 10px 15px;
    }
    .iconbox {
        display: flex;
        flex-shrink: 0;
        align-items: center;
        filter: drop-shadow(4.025px 4.025px 7.546px rgba(0, 0, 0, 0.15));
    }
    .icon {
        display: block;
        width: 75px;
        height: 75px;
        object-fit: contain;
    }
    .title {
        margin: 0;
        min-width: 0;
        font-family: "Be-Vietnam-Pro", sans-serif;
        font-size: 45px;
        font-weight: 900;
        font-style: normal;
        line-height: normal;
        letter-spacing: -1.35px; /* -3% */
        font-feature-settings: "case" on, "liga" off;
        overflow-wrap: anywhere;
    }
</style>
