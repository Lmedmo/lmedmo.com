<script lang="ts">
    import type { AppIconTemp, AppIconStyleOpt } from "$lib/config";
    import { Iconblock } from "$lib/components";

    let { 
        icon,
        iconstyleopt,
        color = "#0080EE",
        selected = $bindable(),
    }: {
        icon: AppIconTemp,
        iconstyleopt: AppIconStyleOpt,
        color: string,
        selected: boolean,
    } = $props();

    let selectedstyle: string = $derived(`
        cursor: pointer;
        background:
            linear-gradient(0deg, rgba(255, 255, 255, 0.20) 0%, rgba(255, 255, 255, 0.20) 100%), ${color};
        box-shadow:
            1px 1px 1px 0 rgba(255, 255, 255, 0.45) inset,
            -1px -1px 1px 0 rgba(255, 255, 255, 0.45) inset,
            1px 1px 3px 0 rgba(0, 0, 0, 0.15);
    `);

    let normalstyle: string = "cursor: pointer;";

    let style: string = $derived(selected ? selectedstyle : normalstyle);

    function onclick() {
        selected = !selected;
    }
</script>

<button class="btn" {onclick} {style}>
    <Iconblock icon={icon} style={iconstyleopt} />
</button>


<style>
    .btn {
        display: flex;
        padding: 3px;
        justify-content: center;
        align-items: center;
        border: none;
        cursor: pointer;
        text-decoration: none;
        border-radius: 12px;
        background: transparent;
    }
    .btn:hover {
        background: rgba(255, 255, 255, 0.20);
        box-shadow:
            1px 1px 1px 0 rgba(255, 255, 255, 0.45) inset,
            -1px -1px 1px 0 rgba(255, 255, 255, 0.45) inset,
            1px 1px 3px 0 rgba(0, 0, 0, 0.15);
    }
</style>