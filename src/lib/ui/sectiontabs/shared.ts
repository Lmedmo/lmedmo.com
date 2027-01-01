import { asset } from '$app/paths';
import type { AssetPath } from '$app/types';
import type { AppIconTemp } from '#lib/config';

/** px; the titlebar's height. The section bar sticks right below it. */
export const TITLEBAR = 64;

export function iconsrc(icon: AppIconTemp): string {
    return asset(`${icon.pack}/${icon.key}.svg` as AssetPath);
}
