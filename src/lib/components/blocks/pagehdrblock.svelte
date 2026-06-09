<script lang="ts">
    import type { TextBlockCfgTemp } from "$lib/config";
    import { AppConfig, FONTCFG_BE_VIETNAM_PRO } from "$lib/config";
    import { Txt } from "$lib/components";

    let { 
        hdrtxt,
        pos = "left", 
        ord = "*:txt", 
        hasImg = true, 
        imgtype = "icon", 
        imgpath = ""
    }:
    {
        hdrtxt: string,
        pos: "left" | "center",
        ord: "*:txt" | "txt:*",
        hasImg: boolean,
        imgtype?: "icon" | "textimg",
        imgpath?: string
    } = $props();

    let maxW = AppConfig.contentmaxwidth;

    let src: string = $derived(imgpath);
    let alt: string = "header-image-text";

    let style: string = $derived.by(() => {    
        let flexdir = (ord === "txt:*") ? "flex-direction: row-reverse; flex-wrap: wrap-reverse;" : "flex-direction: row; flex-wrap: wrap;";

        let posStyle = (pos === "center") ? "justify-content: center; align-self: stretch;" : "flex: 1 0 0;";

        let adjuStyle = (hasImg && imgtype === "icon") ? "padding: 0 10px 0 20px; gap: 15px 30px;" : "padding: 20px 10px;";

        return  flexdir + posStyle + adjuStyle + `max-width: ${maxW}px;`;
    });

    let imgstyle: string = $derived.by(() => {
        let style = "display: none;";

        if (hasImg) {
            if (imgtype === "icon") {
                style = `        
                    width: 96px;
                    height: 96px;
                    border-radius: 18.28px;
                    box-shadow: 0 -35px 50px 0 #ffffff99;
                    aspect-ratio: 1/1;
                    flex-shrink: 0;
                `;
            } else if (imgtype === "textimg") {
                style = `
                    width: 272px;
                    justify-content: flex-end;
                `;
            }
        } 
        
        return style
    });

    let htxtcfg: TextBlockCfgTemp = $derived.by(() => {
        let color = "#303030";
        //let font: FontFamilyOpt = "Mulish";
        //let ls: number = -1;

        if (pos === "center") {
            color = "#000000";
            //font = "Be-Vietnam-Pro";
            //ls = -3
        }

        let s: TextBlockCfgTemp = {
            fontlvloptvals: FONTCFG_BE_VIETNAM_PRO.hdr,
            fontfam: FONTCFG_BE_VIETNAM_PRO.fontfamily,
            // lvl: "h0",
            color: color,
            fontstyle: "normal",
            // letspace: ls,
            txtalign: "left",
            shdwstyle: "3px 3.5px 8px rgba(64, 64, 64, 0.30)"
        };

        return s;
    });
</script>


<div class="headerblock">
    <div class="headercontentbox" {style}>
      {#if hasImg}
        <div class="imgbox">
            <img {src} {alt} style={imgstyle} />
        </div>
      {/if}
        
        <Txt txt={hdrtxt} txtstylecfg={htxtcfg} />
    </div>
</div>


<style>
    .headerblock {
        display: flex;
        /* min-width: 378px; */
        padding-top: 80px;
        justify-content: center; 
        align-items: center;
        align-self: stretch;
    }
    .imgbox {
        display: flex;
        align-items: center;
    }
    .headercontentbox {
        display: flex;        
        align-items: center;
        align-content: center;
    }  
</style>