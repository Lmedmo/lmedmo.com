<script lang="ts">
    let {
        color = "#252525",
        size = 1024
    }: {
        color: string,
        size: number
    } = $props();

    let label: string = "Email";
    let iconfill: string = $derived(color);
    let bgfill: string = $derived("none");
    let style: string = $derived(`width: ${size}px; height: ${size}px;`);
    let hovered: boolean = $state(false);

	function onmouseenter(){
        iconfill = "#FFFFFF";
        bgfill = color;
        hovered = true;
	}
	function onmouseleave(){
        iconfill = color;
        bgfill = "none";
        hovered = false;
	}
</script>

<button class="link-icon" {style} {onmouseenter} {onmouseleave} aria-label={label}>
    {#if (hovered)}
        <svg width="1024" height="1024" viewBox="0 0 1024 1024" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g id="v3.5.1-mail--s1-std-o1-512br-1024p">
                <g id="base-v3.5.4">
                    <g id="solid">
                        <g id="s1-512r">
                            <rect width="1024" height="1024" rx="512" fill={bgfill}/>
                            <rect x="12" y="12" width="1000" height="1000" rx="500" stroke="black" stroke-opacity="0.25" stroke-width="24"/>
                        </g>
                    </g>
                </g>
                <g id="container">
                    <g id="icon" filter="url(#filter0_dii_4381_3706)">
                        <path id="envelope" fill-rule="evenodd" clip-rule="evenodd" d="M194.982 265.397C191.134 261.806 191.875 255.555 196.863 253.876C212.839 248.5 235.244 248.5 271.477 248.5H752.523C788.775 248.5 811.185 248.5 827.162 253.885C832.148 255.565 832.887 261.815 829.041 265.405L542.098 533.203C525.156 549.015 498.865 549.015 481.923 533.203L194.982 265.397ZM175.304 282.587C171.742 279.262 166.017 279.951 164.17 284.46C158.384 298.587 157.651 317.881 157.559 348.419C157.545 352.847 157.545 357.512 157.545 362.432V661.568C157.545 666.061 157.545 670.342 157.555 674.424C157.634 705.586 158.31 725.178 164.144 739.476C165.973 743.957 171.646 744.688 175.229 741.435L418.186 520.93C421.597 517.834 421.635 512.483 418.266 509.339L175.304 282.587ZM195.414 758.678C191.471 762.256 192.201 768.592 197.259 770.255C212.181 775.162 232.692 775.478 264.702 775.499L271.477 775.5H752.523L759.298 775.499C791.329 775.478 811.845 775.162 826.77 770.246C831.826 768.58 832.553 762.247 828.612 758.67L585.556 538.075C582.522 535.321 577.884 535.353 574.888 538.149L559.292 552.705C532.668 577.552 491.355 577.552 464.732 552.705L449.136 538.149C446.14 535.354 441.502 535.322 438.468 538.075L195.414 758.678ZM848.776 741.423C852.36 744.676 858.035 743.942 859.862 739.46C866.455 723.289 866.455 700.35 866.455 661.568V362.432C866.455 323.602 866.455 300.654 859.838 284.48C857.993 279.97 852.265 279.277 848.703 282.602L605.755 509.341C602.387 512.485 602.424 517.836 605.836 520.933L848.776 741.423Z" fill={iconfill}/>
                    </g>
                </g>
            </g>
            <defs>
                <filter id="filter0_dii_4381_3706" x="144.155" y="235.109" width="759.411" height="577.411" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                    <feFlood flood-opacity="0" result="BackgroundImageFix"/>
                    <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
                    <feOffset dx="11.8152" dy="11.8152"/>
                    <feGaussianBlur stdDeviation="12.6028"/>
                    <feComposite in2="hardAlpha" operator="out"/>
                    <feColorMatrix type="matrix" values="0 0 0 0 0.188235 0 0 0 0 0.188235 0 0 0 0 0.188235 0 0 0 0.2 0"/>
                    <feBlend mode="plus-darker" in2="BackgroundImageFix" result="effect1_dropShadow_4381_3706"/>
                    <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_4381_3706" result="shape"/>
                    <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
                    <feOffset dx="-5.90758" dy="-5.90758"/>
                    <feGaussianBlur stdDeviation="7.38447"/>
                    <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
                    <feColorMatrix type="matrix" values="0 0 0 0 0.25 0 0 0 0 0.25 0 0 0 0 0.25 0 0 0 0.2 0"/>
                    <feBlend mode="color-burn" in2="shape" result="effect2_innerShadow_4381_3706"/>
                    <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
                    <feOffset dx="7.87677" dy="7.87677"/>
                    <feGaussianBlur stdDeviation="12.6028"/>
                    <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
                    <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.65 0"/>
                    <feBlend mode="overlay" in2="effect2_innerShadow_4381_3706" result="effect3_innerShadow_4381_3706"/>
                </filter>
            </defs>
        </svg>
    {:else}
        <svg width="1024" height="1024" viewBox="0 0 1024 1024" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g id="v3.5.1-mail--0f-std-o1-0br-1024p">
                <g id="container">
                    <g id="icon" filter="url(#filter0_dii_4036_10806)">
                        <path id="envelope" fill-rule="evenodd" clip-rule="evenodd" d="M194.981 265.397C191.134 261.806 191.875 255.555 196.863 253.876C212.839 248.5 235.244 248.5 271.477 248.5H752.523C788.775 248.5 811.185 248.5 827.162 253.885C832.148 255.565 832.887 261.815 829.041 265.405L542.098 533.203C525.156 549.015 498.865 549.015 481.923 533.203L194.981 265.397ZM175.304 282.587C171.742 279.262 166.017 279.951 164.17 284.46C158.384 298.587 157.651 317.881 157.559 348.419C157.545 352.847 157.545 357.512 157.545 362.432V661.568C157.545 666.061 157.545 670.342 157.555 674.424C157.634 705.586 158.309 725.178 164.144 739.476C165.973 743.957 171.646 744.688 175.229 741.435L418.186 520.93C421.597 517.834 421.635 512.483 418.266 509.339L175.304 282.587ZM195.414 758.678C191.471 762.256 192.201 768.592 197.259 770.255C212.181 775.162 232.692 775.478 264.702 775.499L271.477 775.5H752.523L759.298 775.499C791.329 775.478 811.845 775.162 826.77 770.246C831.826 768.58 832.553 762.247 828.612 758.67L585.556 538.075C582.522 535.321 577.883 535.353 574.888 538.149L559.292 552.705C532.668 577.552 491.355 577.552 464.732 552.705L449.136 538.149C446.14 535.354 441.502 535.322 438.468 538.075L195.414 758.678ZM848.776 741.423C852.36 744.676 858.035 743.942 859.862 739.46C866.455 723.289 866.455 700.35 866.455 661.568V362.432C866.455 323.602 866.455 300.654 859.838 284.48C857.993 279.97 852.265 279.277 848.703 282.602L605.755 509.341C602.387 512.485 602.424 517.836 605.836 520.933L848.776 741.423Z" fill={iconfill}/>
                    </g>
                </g>
            </g>
            <defs>
                <filter id="filter0_dii_4036_10806" x="144.155" y="235.109" width="759.411" height="577.411" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                    <feFlood flood-opacity="0" result="BackgroundImageFix"/>
                    <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
                    <feOffset dx="11.8152" dy="11.8152"/>
                    <feGaussianBlur stdDeviation="12.6028"/>
                    <feComposite in2="hardAlpha" operator="out"/>
                    <feColorMatrix type="matrix" values="0 0 0 0 0.188235 0 0 0 0 0.188235 0 0 0 0 0.188235 0 0 0 0.2 0"/>
                    <feBlend mode="plus-darker" in2="BackgroundImageFix" result="effect1_dropShadow_4036_10806"/>
                    <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_4036_10806" result="shape"/>
                    <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
                    <feOffset dx="-5.90758" dy="-5.90758"/>
                    <feGaussianBlur stdDeviation="7.38447"/>
                    <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
                    <feColorMatrix type="matrix" values="0 0 0 0 0.25 0 0 0 0 0.25 0 0 0 0 0.25 0 0 0 0.2 0"/>
                    <feBlend mode="color-burn" in2="shape" result="effect2_innerShadow_4036_10806"/>
                    <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
                    <feOffset dx="7.87677" dy="7.87677"/>
                    <feGaussianBlur stdDeviation="12.6028"/>
                    <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
                    <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.65 0"/>
                    <feBlend mode="overlay" in2="effect2_innerShadow_4036_10806" result="effect3_innerShadow_4036_10806"/>
                </filter>
            </defs>
        </svg>
    {/if}
</button>

<style>
    .link-icon {
        display: flex;
        justify-content: center;
        align-items: center;
        box-sizing: border-box;
        background: none;
        border: none;
        aspect-ratio: 1/1;
        flex-shrink: 0;
        cursor: pointer;
        /*border-radius: 12px;*/
        /*border: 1px solid #EFC9F6;*/
        /*background: rgba(255, 255, 255, 0.80);*/
        /*box-shadow: 0.604px 0.604px 5px 0 rgba(48, 48, 48, 0.20);*/
    }
    svg {
        display: flex;
        box-sizing: border-box;
        width: 100%;
        height: 100%;
        justify-content: center;
        align-items: center;
        flex-shrink: 0;
    }
</style>
