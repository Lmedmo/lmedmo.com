import type { CvHighlight, CvSpan, CvStyle } from './types';

// Splits a line of text into styled spans, e.g. "Built with **Rust**" ->
//   [{ text: "Built with " }, { text: "Rust", bold: true }]
//
//   *italic*  **bold**  ***both***    `code`, `*code*`, `**code**`, `***code***`
//   ~~strikethrough~~   __underline__   ==highlight== or ==🟢highlight==
//   :ci-KEY:  an icon, as a span of its own
//   --        an en dash (–), between spaces or between words/numbers; --flag stays as typed
//
// - Styles can be nested: **~~old~~ new** gives two bold spans, the first also struck through.
// - __text__ is underline here, although standard Markdown (and Obsidian) reads it as bold.
// - _text_ is NOT italic: single underscores stay as typed. leftover() reports them.
// - Nothing inside `code` is read, apart from asterisks around the whole of it.
// - Markers only count when they touch the text, so "5 * 3 * 2" is left alone. Underlines also need to
//   sit outside a word, so my__file__name is too.

const HIGHLIGHTS: Record<string, CvHighlight> = {
    "🔴": "red", "🟠": "orange", "🟡": "yellow", "🟢": "green", "🔵": "blue", "🟣": "purple"
};

// One alternative per marker, longest first. Whichever starts earliest in the text wins.
const MARKUP = new RegExp([
    /`(?<code>[^`]+)`/,
    /:ci-(?<icon>[\w-]+):/,
    /\*\*\*(?<bolditalic>(?=[^\s*]).+?(?<=\S))\*\*\*(?!\*)/,
    /\*\*(?<bold>(?=\S).+?(?<=\S))\*\*(?!\*)/,
    /(?<!\*)\*(?<italic>(?=[^\s*]).+?)(?<=[^\s*]|\*\*)\*(?!\*)/, // may end in bold: *a **b***
    /~~(?<strike>(?=\S).+?(?<=\S))~~/,
    /(?<!\w)__(?<underline>(?=\S).+?(?<=\S))__(?!\w)/,
    /==(?<highlight>(?=\S).+?(?<=\S))==/
].map((r) => r.source).join("|"), "u");

const DASH = /(?<!\S)--(?!\S)|(?<=\w)--(?=\w)/g;

/** `style` is what the surrounding markup already applies; callers leave it out. */
export function parseinline(txt: string, style: CvStyle = {}): CvSpan[] {
    const m = txt.match(MARKUP);
    if (!m?.groups) return txt ? [{ text: txt.replace(DASH, "–"), ...style }] : [];

    const { code, icon, bolditalic, bold, italic, strike, underline, highlight } = m.groups;
    let inner: CvSpan[] = [];

    if (code) inner = [parsecode(code, style)];
    else if (icon) inner = [{ text: "", ...style, icon }];
    else if (bolditalic) inner = parseinline(bolditalic, { ...style, bold: true, italic: true });
    else if (bold) inner = parseinline(bold, { ...style, bold: true });
    else if (italic) inner = parseinline(italic, { ...style, italic: true });
    else if (strike) inner = parseinline(strike, { ...style, strike: true });
    else if (underline) inner = parseinline(underline, { ...style, underline: true });
    else if (highlight) inner = parsehighlight(highlight, style);

    const start = m.index ?? 0;
    const before = txt.slice(0, start);
    const after = txt.slice(start + m[0].length);
    return [
        ...(before ? [{ text: before.replace(DASH, "–"), ...style }] : []),
        ...inner,
        ...parseinline(after, style)
    ];
}

/** `*txt*` inside the backticks means the same as *`txt`* around them. */
function parsecode(txt: string, style: CvStyle): CvSpan {
    const m = txt.match(/^(\*{1,3})([^\s*](?:.*[^\s*])?)\1$/);
    if (!m) return { text: txt, ...style, code: true };

    const stars = m[1].length;
    return {
        text: m[2],
        ...style,
        ...(stars !== 2 && { italic: true }),
        ...(stars >= 2 && { bold: true }),
        code: true
    };
}

/** The emoji picks the color and is not shown; without one the highlight is yellow. */
function parsehighlight(txt: string, style: CvStyle): CvSpan[] {
    const emoji = Object.keys(HIGHLIGHTS).find((e) => txt.startsWith(e));
    return emoji
        ? parseinline(txt.slice(emoji.length).trimStart(), { ...style, highlight: HIGHLIGHTS[emoji] })
        : parseinline(txt, { ...style, highlight: "yellow" });
}

/** The text without any styling or icons, for headings, labels and anywhere a plain string is needed. */
export function plaintext(spans: CvSpan[]): string {
    return spans.map((s) => s.text).join("");
}

/** A marker that was left in the text because it has no partner, a _single underscore_ pair, or an
    icon that isn't closed. */
export function leftover(spans: CvSpan[]): string | undefined {
    const txt = plaintext(spans.filter((s) => !s.code));
    return txt.match(/\*\*|~~|==|`|:ci-|(?<!\w)__|__(?!\w)|(?<!\w)_\S.*?_(?!\w)/)?.[0];
}
