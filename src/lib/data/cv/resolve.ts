import type { AppDocObj, AppIconTemp, TopicTagTemp } from '#lib/config';
import type { LinkTypeOption } from '#lib/data';
import type { CvDoc } from './types';
import { cvtopics } from './parser';
import { ALL_ICONS, ALL_TOPICS } from '#lib/config';
import * as docs from '#lib/config/docs.svelte.ts';

// Connects the names written in the Markdown to the icon, topic and document configs.
// Each lookup returns undefined when there is no match; checkcv() lists every one of those.

const ALL_DOCS: AppDocObj[] = Object.values(docs);
const basename = (path: string): string => path.split("/").at(-1) ?? path;

export function cvicon(key: string): AppIconTemp | undefined {
    return ALL_ICONS.find((i) => i.key === key);
}
/** Every icon used in a part of the data, however deep: headings, labels, links and running text. */
export function cviconkeys(part: unknown): string[] {
    if (!part || typeof part !== "object") return [];
    const keys = Object.entries(part).flatMap(([name, val]) =>
        (name === "iconkey" || name === "icon") && typeof val === "string" ? [val] : cviconkeys(val));
    return [...new Set(keys)];
}
/** By the file's name in static/, not the name it downloads as. Short names such as cover.png can be
    written with their folder: "financeapp-cover.png" is financeapp/cover.png. */
export function cvfile(file: string): AppDocObj | undefined {
    return ALL_DOCS.find((d) => basename(d.filepath) === file)
        ?? ALL_DOCS.find((d) => d.filepath.split("/").slice(-2).join("-") === file);
}
/** By topic key, or by display name in any case. */
export function cvtopic(topic: string): TopicTagTemp | undefined {
    const name = topic.toLowerCase();
    return ALL_TOPICS.find((t) => t.key === topic) ?? ALL_TOPICS.find((t) => t.name.toLowerCase() === name);
}
export function cvlinktype(url: string): LinkTypeOption {
    if (url.startsWith("mailto:")) return "Email";
    if (url.startsWith("tel:")) return "Phone";
    const host = new URL(url).hostname.replace(/^www\./, "");
    switch (host) {
        case "github.com": return "GitHub";
        case "linkedin.com": return "LinkedIn";
        case "huggingface.co": return "Hugging Face";
        case "x.com": return "X";
        case "discord.gg":
        case "discord.com": return "Discord";
        default: return "Website";
    }
}

export interface CvCheck {
    errors: string[];   // would show up broken on the page
    warnings: string[]; // topics with no entry: they still render, with the default icon
}
export function checkcv(doc: CvDoc): CvCheck {
    const errors = doc.issues.map((i) => `line ${i.line}: ${i.message}`);
    const warnings: string[] = [];
    for (const g of doc.groups) {
        for (const key of cviconkeys({ ...g, entries: [] })) {
            if (!cvicon(key)) errors.push(`${g.label}: no icon "${key}"`);
        }
        for (const e of g.entries) {
            const at = `line ${e.line}: ${e.name}`;
            for (const key of cviconkeys(e)) if (!cvicon(key)) errors.push(`${at}: no icon "${key}"`);
            for (const f of [...e.images, ...e.attachments]) {
                if (!cvfile(f.file)) errors.push(`${at}: no document "${f.file}" in docs.svelte.ts`);
            }
            for (const l of e.links) if (!URL.canParse(l.url)) errors.push(`${at}: bad link "${l.url}"`);
            const missing = cvtopics(e).filter((t) => !cvtopic(t));
            if (missing.length) warnings.push(`${at}: no topic for ${missing.join(", ")}`);
        }
    }
    return { errors, warnings };
}
