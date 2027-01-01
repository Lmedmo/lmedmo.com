<!-- A round titlebar button in its own pane, that opens a drawer with more buttons below itself. Used for the theme
     (tbarbtndrawer.svelte) and, in narrow windows, for the links (tbarlinkdrawer.svelte). -->
<script lang="ts">
    import type { Snippet } from 'svelte';
    import type { AppIconTemp } from '#lib/config';
    import ActionbarButton from '../mobileui/actionbarbutton.svelte';

    let {
        icon,
        selicon,
        label,
        align = "center",
        children
    }: {
        icon: AppIconTemp,
        selicon: AppIconTemp,   // while the drawer is open
        label: string,
        align?: "center" | "right", // the drawer: centered under the button, or its right edge in line with the button's pane
        children: Snippet
    } = $props();

    let draweropen: boolean = $state(false);
    let rootel: HTMLDivElement | undefined = $state();

    // Fades the glass and the buttons each by themselves (--fade): fading the whole pane would switch off its blur
    const fadeglass = (_node: Element) => ({ duration: 150, css: (t: number) => `--fade: ${t};` });

    // Close the drawer when a click lands anywhere outside this component
    function onwindowclick(e: MouseEvent) {
        if (draweropen && rootel && !rootel.contains(e.target as Node)) {
            draweropen = false;
        }
    }
    function onkeydown(e: KeyboardEvent) {
        if (e.key !== "Escape" || !draweropen) return;
        if (rootel?.contains(document.activeElement)) rootel.querySelector("button")?.focus(); // or it would be lost with the drawer
        draweropen = false;
    }
</script>

<svelte:window onclick={onwindowclick} {onkeydown} />


<div class="tbardrawer" bind:this={rootel}>
    <div class="tbarbtnpane glasspane">
        <ActionbarButton bind:selected={draweropen} iconA={icon} iconB={selicon} iconstyle="tbar" {label} opens />
    </div>

    {#if draweropen}
        <div class="drawerpane glasspane" class:right={align === "right"} transition:fadeglass>
            <div class="buttons">
                {@render children()}
            </div>
        </div>
    {/if}
</div>


<style>
    .tbardrawer {
        position: relative;
        display: flex;
        flex-direction: column;
        align-items: center;
        flex-shrink: 0;
    }

    /* The panes' glass is .glasspane in +layout.svelte */
    .tbarbtnpane, .drawerpane {
        display: flex;
        box-sizing: border-box;
        justify-content: center;
        align-items: center;
    }
    .tbarbtnpane {
        padding: 4px;
        border-radius: 24px;
    }
    /* Drawer drops below the button pane */
    .drawerpane {
        position: absolute;
        top: calc(100% + 4px);
        left: 50%;
        transform: translateX(-50%);
        z-index: 1;
        padding: 4px 5px;
        border-radius: 30px;
    }
    .drawerpane.right {
        left: auto;
        right: 0;
        transform: none;
    }
    .buttons {
        display: flex;
        gap: 6px;
        opacity: var(--fade, 1);
    }
</style>
