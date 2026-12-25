import type { AppIconTemp } from "#lib/config";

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
