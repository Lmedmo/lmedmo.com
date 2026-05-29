export interface LocationInfo {
  city: string;
  state: string;
  country: string;
}

export type LinkTypeOption = "GitHub" | "LinkedIn" | "X" | "Website" | "Email" | "Phone" | "Discord" | string;

export interface LinkTemp {
    type: LinkTypeOption;
    username: string;
    url: string;
}

export interface InfoMetadataTemp {
    iconkey: string;
    last_updated: string;
    hide: boolean;
    topickeys: string[];
    links: LinkTemp[];
}