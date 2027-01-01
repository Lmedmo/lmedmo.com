<!-- The page's icon tiles behind the whole viewpane, drawn one by one so they can move:
      - they drift slowly, down and to the right
      - every so often a band of light passes over them
      - around the mouse they bulge, like under a lens: the closer to the pointer, the bigger
     The pane can be very tall, so the canvas is only a screen high (plus a margin) and follows the scroll; the icons stay
     fixed to the pane. With reduced motion they are still. -->
<script lang="ts">
    let { src }: {
        src: string       // a 2 x 2 tile with the icon top left and bottom right (static/tiles/icontiles)
    } = $props();

    const TILE = 204.8;             // px on screen, of the whole image
    const CELL = TILE / 2;          // one icon's square
    const CENTER = [51.2, 53.6];    // the icon's center in its square
    const DRIFT = [7, 4];           // px per second
    const BASE = 1 / 1.8;           // icon strength at rest; the rest is headroom for the light (see .pagetiles)
    const SWEEP = { every: 9, takes: 2.6, width: 260 };    // seconds, seconds, px
    const LENS = { radius: 240, grow: 0.8, push: 22 };     // px, extra size at the pointer, px the icons make room
    const MARGIN = 240;             // px of canvas past the top and bottom of the screen, for fast scrolling

    let canvas: HTMLCanvasElement | undefined = $state();

    $effect(() => {
        const c = canvas;
        const pane = c?.parentElement;
        const ctx = c?.getContext("2d");
        if (!c || !pane || !ctx) return;

        const image = new Image();
        image.src = src;
        const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        let width = 0, h = 0;
        let top = 0;        // how far down the pane the canvas is
        let left = 0, y0 = 0; // the canvas on the screen
        // The pointer (screen coordinates), and the lens that follows it a little behind, fading in and out
        const pointer = { x: 0, y: 0, over: false };
        const lens = { x: 0, y: 0, power: 0 };
        let frame = 0, last = 0;
        const start = performance.now();

        // Keeps the canvas over the part of the pane that is on the screen. Returns true if it moved or changed size.
        // One canvas pixel per CSS pixel: the icons are blurred by what lies over them, so finer would not show.
        function place() {
            const r = pane!.getBoundingClientRect();
            const w = Math.round(r.width);
            const tall = Math.round(Math.min(window.innerHeight + 2 * MARGIN, r.height));
            const to = Math.round(Math.max(0, Math.min(-r.top - MARGIN, r.height - tall)));
            const changed = w !== width || tall !== h || to !== top;
            if (w !== width || tall !== h) {
                width = c!.width = w;
                h = c!.height = tall;
                c!.style.height = `${tall}px`;
            }
            top = to;
            c!.style.translate = `0 ${to}px`;
            left = r.left;
            y0 = r.top + to;
            return changed;
        }

        function draw(now: number) {
            if (!image.complete || !image.naturalWidth) return;
            ctx!.clearRect(0, 0, width, h);
            const time = still ? 0 : (now - start) / 1000;
            const offset = [(time * DRIFT[0]) % TILE, (time * DRIFT[1]) % TILE];
            // The band of light crosses the screen diagonally, from before its top left to past its bottom right
            const pass = (time % SWEEP.every) / SWEEP.takes;
            const across = width + window.innerHeight + 2 * SWEEP.width;
            const band = !still && pass < 1 ? -SWEEP.width + pass * across : undefined;
            const lensx = lens.x - left, lensy = lens.y - y0;
            const half = image.naturalWidth / 2;

            // Two squares of margin: for the drift, and for icons the lens pushes in from outside
            const cols = Math.ceil(width / CELL) + 2;
            const first = Math.floor(top / CELL) - 3;
            const end = Math.ceil((top + h) / CELL) + 2;
            for (let j = first; j <= end; j++) {
                for (let i = -3; i <= cols; i++) {
                    if ((i + j) & 1) continue; // every other square, like a checkerboard
                    let x = i * CELL + CENTER[0] + offset[0];
                    let y = j * CELL + CENTER[1] + offset[1] - top;
                    let size = 1;
                    let light = BASE;

                    if (lens.power > 0.001) {
                        const dx = x - lensx, dy = y - lensy;
                        const d = Math.hypot(dx, dy);
                        const near = Math.max(1 - d / LENS.radius, 0);
                        const warp = near * near * (3 - 2 * near) * lens.power; // smooth at both ends
                        size += LENS.grow * warp;
                        light += (1 - BASE) * warp;
                        if (d > 1) {
                            const push = Math.sin(Math.PI * near) * LENS.push * lens.power;
                            x += dx / d * push;
                            y += dy / d * push;
                        }
                    }
                    if (band !== undefined) {
                        const near = Math.max(1 - Math.abs(x + left + y + y0 - band) / SWEEP.width, 0);
                        light += (1 - BASE) * near * near;
                    }
                    ctx!.globalAlpha = Math.min(light, 1);
                    ctx!.drawImage(image, 0, 0, half, half,
                        x - CENTER[0] * size, y - CENTER[1] * size, CELL * size, CELL * size);
                }
            }
        }

        function tick(now: number) {
            frame = requestAnimationFrame(tick);
            const moved = place();
            const active = pointer.over || lens.power > 0.001;
            if (!moved && !active && now - last < 32) return; // 30 frames a second is plenty for the drift alone
            const ease = 1 - Math.pow(0.002, Math.min(now - last, 100) / 1000);
            last = now;
            lens.x += (pointer.x - lens.x) * ease;
            lens.y += (pointer.y - lens.y) * ease;
            lens.power += ((pointer.over ? 1 : 0) - lens.power) * ease;
            draw(now);
        }

        // Redraws at once: after a resize, and on scrolling when nothing is animating
        function refresh() {
            if (place()) draw(performance.now());
        }

        // On the window: the canvas lies under the page's content, which takes the pointer
        function onmove(e: PointerEvent) {
            if (e.pointerType !== "mouse") return;
            const r = pane!.getBoundingClientRect();
            const over = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
            if (over && !pointer.over && lens.power < 0.01) { lens.x = e.clientX; lens.y = e.clientY; }
            pointer.over = over;
            if (over) { pointer.x = e.clientX; pointer.y = e.clientY; }
        }
        const onleave = () => (pointer.over = false);

        const sizes = new ResizeObserver(refresh);
        sizes.observe(pane);
        window.addEventListener("resize", refresh);
        image.onload = () => draw(performance.now());
        if (still) {
            window.addEventListener("scroll", refresh, { passive: true });
        } else {
            window.addEventListener("pointermove", onmove, { passive: true });
            document.documentElement.addEventListener("pointerleave", onleave);
            frame = requestAnimationFrame(tick); // the browser pauses this in a hidden tab
        }
        return () => {
            cancelAnimationFrame(frame);
            sizes.disconnect();
            window.removeEventListener("resize", refresh);
            window.removeEventListener("scroll", refresh);
            window.removeEventListener("pointermove", onmove);
            document.documentElement.removeEventListener("pointerleave", onleave);
        };
    });
</script>


<canvas class="pagetiles" bind:this={canvas} aria-hidden="true"></canvas>
