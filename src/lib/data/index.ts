import type { AppIconTemp } from '#lib/config';

export * from './basic';
export * from './career';
export * from './certs';
export * from './education';
export * from './projects';
export * from './references';
export * from './skills';

export interface LocationInfo {
  city: string;
  state: string;
  country: string;
}

export type LinkTypeOption = "GitHub" | "LinkedIn" | "X" | "Website" | "Email" | "Phone" | "Discord" | "Hugging Face";

export interface LinkTemp {
    type: LinkTypeOption;
    displayname: string;
    url: string;
    icon?: AppIconTemp;
    hovicon?: AppIconTemp;
}

export interface InfoMetadataTemp {
    iconkey: string;
    last_updated: string;
    hide: boolean;
    topickeys: string[];
    links: LinkTemp[];
}
