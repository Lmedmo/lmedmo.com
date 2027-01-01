<script lang="ts">
    let {
        color = "#303030",
        size = 20,
    }: {
        color?: string,
        size?: number,
    } = $props();
    
</script>


<svg width={size} height={size} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g id="v3.5.0-doughnut--0f-std-o50-0bcr-1024p">
        <g id="container">
            <g id="icon">
                <g id="doughnut" filter="url(#filter0_ii_1540_37054)">
                    <path d="M15.0098 10.0049C15.0098 12.7663 12.7712 15.0049 10.0098 15.0049C7.24834 15.0049 5.00977 12.7663 5.00977 10.0049C5.00977 7.24346 7.24834 5.00488 10.0098 5.00488C12.7712 5.00488 15.0098 7.24346 15.0098 10.0049ZM7.50977 10.0049C7.50977 11.3856 8.62905 12.5049 10.0098 12.5049C11.3905 12.5049 12.5098 11.3856 12.5098 10.0049C12.5098 8.62417 11.3905 7.50488 10.0098 7.50488C8.62905 7.50488 7.50977 8.62417 7.50977 10.0049Z" fill={color} />
                </g>
            </g>
        </g>
    </g>
    <defs>
        <filter id="filter0_ii_1540_37054" x="4.5931" y="4.75488" width="10.8333" height="10.5" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
            <feFlood flood-opacity="0" result="BackgroundImageFix"/>
            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
            <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
            <feOffset dx="-0.416667" dy="-0.25"/>
            <feGaussianBlur stdDeviation="0.416667"/>
            <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
            <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.3 0"/>
            <feBlend mode="normal" in2="shape" result="effect1_innerShadow_1540_37054"/>
            <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
            <feOffset dx="0.416667" dy="0.25"/>
            <feGaussianBlur stdDeviation="0.416667"/>
            <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
            <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.4 0"/>
            <feBlend mode="normal" in2="effect1_innerShadow_1540_37054" result="effect2_innerShadow_1540_37054"/>
        </filter>
    </defs>
</svg>
