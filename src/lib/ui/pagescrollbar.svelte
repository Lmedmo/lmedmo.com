<!-- The page's scrollbar, for a mouse or trackpad: a see-through handle that floats over the right edge of the page, and only
     shows while the page scrolls. It can be dragged. The system's own one is hidden, because it may take a strip beside the
     page that never goes away (macOS with a mouse, Windows). Touch screens keep theirs, which already works like this. -->
<script lang="ts">
    let { dark }: { dark: boolean } = $props();

    const HIDE_AFTER = 900; // ms after the last scrolling
    const MARGIN = 4;       // px above and below the handle's track
    const MIN_LENGTH = 44;  // px

    let handle: HTMLElement | undefined = $state();
    let shown: boolean = $state(false);
    let dragging: boolean = $state(false);
    let timer: ReturnType<typeof setTimeout> | undefined;

    // How far the page and the handle can move, and how long the handle is: the part of the page that is in view
    function measure() {
        const view = window.innerHeight;
        const page = document.documentElement.scrollHeight;
        const track = view - 2 * MARGIN;
        const length = Math.max(track * view / page, MIN_LENGTH);
        return { scrollable: page - view, length, travel: track - length };
    }

    function onscroll() {
        if (!handle) return;
        const { scrollable, length, travel } = measure();
        if (scrollable <= 0) return;
        const part = Math.min(Math.max(window.scrollY / scrollable, 0), 1); // Safari scrolls past the ends
        handle.style.height = `${length}px`;
        handle.style.transform = `translateY(${MARGIN + part * travel}px)`;
        shown = true;
        hidelater();
    }

    function hidelater() {
        clearTimeout(timer);
        timer = setTimeout(() => { if (!dragging) shown = false; }, HIDE_AFTER);
    }
    $effect(() => () => clearTimeout(timer));

    let grabbed = { pointer: 0, scroll: 0 }; // where the drag started
    function onpointerdown(e: PointerEvent) {
        if (e.button !== 0) return;
        e.preventDefault(); // no text selection
        handle?.setPointerCapture(e.pointerId);
        dragging = true;
        grabbed = { pointer: e.clientY, scroll: window.scrollY };
    }
    function onpointermove(e: PointerEvent) {
        if (!dragging) return;
        const { scrollable, travel } = measure();
        window.scrollTo({ top: grabbed.scroll + (e.clientY - grabbed.pointer) * scrollable / travel, behavior: "instant" });
    }
    function ondragend() {
        dragging = false;
        hidelater();
    }
</script>

<svelte:window {onscroll} />


<!-- Hidden from screen readers, and not focusable: the keyboard scrolls the page itself -->
<div class="handle" class:dark class:shown class:dragging aria-hidden="true" bind:this={handle}
    {onpointerdown} {onpointermove} onlostpointercapture={ondragend}
></div>


<style>
    .handle { display: none; }

    @media (hover: hover) and (pointer: fine) {
        :global(html) { scrollbar-width: none; }
        :global(html::-webkit-scrollbar) { display: none; } /* Safari before 18.2 */

        /* 14px wide to be easy to grab; the part that shows is narrower */
        .handle {
            --color: rgba(48, 48, 48, 0.34);
            position: fixed;
            z-index: 20; /* above the titlebar */
            top: 0;
            right: 0;
            display: block;
            width: 14px;
            opacity: 0;
            pointer-events: none;
            transition: opacity 300ms ease;
        }
        .handle.dark { --color: rgba(255, 255, 255, 0.32); }
        .handle.shown { opacity: 1; pointer-events: auto; transition-duration: 100ms; }
        .handle::before {
            content: "";
            position: absolute;
            inset: 0 3px 0 auto;
            width: 7px;
            border-radius: 4px;
            background: var(--color);
            transition: width 130ms ease;
        }
        .handle:hover::before, .handle.dragging::before { width: 9px; }
    }
</style>
