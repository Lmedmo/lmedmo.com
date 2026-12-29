<!-- v4 centerheader: centered title (Be Vietnam Pro Black) followed by the "lmedmo" pixel-text image.
     Desktop: 58px title, 250px-wide image. Mobile: 45px title, 205px-wide image. -->
<script lang="ts">
    import { AppConfig, AppState, themebodytxt, LMEDMO_PIXELTXT_SVG, LMEDMO_PIXELTXT_M_SVG, LMEDMO_PIXELTXT_D_SVG, LMEDMO_PIXELTXT_M_D_SVG } from "#lib/config";

    let {
        hdrtxt,
        mobile = false
    }: {
        hdrtxt: string,
        mobile?: boolean
    } = $props();

    let maxW: number = AppConfig.contentmaxwidth;
    let color: string = $derived(themebodytxt(AppState.theme));
    let dark: boolean = $derived(AppState.theme === "dark");
    let imgsrc: string = $derived(dark
        ? (mobile ? LMEDMO_PIXELTXT_M_D_SVG : LMEDMO_PIXELTXT_D_SVG)
        : (mobile ? LMEDMO_PIXELTXT_M_SVG : LMEDMO_PIXELTXT_SVG));
</script>


<div class="centerheader" class:mobile>
    <div class="content" style={`max-width: ${maxW}px`}>
        <h1 class="title" style:color>{hdrtxt}</h1>
        <div class="imgtxtblock">
            <div class="pixeltxt">
                <!-- The SVG includes its glow, so it extends past the text box on every side -->
                <img src={imgsrc} alt="lmedmo" />
            </div>
        </div>
    </div>
</div>


<style>
    .centerheader {
        display: flex;
        box-sizing: border-box;
        justify-content: center;
        align-items: center;
        align-self: stretch;
        padding: 80px 0px 20px 0px;
        /* background: red; */
    }
    .content {
        display: flex;
        flex-direction: row;
        flex-wrap: wrap;
        align-items: center;
        align-content: center;
        justify-content: center;
        flex: 1 0 0;
        gap: 15px 10px; /* row gap when wrapped / column gap between title and image */
        /* background: green; */
    }
    .centerheader.mobile { padding-top: 55px; }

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
    .mobile .title {
        font-size: 45px;
        letter-spacing: -1.35px; /* -3% */
    }

    .imgtxtblock {
        display: flex;
        justify-content: flex-end;
        align-items: center;
        padding: 10px 15px 15px 5px; /* small left pad: room for the image glow beside the title */
    }
    .mobile .imgtxtblock { padding: 8.214px 12.321px 12.321px 4px; }

    /* Text box; the image (with glow) overhangs it by 24.95% vertically and 4.8% horizontally */
    .pixeltxt {
        position: relative;
        width: 250px;
        height: 48.101px;
    }
    .mobile .pixeltxt {
        width: 205.357px;
        height: 39.512px;
    }
    .pixeltxt img {
        position: absolute;
        inset: -24.95% -4.8%;
        display: block;
        width: 109.6%;
        height: 149.9%;
        max-width: none;
    }
</style>
