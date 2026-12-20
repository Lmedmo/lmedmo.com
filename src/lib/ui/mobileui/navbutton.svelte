<script lang="ts">
    import type { AppIconTemp, AppIconStyleOpt } from "#lib/config";
    import { Iconblock } from "#lib/components";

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
        border: none;
        background: linear-gradient(105.7deg, #4DB5FF 5%, #0080FF 50%, #0055CC 95%);
        filter: drop-shadow(1px 1px 1.5px rgba(0, 0, 0, 0.15));
        box-shadow:
            1px 1px 2px 0 rgba(255, 255, 255, 0.35) inset,
            -1px -1px 3px 0 rgba(255, 255, 255, 0.25) inset;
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
    /* Resting: frosted-glass pill. Selected (see `selectedstyle`): blue gradient pill. */
    .btn {
        display: flex;
        box-sizing: border-box;
        padding: 0 14px;
        justify-content: center;
        align-items: center;
        text-decoration: none;
        border: 1px solid rgba(255, 255, 255, 0.20);
        border-radius: 24px;
        background: radial-gradient(ellipse, rgba(244, 244, 244, 0.36) 70%, rgba(224, 224, 224, 0.34) 95%, rgba(218, 218, 218, 0.28) 100%);
        box-shadow:
            1px 1px 3px 0 rgba(48, 48, 48, 0.15),
            0.6px 0.4px 1.2px 0 rgba(255, 255, 255, 0.75) inset,
            -0.5px -0.3px 1.2px 0 rgba(255, 255, 255, 0.75) inset;
        backdrop-filter: blur(3px);
    }
    a.btn:hover {
        filter: brightness(1.08);
    }
</style>
