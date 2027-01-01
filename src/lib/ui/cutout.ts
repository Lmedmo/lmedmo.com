/** A rounded box on the screen, in px */
export type BarRect = { left: number, right: number, top: number, bottom: number };

/** The bar's corner radius in px: its tab's 12px plus the 5px around the tab, so the two curves run parallel */
export const BAR_RADIUS = 17;

/**
 * clip-path for a layer of `width` x `height` px that starts in the top left corner of the screen, with an opening for
 * the box. Pass the layer's real size: with an outline far larger than the layer, Chrome doesn't cut the opening.
 */
export function barcutout({ left, right, top, bottom }: BarRect, width: number, height: number, r = BAR_RADIUS): string {
    const arc = (x: number, y: number) => `a${r} ${r} 0 0 1 ${x} ${y}`;
    const bar = `M${left + r} ${top}H${right - r}${arc(r, r)}V${bottom - r}${arc(-r, r)}H${left + r}${arc(-r, -r)}V${top + r}${arc(r, -r)}Z`;
    return `path(evenodd, "M0 0H${width}V${height}H0Z ${bar}")`;
}
