<script lang="ts">
    import { AppState } from "#lib/config";

    let {
        color,
        width = 2,
        toppad = 2,
        botpad = 2,
        leftpad = 10,
        rightpad = 10,
        translucent = false,
        showfx = true
    }: {
        color: string,
        width: 1 | 2 | 3,
        toppad?: number,
        botpad?: number,
        leftpad?: number,
        rightpad?: number,
        translucent?: boolean,
        showfx?: boolean
    } = $props();

    let boxstyle = $derived(`padding: ${toppad}px ${rightpad}px ${botpad}px ${leftpad}px;`);

    // Light: accent tint + faint white, multiplied into the pane. Dark: the same 25% accent, but
    // not blended, since multiplying into a dark pane would make it vanish.
    let fillstyle = $derived.by(() => {
        if (translucent) {
            return "background: #404040A6; background-blend-mode: color-burn;";
        }
        if (AppState.theme === "dark") {
            return `background: color-mix(in srgb, ${color} 25%, transparent);`;
        }
        return `background: linear-gradient(0deg, #ffffff26 0%, #ffffff26 100%), ${color}40; background-blend-mode: multiply, multiply; mix-blend-mode: multiply; backdrop-filter: blur(75px);`;
    });

    let divfx = $derived(
        AppState.theme === "dark"
            ? "box-shadow: 2px 1px 5px 0 rgba(85, 85, 85, 0.15), 0.5px 0.2px 1.2px 0 rgba(255, 255, 255, 0.50) inset, -0.6px -0.5px 1.25px 0 rgba(48, 48, 48, 0.20) inset;"
            : "box-shadow: 2px 1px 5px 0 rgba(37, 37, 37, 0.15), 0.5px 0.2px 1.2px 0 rgba(255, 255, 255, 0.50) inset, -0.6px -0.5px 1.25px 0 rgba(48, 48, 48, 0.20) inset;"
    );

    let divstyle = $derived(`width: ${width}px; border-radius: 2px;` + (showfx ? divfx : ""));
</script>


<div class="vertical-divider" style={boxstyle}>
    <div class="divider" style={divstyle}>
        <div class="fill" style={fillstyle}></div>
    </div>
</div>


<style>
    .vertical-divider {
        /* background-color: blue; */
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        align-self: stretch;
    }
    .divider {
        position: relative;
        flex: 1 0 0;
    }
    /* Blend modes live on the inner fill so the line's shadow and rim are not blended too */
    .fill {
        position: absolute;
        inset: 0;
        border-radius: 2px;
    }
</style>