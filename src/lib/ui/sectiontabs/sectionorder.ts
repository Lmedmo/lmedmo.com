import type { AppPageCfgTemp } from '#lib/config';
import { ABOUT_PAGECFGS, CERTS_PAGECFG, PROJ_PAGECFG, SKILLS_PAGECFG } from '#lib/config';
import { CV_CREDENTIALS, CV_PROJECTS, CV_SKILLS } from '#lib/data/cv/index.ts';

// The pages that have section tabs: one tab per group of their cv-*.md file
const TABBED = new Map([
    [SKILLS_PAGECFG.url, CV_SKILLS],
    [CERTS_PAGECFG.url, CV_CREDENTIALS],
    [PROJ_PAGECFG.url, CV_PROJECTS],
]);

/** A place to go to: another section of the same page (`section`), or another page */
export type SectionStop = { href: string, title: string, section?: string };

/** The part of the URL that opens a tab: "AI & Data" -> "#ai-data" */
export function tabhash(label: string): string {
    return "#" + label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

/**
 * What comes before and after a section. Past a page's first or last section that is another page, in the sidebar's
 * order: the last section of the page before, or the top of the page after.
 */
export function neighbors(pageurl: string, labels: string[], label: string): { prev?: SectionStop, next?: SectionStop } {
    const at = labels.indexOf(label);
    const pageat = ABOUT_PAGECFGS.findIndex((p) => p.url === pageurl);

    const section = (name: string | undefined, kind: string): SectionStop | undefined =>
        name === undefined ? undefined : { href: tabhash(name), title: `${kind} section: ${name}`, section: name };

    const topage = (page: AppPageCfgTemp | undefined, kind: string, last = false): SectionStop | undefined => {
        if (!page) return undefined;
        const name = last ? TABBED.get(page.url)?.groups.at(-1)?.label : undefined;
        return {
            href: page.url + (name ? tabhash(name) : ""),
            title: `${kind} page: ${page.name}` + (name ? `, ${name}` : ""),
        };
    };

    return {
        prev: section(labels[at - 1], "Previous") ?? (pageat > 0 ? topage(ABOUT_PAGECFGS[pageat - 1], "Previous", true) : undefined),
        next: section(labels[at + 1], "Next") ?? (pageat >= 0 ? topage(ABOUT_PAGECFGS[pageat + 1], "Next") : undefined),
    };
}
