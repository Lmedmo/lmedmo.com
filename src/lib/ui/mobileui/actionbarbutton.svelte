<script lang="ts">
    import type { AppIconTemp, AppIconStyleOpt } from "#lib/config";
    import { Iconblock } from "#lib/components";

    let { 
        iconA, // Regular icon
        iconB, // Selected icon
        color = "#0080EE",
        selected = $bindable(),
    }: {
        iconA: AppIconTemp,
        iconB: AppIconTemp,
        color: string,
        selected: boolean,
    } = $props();

    let selectedstyle: string = $derived(`
        cursor: pointer;
        border: none;
        background: linear-gradient(100deg, #4DB5FF 5%, #0080FF 50%, #0055CC 95%);
        filter: drop-shadow(1px 1px 1.5px rgba(0, 0, 0, 0.15));
        box-shadow:
            1px 1px 2px 0 rgba(255, 255, 255, 0.35) inset,
            -1px -1px 3px 0 rgba(255, 255, 255, 0.25) inset;
    `);
    //     background: 
    //         linear-gradient(
    //             0deg,
    //             rgba(255, 255, 255, 0.20) 0%,
    //             rgba(255, 255, 255, 0.20) 100%
    //         ),
    //         ${color}
    //     ;
    //     box-shadow:
    //         1px 1px 1px 0 rgba(255, 255, 255, 0.45) inset,
    //         -1px -1px 1px 0 rgba(255, 255, 255, 0.45) inset,
    //         1px 1px 3px 0 rgba(0, 0, 0, 0.15);
    // `);

    let normalstyle: string = "cursor: default;";

    let style: string = $derived(selected ? selectedstyle : normalstyle);
    let icon: AppIconTemp = $derived(selected ? iconB : iconA);

    function onclick() {
        selected = !selected;
        
    }
</script>


<button class="btn" {onclick} {style}>
    <Iconblock icon={icon} style={"mobl"} />
</button>


<style>
    /* Resting: frosted-glass circle. Selected (see `style`): blue gradient circle. */
    .btn {
        display: flex;
        padding: 0;
        justify-content: center;
        align-items: center;
        border: 0.95px solid rgba(255, 255, 255, 0.20);
        background: radial-gradient(circle, rgba(244, 244, 244, 0.36) 70%, rgba(224, 224, 224, 0.34) 95%, rgba(218, 218, 218, 0.28) 100%);
        box-shadow:
            0.95px 0.95px 2.86px 0 rgba(48, 48, 48, 0.15),
            0.57px 0.38px 1.14px 0 rgba(255, 255, 255, 0.75) inset,
            -0.48px -0.29px 1.14px 0 rgba(255, 255, 255, 0.75) inset;
        backdrop-filter: blur(2.86px);
        text-decoration: none;
        border-radius: 24px;
    }
    .btn:hover {
        filter: brightness(1.08);
    }
</style>
