// Shape of a parsed cv-*.md file: document -> groups (tabs) -> entries -> sections -> blocks.

//$ Styled text ----------------------------------------- */
export type CvHighlight = "red" | "orange" | "yellow" | "green" | "blue" | "purple";
export interface CvStyle {
    bold?: boolean;         // **txt**
    italic?: boolean;       // *txt*
    strike?: boolean;       // ~~txt~~
    underline?: boolean;    // __txt__
    code?: boolean;         // `txt`
    highlight?: CvHighlight; // ==🟡txt==
}
/** A run of text with one style. A sentence is a list of these; see inline.ts. */
export interface CvSpan extends CvStyle {
    text: string;           // "" for an icon
    icon?: string;          // :ci-KEY: in running text; the span is then only the icon
}

//$ Content blocks ----------------------------------------- */
/** What stands in front of a list item. It is on the item, not the list, since nested items often differ. */
export type CvMarker =
    | { kind: "bullet" }                    // -
    | { kind: "number", num: number }       // 1.   the number as written
    | { kind: "alpha", char: string }       // a.   the letter as written, so "A" stays upper case
    | { kind: "check", checked: boolean };  // - [ ] or - [x]
export interface CvListItem {
    marker: CvMarker;
    label?: string;         // "**Label:** text" -> label (without the colon)
    iconkey?: string;       // icon of the label; in an item without one, icons are in the spans
    spans: CvSpan[];
    children: CvListItem[];
}
/** "> [!type] Title" and the quote lines below it */
export interface CvAside {
    type: string;           // the value in the brackets, as written; for the label's icon component later
    label: string;          // the title; without one, the type ("Info")
    iconkey?: string;       // :ci-KEY: in the title
    topics?: string[];      // only when the title is "Topics": topic keys or display names, as written
    text: CvSpan[][];       // any other title: one list of spans per paragraph
}
export type CvBlock =
    | { kind: "text", spans: CvSpan[] }
    | { kind: "quote", spans: CvSpan[] }
    | { kind: "list", items: CvListItem[] }
    | { kind: "code", lang?: string, text: string }     // text exactly as written, line breaks included
    | { kind: "aside", aside: CvAside }
    | { kind: "images", images: CvFile[] }              // one row, where %%Images%% is written
    | { kind: "divider" };

//$ Media & links ----------------------------------------- */
export interface CvLink {
    label: string;
    iconkey?: string;
    url: string;
}
export interface CvFile {
    label: string;          // "Download Certificate" (image: alt text, may be empty)
    iconkey?: string;
    note?: string;          // "(.pdf)"
    file: string;           // file name only; resolve.ts finds the document it belongs to
    width?: number;         // images: "![|512](...)"
}

//$ Structure ----------------------------------------- */
export interface CvSection {
    heading: string;        // "#### Description" -> "Description"
    iconkey?: string;
    blocks: CvBlock[];
}
export interface CvEntry {
    name: string;           // entry heading, as written (career: the whole Tier 1 line)
    tier1: string[];        // <!--T1--> line, split on " | " (empty in files without tiers)
    tier2?: string;         // <!--T2--> line
    iconkey?: string;
    blocks: CvBlock[];      // content before the first section
    sections: CvSection[];
    links: CvLink[];
    images: CvFile[];       // all of them; the blocks say where each row goes
    attachments: CvFile[];
    line: number;
}
export interface CvGroup {
    label: string;          // tab label when istab ("Business")
    title: string;          // full section title ("Business & Productivity"); same as label if not given
    istab: boolean;
    iconkey?: string;
    blocks: CvBlock[];      // asides and dividers above the first entry
    entries: CvEntry[];
}
export interface CvIssue {
    line: number;
    message: string;
}
export interface CvDoc {
    title: string;
    groups: CvGroup[];
    issues: CvIssue[];      // anything the parser could not place, so nothing is dropped silently
}

export interface CvParseOptions {
    /** Heading level of an entry: 1 "#", 2 "##", 3 "###". Shallower headings are groups. Any file
        that uses <!--T1--> tags is split on those instead, whatever their level. */
    entrylevel: 1 | 2 | 3;
}
