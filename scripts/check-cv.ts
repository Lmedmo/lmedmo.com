// check:cv: parse every cv-*.md file and report anything that would render broken.
//
//   bun run check:cv            problems only
//   bun run check:cv --dump     also print the parsed data as JSON
//
// Loads the real app modules through Vite, so icons, topics and documents are checked against the
// same configs the pages use. It also checks that each icon used has its .svg in static/.

import { existsSync } from "node:fs";
import { argv, exit } from "node:process";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";

interface Icon { pack: string, key: string }
interface Group { label: string, istab: boolean, entries: unknown[] }
interface Doc { title: string, groups: Group[] }
interface CvModule {
    CV_DOCS: Doc[];
    checkcv(doc: Doc): { errors: string[], warnings: string[] };
    cvicon(key: string): Icon | undefined;
    cviconkeys(part: unknown): string[];
}

const root = fileURLToPath(new URL("..", import.meta.url));
const log = console.log;
console.log = () => {}; // the icon and topic configs log on load

const server = await createServer({ root, logLevel: "error", server: { middlewareMode: true, ws: false, watch: null } });
let failed = false;
try {
    const cv = await server.ssrLoadModule("/src/lib/data/cv/index.ts") as CvModule;
    for (const doc of cv.CV_DOCS) {
        const { errors, warnings } = cv.checkcv(doc);
        for (const key of cv.cviconkeys(doc)) {
            const icon = cv.cvicon(key);
            if (icon && !existsSync(`${root}/static/${icon.pack}/${icon.key}.svg`)) errors.push(`icon "${key}" has no .svg file`);
        }
        const entries = doc.groups.reduce((n, g) => n + g.entries.length, 0);
        const tabs = doc.groups.filter((g) => g.istab).length;
        log(`${errors.length ? "✖" : "✔"} ${doc.title}: ${entries} entries, ${tabs} tabs`);
        for (const e of errors) log(`    error    ${e}`);
        for (const w of warnings) log(`    warning  ${w}`);
        if (errors.length) failed = true;
    }
    if (argv.includes("--dump")) log(JSON.stringify(cv.CV_DOCS, null, 2));
} finally {
    await server.close();
}
exit(failed ? 1 : 0);
