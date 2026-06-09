import { readFile, writeFile, mkdir } from "node:fs/promises";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { parseDocument } from "yaml";
import { lint } from "@google/design.md/linter";

type Target = {
  omitTokens?: string[];
  omitSections?: string[];
  omitSubsections?: string[];
};
type Config = { source: string; outDir: string; targets: Record<string, Target> };

// Section name aliases the spec treats as equivalent; normalized before matching.
const ALIASES: Record<string, string> = {
  "brand & style": "overview",
  "layout & spacing": "layout",
  elevation: "elevation & depth",
};
const norm = (s: string) => ALIASES[s.trim().toLowerCase()] ?? s.trim().toLowerCase();

const FENCE = /^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/;
// Captures the heading level (## or ###) and its text. Deeper headings (####)
// and atx text never match, so they stay as body content.
const HEADING = /^(##|###)\s+(.*\S)\s*$/;

function build(raw: string, t: Target): string {
  const fm = FENCE.exec(raw);
  if (!fm) throw new Error("No YAML front matter in source");
  const [, yamlText, body] = fm;

  // Tokens: parseDocument (not js-yaml) so comments and quote style survive.
  const doc = parseDocument(yamlText);
  for (const path of t.omitTokens ?? []) doc.deleteIn(path.split("."));

  const omitH2 = new Set((t.omitSections ?? []).map(norm));
  const omitH3 = new Set((t.omitSubsections ?? []).map(norm));

  let skipSection = false; // inside an omitted ## section
  let skipSubsection = false; // inside an omitted ### subsection
  const trimmed = body
    .split(/\r?\n/)
    .filter((line) => {
      const m = HEADING.exec(line);
      if (m) {
        const [, level, name] = m;
        if (level === "##") {
          skipSection = omitH2.has(norm(name));
          skipSubsection = false; // a new section resets subsection state
        } else if (!skipSection) {
          // ### inside a kept section toggles subsection skipping
          skipSubsection = omitH3.has(norm(name));
        }
      }
      return !skipSection && !skipSubsection;
    })
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  return `---\n${doc.toString().trimEnd()}\n---\n\n${trimmed}\n`;
}

const { values } = parseArgs({
  options: {
    config: { type: "string", default: "scripts/design.targets.json" },
    target: { type: "string" }, // optional: build a single target
  },
});

const cfg: Config = JSON.parse(await readFile(values.config!, "utf8"));
const raw = await readFile(cfg.source, "utf8");
const names = values.target ? [values.target] : Object.keys(cfg.targets);

let failed = false;
for (const name of names) {
  const t = cfg.targets[name];
  if (!t) throw new Error(`Unknown target: ${name}`);

  const output = build(raw, t);
  const report = lint(output);

  for (const f of report.findings)
    console.error(`  [${name}] [${f.severity}] ${f.path ?? "-"}: ${f.message}`);

  if (report.summary.errors > 0) {
    console.error(`✗ ${name}: ${report.summary.errors} error(s) — skipped`);
    failed = true;
    continue;
  }

  const dir = join(cfg.outDir, name);
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, "DESIGN.md"), output, "utf8");
  console.log(`✓ ${join(dir, "DESIGN.md")}  (warnings: ${report.summary.warnings})`);
}

process.exit(failed ? 1 : 0);
