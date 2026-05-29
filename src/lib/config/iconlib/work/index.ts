import type { AppIconTemp } from "$lib/config";
import { buildset, CONTACT_ICONS, CRED_ICONS, JOB_ICONS, SKILL_ICONS, TOOL_ICONS, WORKAPP_ICONS } from "$lib/config";

export * from './contact';
export * from './creds';
export * from './jobs';
export * from './skills';
export * from './tools';
export * from './workapp';

export const WORK_ICONS: AppIconTemp[] = buildset([
    CONTACT_ICONS,
    CRED_ICONS,
    JOB_ICONS,
    SKILL_ICONS,
    TOOL_ICONS,
    WORKAPP_ICONS
]);