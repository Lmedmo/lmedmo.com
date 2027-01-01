import type { AppIconTemp } from '#lib';

export type PageTabTemp = {
    label: string;
    icon?: AppIconTemp;
};

export { default as SectionTabs } from './sectiontabs.svelte';
