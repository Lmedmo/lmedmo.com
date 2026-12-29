// ship: bump the app version, commit everything as "vX.Y.Z → message", and push.
//
//   bun run ship
//
// 1. Asks whether this is a major update, minor update, or patch
// 2. Asks for a short description of the update
// 3. Writes the new version to package.json
// 4. Commits all changes (plus the version bump) as "vX.Y.Z → <description>"
// 5. Pushes the current branch (sets the upstream on the first push)
//
// The .githooks/pre-push hook warns about pushes that skip this command; this script
// sets LMEDMO_SHIP=1 on its own push so the hook lets it through.

import { spawnSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { createInterface } from "node:readline";
import { stdin, stdout, exit } from "node:process";

type BumpType = "major" | "minor" | "patch";

const PKG_PATH = new URL("../package.json", import.meta.url);

//~ Helpers ------------------------------------------------------------------------- */
function git(args: string[], opts: { env?: Record<string, string>, quiet?: boolean } = {}) {
    const res = spawnSync("git", args, {
        encoding: "utf8",
        stdio: opts.quiet ? "pipe" : ["inherit", "inherit", "inherit"],
        env: { ...process.env, ...opts.env },
    });
    return { ok: res.status === 0, out: (res.stdout ?? "").trim(), err: (res.stderr ?? "").trim() };
}

function fail(msg: string): never {
    console.error(`\n✖ ${msg}`);
    exit(1);
}

function bump(version: string, type: BumpType): string {
    const m = version.match(/^(\d+)\.(\d+)\.(\d+)/);
    if (!m) fail(`package.json version "${version}" is not in X.Y.Z form.`);
    let [major, minor, patch] = [Number(m[1]), Number(m[2]), Number(m[3])];
    if (type === "major") { major++; minor = 0; patch = 0; }
    else if (type === "minor") { minor++; patch = 0; }
    else { patch++; }
    return `${major}.${minor}.${patch}`;
}

//~ Preflight ----------------------------------------------------------------------- */
const branch = git(["symbolic-ref", "--short", "HEAD"], { quiet: true });
if (!branch.ok) fail("Not on a branch (detached HEAD). Check out a branch first.");

const upstream = git(["rev-parse", "--abbrev-ref", "--symbolic-full-name", "@{u}"], { quiet: true });
const dirty = git(["status", "--porcelain"], { quiet: true }).out !== "";
const unpushed = upstream.ok
    ? Number(git(["rev-list", "--count", "@{u}..HEAD"], { quiet: true }).out || "0")
    : 1; // no upstream yet: the whole branch is new to the remote

if (!dirty && unpushed === 0) {
    console.log("Nothing to ship: no uncommitted changes and no unpushed commits.");
    exit(0);
}

const pkgtxt = readFileSync(PKG_PATH, "utf8");
const current: string = JSON.parse(pkgtxt).version;
if (!current) fail("package.json has no \"version\" field.");

const options: Record<BumpType, string> = {
    major: bump(current, "major"),
    minor: bump(current, "minor"),
    patch: bump(current, "patch"),
};

//~ Prompts ------------------------------------------------------------------------- */
console.log(`\nBranch: ${branch.out}${upstream.ok ? ` → ${upstream.out}` : " (first push)"}`);
if (dirty) console.log("Uncommitted changes will be included in the version commit:");
if (dirty) git(["status", "--short"]);
if (unpushed > 0 && upstream.ok) console.log(`Unpushed commits: ${unpushed}`);

console.log(`\nCurrent version: ${current}`);
console.log(`  1) Major update  → ${options.major}`);
console.log(`  2) Minor update  → ${options.minor}`);
console.log(`  3) Patch         → ${options.patch}`);

// Lines are read through readline's async iterator, which buffers input, so answers typed (or piped)
// ahead of a prompt are not lost; end of input (Ctrl-D) cancels instead of hanging.
const rl = createInterface({ input: stdin, terminal: false });
const lines = rl[Symbol.asyncIterator]();
async function ask(prompt: string): Promise<string> {
    stdout.write(prompt);
    const { value, done } = await lines.next();
    if (done) { rl.close(); console.log("\nCancelled."); exit(0); }
    return String(value).trim();
}

const choices: Record<string, BumpType> = {
    "1": "major", "major": "major",
    "2": "minor", "minor": "minor",
    "3": "patch", "patch": "patch",
};

let type: BumpType | undefined;
while (!type) {
    const ans = (await ask("\nUpdate type [1-3]: ")).toLowerCase();
    if (ans === "" || ans === "q") { rl.close(); console.log("Cancelled."); exit(0); }
    type = choices[ans];
    if (!type) console.log("Enter 1, 2 or 3 (or q to cancel).");
}

let message = "";
while (!message) {
    message = await ask("Message: ");
    if (!message) console.log("A message is required (it follows the version in the commit).");
}
rl.close();

const next = options[type];
const subject = `v${next} → ${message}`;

//~ Bump, commit, push -------------------------------------------------------------- */
// Replace only the version value so package.json keeps its tabs and key order
const updated = pkgtxt.replace(/("version"\s*:\s*")[^"]*(")/, `$1${next}$2`);
if (updated === pkgtxt) fail("Could not find the version field to update in package.json.");
writeFileSync(PKG_PATH, updated);

if (!git(["add", "-A"]).ok) fail("git add failed.");
if (!git(["commit", "-m", subject]).ok) {
    // Leave the tree as it was if the commit is rejected (hook failure, etc.)
    writeFileSync(PKG_PATH, pkgtxt);
    git(["add", "package.json"], { quiet: true });
    fail("Commit failed; package.json was restored. Nothing was pushed.");
}

const pushargs = upstream.ok ? ["push"] : ["push", "-u", "origin", branch.out];
if (!git(pushargs, { env: { LMEDMO_SHIP: "1" } }).ok) {
    fail(`Committed "${subject}" but the push failed. Fix the problem, then run: git push`);
}

console.log(`\n✔ Shipped ${subject}`);
