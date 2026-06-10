# Design System

A tool for maintaining a canonical DESIGN.md file that conforms to the [@google/design.md](https://github.com/google-labs-code/design.md) specification, with automated generation of derived variants for different use cases.

## About

This project maintains a single source-of-truth DESIGN.md file in [src/DESIGN.md](src/DESIGN.md) and generates multiple pruned variants to the `dist/` directory. Each variant is tailored for specific development workflows by selectively removing markdown sections and frontmatter tokens from the canonical source.

The generated variants are disposable artifacts—only the source file in `src/` should be edited by hand. All changes are automatically validated against the DESIGN.md specification before being written to ensure consistency and correctness.

## Getting Started

### Prerequisites

- Node.js (v18 or later)
- npm

### Installation

```bash
npm install
```

### Quick Start

Validate the source file:

```bash
npm run lint
```

Generate all variants:

```bash
npm run generate
```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run lint` | Validate `src/DESIGN.md` against the DESIGN.md specification |
| `npm run generate` | Build all target variants (base and core) to `dist/` |
| `npm run generate:base` | Build only the base variant to `dist/base/` |
| `npm run generate:core` | Build only the core variant to `dist/core/` |
| `npm test` | Run lint validation and generate all variants |
| `npm run rules` | Extract specification rules to `designmd-rules.json` |

## Target Variants

This project generates two distinct variants from the canonical source:

### Base

The **base** variant provides a minimal brand color palette with reduced component definitions. It's optimized for:

- Applying brand colors to existing prototypes with minimal design changes
- Deviating from Salesforce components while maintaining brand consistency
- Rapid prototyping where a full design system would be excessive

The base variant omits most component definitions and detailed specifications, focusing on the core color palette and essential tokens.

### Core

The **core** variant is currently full-featured and includes all design tokens and component definitions from the source. This target allows for iterative refinement:

- Remove components that produce negative results during implementation
- Preserve all component definitions and rationale in the source
- Test design system subsets without losing work or documentation

As the design system evolves, the core variant can be pruned to remove underperforming components while keeping them documented in the canonical source for future reference.

## Using DESIGN.md in Your Project

After generating the target variants, you can integrate them into your project to provide design context to AI assistants and collaborators.

### Option 1: Reference in CLAUDE.md or AGENTS.md

Add a reference to your chosen variant in your project's `CLAUDE.md` or `AGENTS.md` file:

```markdown
# Project Instructions

## Design System

This project follows the design system defined in [DESIGN.md](path/to/dist/base/DESIGN.md).

When implementing UI components:

- Follow the color palette and token definitions in the frontmatter
- Adhere to spacing, typography, and component guidelines in the markdown sections
- Reference token values using the `{colors.token-name}` syntax shown in the file
```

### Option 2: Add to `.claude/rules` Directory

For projects using the `.claude` directory structure, copy your chosen variant into the rules folder:

```bash
# Copy the base variant
cp dist/base/DESIGN.md .claude/rules/DESIGN.md

# Or copy the core variant
cp dist/core/DESIGN.md .claude/rules/DESIGN.md
```

Files in `.claude/rules/` are automatically loaded as context, providing the design system specifications without additional configuration.

### Choosing a Variant

- Use **`dist/base/DESIGN.md`** for lightweight projects where you need brand consistency with minimal constraints
- Use **`dist/core/DESIGN.md`** for projects requiring comprehensive design system coverage

## How It Works

The generation system uses a config-driven architecture defined in [scripts/design.targets.json](scripts/design.targets.json):

### Architecture Overview

1. **Single Source of Truth**: All edits happen in [src/DESIGN.md](src/DESIGN.md)
2. **Dual Omission Axes**:
   - `omitSections` / `omitSubsections`: Remove markdown sections (## or ###) by heading name
   - `omitTokens`: Remove YAML frontmatter tokens by dotted path (e.g., `colors.accent-1`, `components.button-neutral`)
3. **Validation-Before-Write**: Generated output is linted before being written to disk. If lint errors are detected (e.g., broken token references), the build fails and the target is skipped
4. **Preserved Order**: The canonical section order defined by the spec is maintained—sections are only removed, never reordered

### Generation Process

```
src/DESIGN.md
      ↓
  (parse YAML frontmatter + markdown body)
      ↓
  (remove tokens via deleteIn)
      ↓
  (filter sections/subsections)
      ↓
  (validate with @google/design.md/linter)
      ↓
dist/{target}/DESIGN.md
```

Each target preserves the canonical `DESIGN.md` filename so downstream consumers don't need to special-case variant names.

## Contributing

### Understanding the Specification

DESIGN.md files follow a structured format with YAML frontmatter (tokens) and markdown sections (rationale). To understand the structure and constraints:

- **Spec Documentation**: [DESIGN.md Specification](https://github.com/google-labs-code/design.md/blob/main/docs/spec.md)
- **Real-World Examples**: [Awesome DESIGN.md](https://github.com/VoltAgent/awesome-design-md) — A curated collection of DESIGN.md files from popular companies for inspiration

### Workflow

1. **Edit Only the Source**: Make all changes to [src/DESIGN.md](src/DESIGN.md). Never edit files in `dist/`—they are generated artifacts.

2. **Validate Your Changes**: Run the linter to catch errors early:

   ```bash
   npm run lint
   ```

3. **Generate Variants**: Build the derived targets to test your changes:

   ```bash
   npm run generate
   ```

4. **Run Tests**: Before committing, ensure both lint validation and generation succeed:
   ```bash
   npm test
   ```

### Modifying Target Configurations

To change what's included in each variant, edit [scripts/design.targets.json](scripts/design.targets.json):

```jsonc
{
  "targets": {
    "base": {
      "omitTokens": ["colors.accent-1", "components.card"],
      "omitSections": ["Responsive Behavior"],
      "omitSubsections": ["Top Navigation"],
    },
  },
}
```

### Common Pitfalls

- **Broken References**: Removing a frontmatter token that's referenced elsewhere (e.g., `{colors.primary}`) will cause a `broken-ref` error. The build will fail rather than emit invalid output.
- **Section Order**: Sections must appear in the canonical order defined by the spec. Out-of-order sections trigger a `section-order` warning.
- **Section Aliases**: The spec recognizes aliases like "Layout & Spacing" ≡ "Layout". The generator normalizes these automatically.

## Project Structure

```
design-system/
├── src/
│   └── DESIGN.md              # Canonical source (edit this file)
├── dist/
│   ├── base/
│   │   └── DESIGN.md          # Generated base variant
│   └── core/
│       └── DESIGN.md          # Generated core variant
├── scripts/
│   ├── design.targets.json    # Target configuration
│   └── generate.mts           # Generator implementation
├── context/
│   └── file-gen.md            # Technical specification and architecture
├── package.json               # Scripts and dependencies
└── README.md                  # This file
```

## Resources

- [DESIGN.md Specification](https://github.com/google-labs-code/design.md/blob/main/docs/spec.md) — Official spec documentation
- [Awesome DESIGN.md](https://github.com/VoltAgent/awesome-design-md) — Real-world examples for inspiration
- [@google/design.md on npm](https://www.npmjs.com/package/@google/design.md) — The linter and tooling package
