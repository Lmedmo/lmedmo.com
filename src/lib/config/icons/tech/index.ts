import type { AppIconTemp } from '$lib/config';
import { 
    buildset,
    APPSTORE_ICONS,
    BIGTECH_ICONS, 
    BROWSER_ICONS,
    CODE_ICONS,
    DB_ICONS,
    HOST_ICONS,
    SEC_ICONS,
    NET_ICONS,
    OS_ICONS,
    SVC_ICONS,
    SYSCM_ICONS,
    VIRT_ICONS
} from '$lib/config';


// export * from './ai';
export * from './appstores';
export * from './bigtech';
export * from './browsers';
// export * from './cloud';
export * from './databases';
export * from './dev';
// export * from './geo';
// export * from './hardware';
export * from './hosting';
export * from './infosec';
// export * from './media';
export * from './networking';
export * from './os';
export * from './services';
export * from './sysadmin';
export * from './virt';

export const TECH_ICONS: AppIconTemp[] = buildset([
    APPSTORE_ICONS,
    BIGTECH_ICONS,
    BROWSER_ICONS,
    CODE_ICONS,
    DB_ICONS,
    HOST_ICONS, 
    SEC_ICONS, 
    NET_ICONS, 
    OS_ICONS, 
    SVC_ICONS, 
    SYSCM_ICONS, 
    VIRT_ICONS
]);