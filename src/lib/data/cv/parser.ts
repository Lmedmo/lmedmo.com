import type { CvAside, CvBlock, CvDoc, CvEntry, CvFile, CvGroup, CvListItem, CvMarker, CvParseOptions, CvSection, CvSpan } from './types';
import { leftover, parseinline, plaintext } from './inline';

// Parses the cv-*.md files into the data described in types.ts.
//
// HOW IT WORKS
// CvParser reads the file once, top to bottom, one line at a time. It remembers where it is (the open
// group, entry and section) and files each line under the innermost one:
//
//   CvDoc                         the file
//   └─ CvGroup                    "# Software"        a tab, or a plain group
//      └─ CvEntry                 "## Finance App"    a job, project, skill, ... (level differs per file)
//         ├─ links, images, attachments               always on the entry; images are also a block
//         ├─ blocks              text before the first section
//         └─ sections            "#### Description", each with its own blocks
//
// readline() decides what kind of line it is and passes it to the method for that kind. Start there.
//
// SYNTAX
//   <!--TAB-->                    the next heading is a tab
//   <!--T1--> / <!--T2-->         Tier 1 / Tier 2 lines of a DualTierHeading; T1 starts an entry
//                                 and can hold several titles, "a | b"
//   :ci-KEY:                      an icon, anywhere but in code. In a heading, aside title, item label or
//                                 link it becomes that thing's `iconkey`; in other text it stays in place
//   #### Heading                  section inside an entry
//   %%Links%% %%Images%% %%Attachments%%   the links after it, on the same line or the next ones
//   > [!info] Title               aside block; the quote lines that follow are its text
//   > [!info] Topics              aside block with topic tags, "a | b | c"
//   > quote
//   - item   1. item   a. item   - [ ] item   - [x] item      indent to nest, in any mix
//   ```lang                       code, up to the closing ```; or ```code``` on one line
//   ---                           divider
//
// WORTH KNOWING WHEN REVIEWING
// - This is not a full Markdown parser. Tables and ##### levels have no special handling.
// - It never throws on bad content. Lines it can't place go in doc.issues, which `bun run check:cv`
//   prints. Run that after editing a .md file or this one.
// - It only reads text. Whether an icon, topic or file really exists is checked in resolve.ts, which
//   keeps this file free of app imports.
// - Text comes out as styled spans, not HTML, so pages can render it without {@html}. inline.ts does
//   that part and lists the styles. Headings and labels are plain strings, with any styling dropped.
// - A [link](url) outside %%Links%% is not read and shows as typed.

type Directive = "links" | "images" | "attachments";
type ListLevel = { indent: number, items: CvListItem[] };
type Fence = { ticks: string, indent: number, lang?: string, lines: string[], linenum: number };

