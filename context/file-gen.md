# DESIGN.md Target Generator — Agent Handoff

## Goal

We maintain a single canonical `DESIGN.md` (the superset) that conforms to the
[`@google/design.md`](https://github.com/google-labs-code/design.md) spec. We need a
build step that derives **multiple pruned variants** from that one source by removing
specific markdown sections and/or frontmatter tokens, emitting each variant to `dist/`.

Initial targets:

- **`base`** — full-featured variant (minor trims).
- **`core`** — leaner variant (more sections/tokens removed).

Both are *derived from* the single source by subtraction. The source is the only file
edited by hand; everything in `dist/` is generated and disposable.

## Environment

- Devcontainer: Node + TypeScript on Docker. **No rebuild required** — this is file
  transformation plus the linter, all of which the existing container handles.
- `@google/design.md` already installed (linter works at the CLI).
- New runtime deps to add: `yaml` (frontmatter editing) and `tsx` (TS script runner).
  `tsx` is optional — drop it and use a `.mjs` script + `node` if preferred.

## Source format & spec constraints (the rules the generator must respect)

A `DESIGN.md` has two layers: **YAML front matter** (machine-readable tokens) and a
**markdown body** of `##` sections (human-readable rationale). Constraints that drive
the design:

- **Sections are omittable, but order is fixed.** The spec defines a canonical section
  order (Overview → Colors → Typography → Layout → Elevation & Depth → Shapes →
  Components → Do's and Don'ts). Present sections must stay in that order. Since we only
  ever *remove* sections, order is preserved for free. Out-of-order sections trip the
  `section-order` warning.
- **`broken-ref` is an error.** Token references like `{colors.neutral-100}` that don't
  resolve fail the linter. Our source is reference-dense (every `on-*` color and every
  component points at other tokens), so **removing a frontmatter token can cascade into
  ref errors.** Removing a markdown section never can.
- **Removing a component is ref-safe but may orphan colors** → `orphaned-tokens`
  (warning, not error). Components are referenced by nothing else, so deleting one only
  risks leaving a color unused.
- **Section aliases exist** (e.g. "Layout & Spacing" ≡ "Layout", "Elevation" ≡
  "Elevation & Depth", "Brand & Style" ≡ "Overview"). The matcher normalizes these.

## Strategy / architecture

Single engine, config-driven, validate-before-write:

1. Split source into `frontmatter` + `body` on the `---` fences.
2. **Tokens:** parse frontmatter with `yaml`'s `parseDocument` and `deleteIn(path)` per
   omit entry. (`parseDocument`, not `js-yaml`, so inline comments and quote style
   survive the round-trip — e.g. the `overlay-scrim` opacity comment.)
3. **Sections:** walk body lines, drop everything under an omitted `##` heading until the
   next heading. Order untouched.
4. **Reassemble** and run the generated string through the programmatic linter.
5. **Gate the write on `summary.errors === 0`.** This turns "I removed a load-bearing
   token" from a silent footgun into a build failure, so `dist/` never contains a file
   that fails the lint step.

Two independent omission axes per target: `omitSections` (by heading name) and
`omitTokens` (by dotted path — `colors.accent-1`, `components.button-neutral`, or a whole
group like `components`).

## Key decisions

| Decision | Rationale |
| --- | --- |
| Stay in current container | Pure file transform + existing linter; rebuild adds nothing. |
| `yaml` `parseDocument`/`deleteIn` over `gray-matter`/`js-yaml` | Preserves comments and quoting on round-trip; nested component deletion is one call. |
| Two omission axes (sections vs tokens) | Avoids the `colors` group vs `Colors` section ambiguity; explicit and unambiguous. |
| Validate generated output, gate write on errors | `broken-ref` is the only real footgun; failing the build is safer than emitting a broken artifact. |
| Config file keyed by target, not CLI flags | Per-target lists are durable config, not invocation-time args. CLI `--target` selects a subset. |
| Output to `dist/<target>/DESIGN.md` | Each variant keeps the canonical `DESIGN.md` filename, so downstream consumers/skills don't special-case names. |

## Reference implementation

### `design.targets.json`

```jsonc
{
  "source": "DESIGN.md",
  "outDir": "dist",
  "targets": {
    "base": {
      // EXAMPLE — replace with the real base trims
      "omitSections": ["Responsive Behavior"],
      "omitTokens": []
    },
    "core": {
      // EXAMPLE — replace with the real core trims
      "omitSections": ["Responsive Behavior", "Do's and Don'ts", "Elevation & Depth"],
      "omitTokens": ["colors.accent-1", "colors.accent-2", "colors.accent-3", "components.badge-warn"]
    }
  }
}
```

### `scripts/generate.ts`

```ts
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { parseDocument } from "yaml";
import { lint } from "@google/design.md/linter";

type Target = { omitSections?: string[]; omitTokens?: string[] };
type Config = { source: string; outDir: string; targets: Record<string, Target> };

const ALIASES: Record<string, string> = {
  "brand & style": "overview",
  "layout & spacing": "layout",
  "elevation": "elevation & depth",
};
const norm = (s: string) => ALIASES[s.trim().toLowerCase()] ?? s.trim().toLowerCase();
const FENCE = /^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/;

function build(raw: string, t: Target): string {
  const fm = FENCE.exec(raw);
  if (!fm) throw new Error("No YAML front matter in source");
  const [, yamlText, body] = fm;

  const doc = parseDocument(yamlText);
  for (const path of t.omitTokens ?? []) doc.deleteIn(path.split("."));

  const omit = new Set((t.omitSections ?? []).map(norm));
  let skip = false;
  const trimmed = body
    .split(/\r?\n/)
    .filter((line) => {
      const m = /^##\s+(.*\S)\s*$/.exec(line);
      if (m) skip = omit.has(norm(m[1]));
      return !skip;
    })
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trimEnd() + "\n";

  return `---\n${doc.toString().trimEnd()}\n---\n\n${trimmed}`;
}

const { values } = parseArgs({
  options: {
    config: { type: "string", default: "design.targets.json" },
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
```

### `package.json`

```jsonc
{
  "scripts": {
    "generate": "tsx scripts/generate.ts",
    "generate:base": "tsx scripts/generate.ts --target base",
    "generate:core": "tsx scripts/generate.ts --target core"
  },
  "devDependencies": {
    "tsx": "^4",
    "yaml": "^2"
  }
}
```

## Usage

```bash
npm run generate            # build every target in the config
npm run generate:core       # build one target
npm run generate -- --config design.targets.json --target base
```

Exit code is `1` if any target produced lint errors (and that target is skipped), so it
slots into CI as-is.

## Open items / next steps

- **Fill in the real `base`/`core` omission lists.** The config values above are
  placeholders.
- **Decide strict vs. lenient gate.** Currently fails only on `errors`. To forbid
  warnings too (e.g. ban orphaned tokens in shipped artifacts), change the gate to
  `report.summary.errors > 0 || report.summary.warnings > 0`.
- **Confirm the linter import path** (`@google/design.md/linter`) against the installed
  version; if it differs, fall back to shelling out `npx @google/design.md lint -` over
  stdin and parsing the JSON.
- **Output layout** is `dist/<target>/DESIGN.md`. If consumers expect flat files, switch
  to `dist/DESIGN.<target>.md`.
- **Optional:** add a `diff` step (`@google/design.md diff DESIGN.md dist/<t>/DESIGN.md`)
  to report exactly what each target dropped, for PR review.
- **Optional:** validate the config itself (unknown target keys, unknown section names
  that match nothing in the source) and warn — a typo'd `omitSection` currently no-ops
  silently.
