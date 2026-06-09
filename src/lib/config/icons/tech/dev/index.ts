import type { AppIconTemp } from '$lib/config';
import { buildset, CODELANG_ICONS, DEVFW_ICONS, DEVGEN_ICONS, DEVTOOL_ICONS, VC_ICONS } from '$lib/config';


export * from './concepts';
export * from './frameworks';
export * from './langs';
export * from './tools';
export * from './vercontrol';


export const CODE_ICONS: AppIconTemp[] = buildset([ 
    DEVGEN_ICONS, 
    DEVFW_ICONS, 
    CODELANG_ICONS, 
    DEVTOOL_ICONS, 
    VC_ICONS
]);