// All of these run on a single line. The /g ones are only used with matchAll() and replace(): calling
// .test() or .exec() on them would carry lastIndex over from one line to the next.
const HEADING = /^(#{1,6})\s+(.*)$/;                    // 1: the #s, 2: text
const DIRECTIVE = /^%%\s*(links|images|attachments)\s*%%\s*(.*)$/i;    // 1: which, 2: links on the same line
const LISTITEM = /^(\s*)(-|\*|\d+\.|[a-z]\.)\s+(.*)$/i; // 1: indent, 2: marker, 3: text
const CHECKBOX = /^\[([ x])\](?:\s+(.*))?$/i;           // 1: "x" when checked, 2: text
const FENCE = /^(\s*)(`{3,})\s*([^`]*)$/;               // 1: indent, 2: backticks, 3: language
const ONELINECODE = /^(`{3,})(.+?)\1$/;                 // 2: code
const DIVIDER = /^(-{3,}|\*{3,})$/;
const CALLOUT = /^\[!([^\]]+)\][+-]?\s*(?:#{1,6}\s+)?(.*)$/; // 1: type, 2: title. Obsidian's fold mark (+ or -) and #s are skipped
const ICON = /:ci-([\w-]+):/g;
const COMMENT = /<!--\s*(.*?)\s*-->/g;
const LINK = /(?::ci-([\w-]+):\s*)?(!?)\[([^\]]*)\]\(([^)]+)\)/g; // 1: icon before it, 2: "!" for images, 3: label, 4: url or file

const TAGS = ["TAB", "T1", "T2"];


//~ Text helpers ------------------------------------------------------------- */
/** Text without its style markers and icons. */
function plain(txt: string): string {
    return plaintext(parseinline(txt)).replace(/\s+/g, " ").trim();
}

/** Splits the icon off a heading, label or link. These have room for one icon, so the first one is used. */
function takeicon(txt: string): { rest: string, iconkey?: string } {
    const iconkey = [...txt.matchAll(ICON)][0]?.[1];
    return iconkey ? { rest: txt.replace(ICON, "").trim(), iconkey } : { rest: txt };
}

function trimcolon(txt: string): string {
    return txt.replace(/:$/, "");
}

/** Removes the outer pair of quotation marks, and the italics around them: Quote.svelte draws its own
    marks and is always italic. So > *“txt”* gives plain txt. Runs per line, so a multi-line quote with a “quoted” line start or end loses that mark. */
function unquote(txt: string): string {
    return txt
        .replace(/^\*?[“"]/, "")
        .replace(/[”"]\*?$/, "")
        .trim();
}

/** `marker` is what LISTITEM found; `box` is the CHECKBOX match, if the item has one. */
function parsemarker(marker: string, box: RegExpMatchArray | null): CvMarker {
    if (box) return { kind: "check", checked: box[1] !== " " };
    if (/\d/.test(marker)) return { kind: "number", num: parseInt(marker) };
    if (/[a-z]/i.test(marker)) return { kind: "alpha", char: marker[0] };
    return { kind: "bullet" };
}

/** Reads one list item. "**Tenure:** May 2024" becomes a label and text, which is what cvfield() looks up.
    The colon is what makes it a label (inside or after the bold); bold without one is ordinary text.
    Bold italic labels such as "***Type 1:***" count too, and an icon may stand before or inside the bold. */
function parseitem(marker: CvMarker, txt: string): CvListItem {
    const [, icons, , bold, colon, value] = txt.match(/^((?::ci-[\w-]+:\s*)*)(\*{2,3})(.+?)\2(:?)\s*(.*)$/) ?? [];
    const { rest, iconkey } = takeicon((icons ?? "") + (bold ?? ""));
    const islabel = rest && (rest.endsWith(":") || colon);

    return islabel
        ? { marker, label: trimcolon(plain(rest)), ...(iconkey && { iconkey }), spans: parseinline(value), children: [] }
        : { marker, spans: parseinline(txt), children: [] };
}

/** Splits a file link's label. "|512" is an image width; a trailing "(.pdf)" is the note that
    IconTxtBtn shows as its smaller text. */
function parsefile(label: string, file: string): CvFile {
    const { rest, iconkey } = takeicon(label);
    const icon = iconkey ? { iconkey } : {};
    const size = rest.match(/^(.*)\|(\d+)$/);
    if (size) return { label: size[1].trim(), ...icon, file, width: Number(size[2]) };

    const note = rest.match(/^(.*?)\s*(\([^)]*\))$/);
    if (note) return { label: note[1], ...icon, note: note[2], file };

    return { label: rest, ...icon, file };
}


//~ Parser ------------------------------------------------------------- */
/** Parses one file. `entrylevel` is the heading level that starts an entry, since the files differ
    (skills "###", projects "##", references "#"); each file's level is set in index.ts. */
export function parsecv(raw: string, options: CvParseOptions): CvDoc {
    return new CvParser(raw, options).parse();
}

class CvParser {
    private readonly doc: CvDoc = { title: "", groups: [], issues: [] };
    private readonly lines: string[];
    private readonly entrylevel: number;

    // One T1 tag anywhere switches the whole file: entries then start at T1 tags and heading levels are
    // ignored. So in cv-career.md, a job missing its T1 would become a section of the job above it.
    private readonly tiered: boolean;

    //$ Position: where the next line belongs
    private group?: CvGroup;
    private entry?: CvEntry;
    private section?: CvSection;

    //$ What the previous lines left open
    private directive?: Directive;                  // last %%...%% line, while links keep following it
    private open?: "text" | "quote" | "aside";      // block the next line may continue
    private aside?: CvAside;                        // the aside being read, while `open` is "aside"
    private newparagraph = false;                   // its next line starts a paragraph
    private list: ListLevel[] = [];                 // open list levels, outermost first
    private fence?: Fence;                          // open ``` block; every line goes in here until it closes
    private tabnext = false;                        // saw <!--TAB-->, waiting for its group
    private linenum = 1;                            // for issues; counts from 1

    constructor(raw: string, { entrylevel }: CvParseOptions) {
        this.lines = raw.replace(/\r\n?/g, "\n").split("\n");
        this.entrylevel = entrylevel;
        this.tiered = /<!--\s*T1\s*-->/.test(raw);
    }

    parse(): CvDoc {
        for (let i = this.readfrontmatter(); i < this.lines.length; i++) {
            this.linenum = i + 1;
            this.readline(this.lines[i]);
        }

        if (this.fence) {
            this.linenum = this.fence.linenum;
            this.issue("Code block is never closed, so the rest of the file was read as code");
            this.closefence(this.fence);
        }
        if (this.tabnext) this.issue("<!--TAB--> has no heading after it");
        // cv-summary.md has no frontmatter, so its "# Summary" heading is used
        this.doc.title ||= this.doc.groups[0]?.label ?? "";
        return this.doc;
    }

    /** Reads `title` (any other key is ignored) and returns the index of the first content line. */
    private readfrontmatter(): number {
        if (this.lines[0].trim() !== "---") return 0;

        const end = this.lines.findIndex((l, i) => i > 0 && l.trim() === "---");
        if (end < 0) {
            this.issue("Frontmatter is never closed");
            return 0;
        }
        for (const line of this.lines.slice(1, end)) {
            const title = line.match(/^title:\s*(.*)$/)?.[1];
            if (title !== undefined) this.doc.title = title.trim().replace(/^(["'])(.*)\1$/, "$2");
        }
        return end + 1;
    }

    /** Works out what kind of line this is. The order of the checks matters. */
    private readline(raw: string): void {
        // First of all, because nothing inside a code block has a meaning: no tags, headings or styles
        if (this.fence) return this.readcode(raw, this.fence);

        // Tags are read first and then cut out, so everything below sees the line without them.
        // `line` keeps its indentation (nested lists need it); `txt` does not.
        const tags = this.readtags(raw);
        const line = raw.replace(COMMENT, "").trimEnd();
        let txt = line.trim();

        // A blank line ends a paragraph, quote or aside, but not a list: its next item may
        // follow. Two lists with only blank lines between them are therefore read as one.
        // It doesn't end a directive either, so links may start after a gap.
        if (!txt) { this.open = undefined; return; }

        const heading = txt.match(HEADING);
        if (heading) return this.readheading(heading[1].length, heading[2], tags);

        const directive = txt.match(DIRECTIVE);
        if (directive) {
            this.startdirective(directive[1].toLowerCase() as Directive);
            if (!directive[2]) return;
            txt = directive[2]; // links on the same line are read below
        }

        // The directive stays open until a line without a link, which is then read as normal content
        if (this.directive && this.entry) {
            if (this.readlinks(txt, this.directive, this.entry)) return;
            this.directive = undefined;
        }

        if (DIVIDER.test(txt)) return this.readdivider();

        const oneline = txt.match(ONELINECODE);
        if (oneline) return this.addcode(oneline[2].trim());

        const fence = line.match(FENCE);
        if (fence) return this.openfence(fence[1].length, fence[2], fence[3]);

        if (txt.startsWith(">")) return this.readquote(txt.replace(/^>\s?/, "").trim());

        const item = line.match(LISTITEM);
        if (item) return this.readlistitem(item[1], item[2], item[3]);

        this.readparagraph(txt);
    }

    private readtags(raw: string): string[] {
        const tags = [...raw.matchAll(COMMENT)].map((m) => m[1].toUpperCase());

        if (tags.includes("TAB")) this.tabnext = true;
        for (const tag of tags) {
            if (!TAGS.includes(tag)) this.issue(`Unknown tag <!--${tag}-->`);
        }
        return tags;
    }

    //) Headings ------------------------------------------------------------- */
    /** Branch order matters: tier tags, then entries, then groups, then sections. */
    private readheading(level: number, txt: string, tags: string[]): void {
        this.endblock();
        this.directive = undefined;

        const { rest, iconkey } = takeicon(txt);
        const name = plain(rest);
        const isentry = this.tiered ? tags.includes("T1") : level === this.entrylevel;
        const isgroup = !this.tiered && level < this.entrylevel;

        if (tags.includes("T2")) this.settier2(name, iconkey);
        else if (isentry) this.startentry(name, iconkey);
        else if (isgroup && level === 1) this.startgroup(name, iconkey);
        else if (isgroup && this.group) this.settitle(this.group, name, iconkey);
        else if (this.entry) this.startsection(this.entry, name, iconkey);
        else this.issue(`Heading "${name}" is outside any entry`);
    }

    /** The TAB tag is used up by the next group, not strictly the next heading. If a TAB sits above an
        entry by mistake, the group after it becomes the tab instead, and no issue is reported. */
    private startgroup(label: string, iconkey?: string): CvGroup {
        const group: CvGroup = { label, title: label, istab: this.tabnext, iconkey, blocks: [], entries: [] };
        this.doc.groups.push(group);

        this.tabnext = false;
        this.group = group;
        this.entry = undefined;
        this.section = undefined;
        return group;
    }

    /** A heading between group and entry, e.g. "## Business & Productivity" under "# Business":
        the label stays short for the tab, the title is the full version. Its icon only counts if the
        first heading has none. */
    private settitle(group: CvGroup, title: string, iconkey?: string): void {
        group.title = title;
        group.iconkey ??= iconkey;
        this.entry = undefined;
        this.section = undefined;
    }

    private startentry(name: string, iconkey?: string): void {
        // Files with no group heading (career, references) get one group named after the file
        const group = this.group ?? this.startgroup(this.doc.title);

        this.entry = {
            name, iconkey,
            // Needs spaces around the bar, like the divider it becomes
            tier1: this.tiered ? name.split(/\s+\|\s+/) : [],
            blocks: [],
            sections: [],
            links: [],
            images: [],
            attachments: [],
            line: this.linenum
        };
        this.section = undefined;
        group.entries.push(this.entry);
    }

    private settier2(name: string, iconkey?: string): void {
        if (!this.entry) return this.issue("<!--T2--> has no <!--T1--> above it");

        this.entry.tier2 = name;
        this.entry.iconkey ??= iconkey;
    }

    /** Any heading deeper than an entry. Sections don't nest: ##### is treated like ####. */
    private startsection(entry: CvEntry, name: string, iconkey?: string): void {
        this.section = { heading: trimcolon(name), ...(iconkey && { iconkey }), blocks: [] };
        entry.sections.push(this.section);
    }

    //) Links, images, attachments ------------------------------------------------------------- */
    private startdirective(directive: Directive): void {
        this.endblock();
        this.directive = directive;
        if (!this.entry) this.issue(`%%${directive}%% is outside any entry`);
    }

    /** Adds every link on the line to the entry. Returns false if there are none. */
    private readlinks(txt: string, directive: Directive, entry: CvEntry): boolean {
        const found = [...txt.matchAll(LINK)];
        if (!found.length) return false;

        // Only "|" and spaces may sit between links; report anything else instead of dropping it
        const extra = txt.replace(LINK, "").replace(/[|\s]/g, "");
        if (extra) this.issue(`Text ignored next to ${directive}: "${extra}"`);

        for (const [, before, bang, label, url] of found) {
            // The icon can be written before the link or inside its label
            const labeled = before ? `:ci-${before}: ${label}` : label;
            if (directive === "links") {
                const { rest, iconkey } = takeicon(labeled);
                entry.links.push({ label: rest, ...(iconkey && { iconkey }), url });
                continue;
            }
            // Images are written ![..](..) and attachments [..](..). A mix-up is reported but kept.
            const isimage = bang === "!";
            if (isimage !== (directive === "images")) this.issue(`"${url}" is not written as part of ${directive}`);
            const file = parsefile(labeled, url);
            entry[directive].push(file);
            if (directive === "images") this.placeimage(file);
        }
        return true;
    }

    /** Images also become a block, so they show where they are written (projects: above the topics).
        Those written together share one row. */
    private placeimage(image: CvFile): void {
        const last = this.blocks?.at(-1);
        if (last?.kind === "images") last.images.push(image);
        else this.blocks?.push({ kind: "images", images: [image] });
    }

    //) Quotes and asides ------------------------------------------------------------- */
    /** Both start with ">" (already removed here). A "[!type]" line starts an aside. */
    private readquote(txt: string): void {
        const callout = txt.match(CALLOUT);
        if (callout) return this.startaside(callout[1].trim(), callout[2]);

        if (this.open === "aside" && this.aside) return this.readaside(txt, this.aside);

        const blocks = this.blocks;
        if (!blocks) return this.issue("Quote is outside any entry");

        const spans = this.checked(parseinline(unquote(txt)));
        const last = blocks.at(-1);
        if (this.open === "quote" && last?.kind === "quote") last.spans.push({ text: " " }, ...spans);
        else blocks.push({ kind: "quote", spans });

        this.endblock();
        this.open = "quote";
    }

    /** The title decides what the lines below are: topic tags under "Topics", text under anything else.
        The aside goes where it is written, so among the blocks of the open section or entry. */
    private startaside(type: string, title: string): void {
        this.endblock();

        const { rest, iconkey } = takeicon(title);
        const label = plain(rest) || type[0].toUpperCase() + type.slice(1);
        const istopics = /^topics\W*$/i.test(label);
        this.aside = { type, label, ...(iconkey && { iconkey }), ...(istopics && { topics: [] }), text: [] };
        this.open = "aside";
        this.newparagraph = true;

        // With no place to go it is still read, so its lines don't turn into quotes
        const blocks = this.blocks ?? this.group?.blocks;
        if (blocks) blocks.push({ kind: "aside", aside: this.aside });
        else this.issue(`Aside "${label}" is above the first heading`);
    }

    /** Lines join into a paragraph; an empty ">" line starts the next one. Only inline styles are read. */
    private readaside(txt: string, aside: CvAside): void {
        if (aside.topics) {
            aside.topics.push(...txt.split("|").map((t) => t.trim()).filter(Boolean));
            return;
        }

        if (!txt) { this.newparagraph = true; return; }
        if (/^([-*]|\d+\.)\s/.test(txt)) this.issue(`List in the aside "${aside.label}" is read as plain text`);

        const spans = this.checked(parseinline(txt));
        if (this.newparagraph) aside.text.push(spans);
        else aside.text[aside.text.length - 1].push({ text: " " }, ...spans);
        this.newparagraph = false;
    }

    //) Lists and paragraphs ------------------------------------------------------------- */
    /** `list` is a stack of open levels: deeper indent opens one, shallower closes them. Only relative
        indent counts, so tabs (as 4 spaces), 2 or 4 spaces all work. An item must fit on one line: a
        wrapped second line ends the list and becomes a paragraph. Because of a. lists, a paragraph
        that starts with a single letter and a period ("J. Smith ...") is read as an item too. */
    private readlistitem(space: string, marker: string, txt: string): void {
        const blocks = this.blocks;
        if (!blocks) return this.outside(`${marker} ${txt}`);

        const indent = space.replace(/\t/g, "    ").length;
        const box = /[-*]/.test(marker) ? txt.match(CHECKBOX) : null;
        const item = parseitem(parsemarker(marker, box), box ? box[2] ?? "" : txt);
        this.checked(item.spans);
        this.open = undefined;

        while (this.list.length > 1 && indent < this.list[this.list.length - 1].indent) this.list.pop();
        const level = this.list.at(-1);

        if (!level) {
            // The block and the stack share this same array, so items pushed later land in the block too
            const items = [item];
            blocks.push({ kind: "list", items });
            this.list = [{ indent, items }];
        } else if (indent > level.indent) {
            // Deeper than the last item: this is its first child
            const { children } = level.items[level.items.length - 1];
            children.push(item);
            this.list.push({ indent, items: children });
        } else {
            level.items.push(item);
        }
    }

    /** Consecutive lines join into one paragraph, as in Markdown. A style can't run over a line break. */
    private readparagraph(txt: string): void {
        const blocks = this.blocks;
        if (!blocks) return this.outside(txt);

        const spans = this.checked(parseinline(txt));
        const last = blocks.at(-1);
        if (this.open === "text" && last?.kind === "text") last.spans.push({ text: " " }, ...spans);
        else blocks.push({ kind: "text", spans });

        this.endblock();
        this.open = "text";
    }

    //) Code and dividers ------------------------------------------------------------- */
    private openfence(indent: number, ticks: string, info: string): void {
        // Only the first word is the language; editors allow more after it
        this.fence = { ticks, indent, lang: info.split(/\s+/)[0] || undefined, lines: [], linenum: this.linenum };
    }

    /** Closes on a line of only backticks, at least as many as it was opened with. So a block opened with
        four can show ``` in its code. */
    private readcode(raw: string, fence: Fence): void {
        const txt = raw.trim();
        if (/^`+$/.test(txt) && txt.length >= fence.ticks.length) return this.closefence(fence);

        // An indented block loses its own indent, but not the indentation inside the code
        fence.lines.push(raw.replace(new RegExp(`^\\s{0,${fence.indent}}`), ""));
    }

    private closefence(fence: Fence): void {
        this.fence = undefined;
        this.addcode(fence.lines.join("\n"), fence.lang);
    }

    /** Code can't sit inside a list item: indented below one, it ends the list and follows it. */
    private addcode(text: string, lang?: string): void {
        this.endblock();
        if (!this.blocks) return this.issue("Code block is outside any entry");
        this.blocks.push({ kind: "code", ...(lang && { lang }), text });
    }

    /** Above the first entry it goes on the group, as in cv-summary.md. Leave a blank line above a ---: directly
        below text, Obsidian shows that text as a heading instead. */
    private readdivider(): void {
        this.endblock();
        (this.blocks ?? this.group?.blocks)?.push({ kind: "divider" });
    }

    //) Helpers ------------------------------------------------------------- */
    /** Where text goes: the open section, or the entry itself if it has none yet. */
    private get blocks(): CvBlock[] | undefined {
        return this.section?.blocks ?? this.entry?.blocks;
    }

    /** Reports style markers that are still in the text, then passes the spans on. */
    private checked(spans: CvSpan[]): CvSpan[] {
        const marker = leftover(spans);
        if (marker) this.issue(`Style marker shows as typed: ${marker}`);
        return spans;
    }

    private endblock(): void {
        this.open = undefined;
        this.aside = undefined;
        this.list = [];
    }

    private issue(message: string): void {
        this.doc.issues.push({ line: this.linenum, message });
    }

    /** Reports text that has no entry to go in. It still closes an open aside. */
    private outside(txt: string): void {
        this.open = undefined;
        this.issue(`Text is outside any entry: "${txt.slice(0, 40)}"`);
    }
}


//~ Lookups for pages ------------------------------------------------------------- */
// Both ignore case but otherwise need the exact wording in the .md file, without the colon. A renamed
// heading or label returns undefined rather than an error, so pages should handle that.

/** A section by heading, e.g. cvsection(entry, "Description"). */
export function cvsection(entry: CvEntry, heading: string): CvSection | undefined {
    return entry.sections.find((s) => s.heading.toLowerCase() === heading.toLowerCase());
}
/** The value of a "- **Label:** value" line anywhere in an entry, e.g. cvfield(entry, "Tenure"), as
    a plain string.
    The first match wins, searching nested items too (education's "Focus" sits under "Major"). */
export function cvfield(entry: CvEntry, label: string): string | undefined {
    const find = (items: CvListItem[]): string | undefined => {
        for (const it of items) {
            if (it.label?.toLowerCase() === label.toLowerCase()) return plaintext(it.spans);
            const sub = find(it.children);
            if (sub !== undefined) return sub;
        }
    };
    for (const b of [...entry.blocks, ...entry.sections.flatMap((s) => s.blocks)]) {
        const val = b.kind === "list" ? find(b.items) : undefined;
        if (val !== undefined) return val;
    }
}
/** Every topic of an entry, wherever its Topics asides are. */
export function cvtopics(entry: CvEntry): string[] {
    const blocks = [...entry.blocks, ...entry.sections.flatMap((s) => s.blocks)];
    return blocks.flatMap((b) => b.kind === "aside" ? b.aside.topics ?? [] : []);
}
