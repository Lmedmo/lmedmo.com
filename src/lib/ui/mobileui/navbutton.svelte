<script lang="ts">
    import type { AppIconTemp, AppIconStyleOpt } from "$lib/config";
    import { Iconblock } from "$lib/components";

    let { 
        link,
        icon,
        iconstyleopt,
        color = "#0080EE",
        selected = $bindable(),
    }: {
        link: string,
        icon: AppIconTemp,
        iconstyleopt: AppIconStyleOpt,
        color: string,
        selected: boolean,
    } = $props();

    let selectedstyle: string = $derived(`
        cursor: default;
        background:
            linear-gradient(0deg, rgba(255, 255, 255, 0.20) 0%, rgba(255, 255, 255, 0.20) 100%), ${color};
        box-shadow:
            1px 1px 1px 0 rgba(255, 255, 255, 0.45) inset,
            -1px -1px 1px 0 rgba(255, 255, 255, 0.45) inset,
            1px 1px 3px 0 rgba(0, 0, 0, 0.15);
    `);
    let normalstyle: string = "cursor: pointer;";
</script>


{#if selected}
<div class="btn" style={selectedstyle}>
    <Iconblock icon={icon} style={iconstyleopt} />
</div>
{:else}
<a class="btn" href={link} style={normalstyle}>
    <Iconblock icon={icon} style={iconstyleopt} />
</a>
{/if}

<style>
    .btn {
        display: flex;
        padding: 3px;
        justify-content: center;
        align-items: center;
        border: none;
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