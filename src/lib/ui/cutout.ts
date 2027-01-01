/** The section bar's pane on the screen, in px */
export type BarRect = { left: number, right: number, top: number, bottom: number };

/** The bar's corner radius in px: its tab's 16px plus the 5px around the tab, so the two curves run parallel */
export const BAR_RADIUS = 21;

// The section bar is part of the page content, so the titlebar's fill and blur, which lie over the content, would
// cover it. These two leave an opening in the shape of the bar. (With round corners: the bar's smooth ones, see
// sectiontabs.svelte, differ from them by less than half a pixel.)

/**
 * clip-path for a layer of `width` x `height` px that starts in the top left corner of the screen.
 * Pass the layer's real size: with an outline far larger than the layer, Chrome doesn't cut the opening.
 */
export function barcutout({ left, right, top, bottom }: BarRect, width: number, height: number, r = BAR_RADIUS): string {
    const arc = (x: number, y: number) => `a${r} ${r} 0 0 1 ${x} ${y}`;
    const bar = `M${left + r} ${top}H${right - r}${arc(r, r)}V${bottom - r}${arc(-r, r)}H${left + r}${arc(-r, -r)}V${top + r}${arc(r, -r)}Z`;
    return `path(evenodd, "M0 0H${width}V${height}H0Z ${bar}")`;
}

/** The same opening for a layer with a mask (a clip-path would make browsers drop the mask): `mask` minus the bar */
export function maskcutout(mask: string, { left, right, top, bottom }: BarRect): string {
    const r = BAR_RADIUS;
    const w = right - left;
    const h = bottom - top;
    const layer = (image: string, x: number, y: number, width: number, height: number) =>
        `${image} ${x}px ${y}px / ${width}px ${height}px no-repeat add`;
    const solid = "linear-gradient(#000, #000)";
    const circle = "radial-gradient(circle closest-side, #000 calc(100% - 0.5px), transparent)";
    // The bar's shape: two rectangles that form a cross, and a circle in each corner
    const bar = [
        layer(solid, left + r, top, w - 2 * r, h),
        layer(solid, left, top + r, w, h - 2 * r),
        ...[left, right - 2 * r].flatMap((x) => [top, bottom - 2 * r].map((y) => layer(circle, x, y, 2 * r, 2 * r))),
    ];
    return `${mask} 0 0 / 100% 100% no-repeat subtract, ${bar.join(", ")}`;
}
