---
name: Telarus
version: Base

colors:
  neutral-100: "#FFFFFF"
  neutral-95: "#F3F3F3"
  neutral-80: "#C9C9C9"
  neutral-70: "#AEAEAE"
  neutral-65: "#A0A0A0"
  neutral-60: "#939393"
  neutral-50: "#747474"
  neutral-40: "#5C5C5C"
  neutral-30: "#444444"
  neutral-20: "#242424"
  neutral-10: "#181818"

  primary: "#2157D6"
  primary-dark: "#163B92"
  primary-light: "#A1BCF4"
  primary-lighter: "#DDE6FC"
  primary-lightest: "#F3F6FF"
  on-primary: "{colors.neutral-100}"

  secondary: "#0D2459"
  on-secondary: "{colors.neutral-100}"

  tertiary: "#FBC057"
  on-tertiary: "{colors.secondary}"

  accent-1: "#EB33F7"
  on-accent-1: "{colors.secondary}"

  accent-2: "#59BD8A"
  on-accent-2: "{colors.secondary}"

  accent-3: "#73CAF4"
  on-accent-3: "{colors.secondary}"

  success: "#036B69"
  success-light: "#023C3A"
  on-success: "{colors.neutral-100}"

  warn: "#FBB53C"
  on-warn: "{colors.neutral-10}"

  error: "#8A0041"
  on-error: "{colors.neutral-100}"

  info: "#0B5CAB"

  canvas: "{colors.neutral-100}"
  surface-1: "{colors.neutral-100}"
  surface-2: "{colors.neutral-95}"
  on-surface: "{colors.neutral-10}"

  border: "{colors.neutral-80}"
  border-strong: "{colors.neutral-50}"

  overlay-scrim: "{colors.neutral-30}" # 10% opacity for modals and overlays

typography:
  display-xl:
    fontFamily: "'peridot-pe-variable', arial, 'Helvetica Neue', sans-serif"
    fontWeight: 700
    fontSize: 36px
    lineHeight: 50px
  display-lg:
    fontFamily: "'peridot-pe-variable', arial, 'Helvetica Neue', sans-serif"
    fontWeight: 700
    fontSize: 28px
    lineHeight: 36px
  display-md:
    fontFamily: "'peridot-pe-variable', arial, 'Helvetica Neue', sans-serif"
    fontWeight: 700
    fontSize: 24px
    lineHeight: 32px
  display-sm:
    fontFamily: "'peridot-pe-variable', arial, 'Helvetica Neue', sans-serif"
    fontWeight: 700
    fontSize: 20px
    lineHeight: 30px
  page-title:
    fontFamily: "'peridot-pe-variable', arial, 'Helvetica Neue', sans-serif"
    fontWeight: 700
    fontSize: 18px
    lineHeight: 28px
  section-title:
    fontFamily: "'peridot-pe-variable', arial, 'Helvetica Neue', sans-serif"
    fontWeight: 400
    fontSize: 16px
    lineHeight: 24px
  section-title-bold:
    fontWeight: 700
  section-subtitle:
    fontFamily: "'peridot-pe-variable', arial, 'Helvetica Neue', sans-serif"
    fontWeight: 400
    fontSize: 14px
    lineHeight: 21px
  section-subtitle-bold:
    fontWeight: 700
  body:
    fontFamily: "'peridot-pe-variable', arial, 'Helvetica Neue', sans-serif"
    fontWeight: 400
    fontSize: 13px
    lineHeight: 20px
  body-bold:
    fontWeight: 700
  body-italic:
    fontStyle: italic
  label:
    fontFamily: "'peridot-pe-variable', arial, 'Helvetica Neue', sans-serif"
    fontWeight: 400
    fontSize: 12px
    lineHeight: 18px
    color: "{colors.neutral-40}"
  label-bold:
    fontWeight: 700
  footnote:
    fontFamily: "'peridot-pe-variable', arial, 'Helvetica Neue', sans-serif"
    fontWeight: 400
    fontSize: 11px
    lineHeight: 16px
    color: "{colors.neutral-40}"
  footnote-italic:
    fontStyle: italic
  footnote-bold:
    fontWeight: 700

rounded:
  none: 0px
  sm: 4px
  full: 9999px

spacing:
  none: 0px
  xxxs: 2px
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 28px
  xxl: 32px
  xxxl: 48px
  gutter: 16px

components:
  button-brand:
    padding: "{spacing.sm}"
    textColor: "{colors.neutral-100}"
    backgroundColor: "{colors.primary}"
    rounded: "{rounded.sm}"
    typography: "{typography.body}"
  button-brand-hover:
    backgroundColor: "{colors.primary-dark}"
  button-brand-outline:
    padding: 0px "{spacing.sm}"
    textColor: "{colors.primary}"
    backgroundColor: "{colors.neutral-100}"
    rounded: "{rounded.sm}"
    typography: "{typography.body}"
  button-brand-outline-hover:
    backgroundColor: "{colors.neutral-95}"
    textColor: "{colors.primary-dark}"
  button-neutral:
    padding: 0px "{spacing.sm}"
    textColor: "{colors.primary}"
    backgroundColor: "{colors.neutral-100}"
    rounded: "{rounded.sm}"
    typography: "{typography.body}"
  button-neutral-hover:
    textColor: "{colors.primary-dark}"
    backgroundColor: "{colors.neutral-95}"
  icon-action:
    size: 16px
    textColor: "{colors.neutral-40}"
---

## Overview

A design system for Telarus, a B2B software platform, that emphasizes clarity, usability, and a touch of elegance. The design language extends the Salesforce Lightning Design System and is rooted in modern professionalism with a focus on high-contrast colors, clean typography, and a structured layout that guides users through complex information with ease.

## Colors

The palette is built off company branding guidelines, with a focus on clean minimalistic neutral tones. The primary color is a bold cobalt blue utilized for CTAs and interactive elements with high focus, while the secondary is a deep navy utilized for subtle background containers when a secondary area of focus is needed and should not compete with primary CTA. The tertiary color is a warm, inviting yellow that serves as a contrast for elements that are placed on surfaces that use the secondary color. The primary blue serves as the sole driver for interaction and should be reserved to key elements to draw the users attention. There is a scale of neutral tones are warm and soft, providing a comfortable backdrop for content.

### Guidelines

- **Primary (`{colors.primary}`: #2157D6):** Reserved for CTAs and elements that should be highlighted for high focus.
- **Secondary (`{colors.secondary}`: #0D2459):** Deep navy used as background colors for surfaces to create contrast, and should be used sparingly.
- **Tertiary (`{colors.tertiary}`: #FBC057):** Warm yellow used for elements that sit on top of the secondary surfaces to create a strong contrast and draw attention.
- **Neutral:** Warm tones of grayscales use for backgrounds, borders, and text. The neutral palette is designed to be soft and approachable, with a range of shades that provide depth without harshness.
- **Accent Colors:** A trio of vibrant hues (magenta, mint, and sky blue) are reserved for specific use cases such as status indicators, tags, and highlights. These colors should be used sparingly to maintain their impact.
- **Semantic Colors:** A set of colors for success, warning, error, and informational states that are distinct yet harmonious with the overall palette.
- **Accessibility:** All colors are chosen to meet WCAG AA standards for contrast, ensuring that the design is inclusive and accessible to all users.

### Surface

- **Pure White (`{colors.canvas}`: #FFFFFF)** : The dominant canvas. This is also same color used for the primary surface `{colors.surface-1}` for utility cards, containers, data tables, and the global nav.
- **Concrete (`{colors.surface-2}`: #F3F3F3)** : Used for secondary surfaces such as dividers, the headers and footers of panels, data tables, and containers, and to break up long scrolls of white.

### Borders

- **Silver (`{colors.border}`: #C9C9C9)** : The default border color for cards, containers, and dividers. It provides a subtle separation without being visually heavy.
- **Graphite (`{colors.border-strong}`: #747474)** : A stronger border used for elements that require more visual emphasis, such as the neutral button and form inputs.

### Text

- **Ink (`{colors.neutral-10}`: #181818)** : The default text color for primary content, providing high contrast against the light surfaces, unless the on-{token} color is specified for a particular surface.
- **Muted Ink (`{colors.neutral-40}`: #5C5C5C)** : Used for secondary text such as footnotes to create a clear visual hierarchy while maintaining readability.
- **Link (`{colors.info}`: #0B5CAB)** : Used for hyperlinks and interactive text elements to create a clear visual indication of interactivity while maintaining harmony with the primary color palette.

## Typography

### Font Family

The typography strategy leverages one distinct **Peridot PE Variable** for both the narrative and technical data. The variable font allows for a wide range of weights while maintaining a cohesive visual identity. The type system is structured to create a clear hierarchy flowing from Page, Section, to main content body to guide users through content with ease.

System font fallbacks are provided for Windows and MacOS plus a base sans serif, it includes `Arial, "Helvetica Neue", sans-serif`.

### Hierarchy

- **H1 thru H4:** For large headings and titles, Peridot PE Variable at weights 700 and sizes ranging from 36px to 20px that are utilized when the design requires a format outside the typical hiearchy (Rare).
- **Page Title:** Used for top-level page titles to establish a strong presence without overwhelming the user.
- **Section Title:** Used for section headings to create a clear separation between different content areas.
- **Section Subtitle:** Used in conjunction with section headings to provide additional context such as instruction or descriptions of the section.
- **Body:** The workhorse of the type system, used for all main content and copy. It is designed for optimal readability at smaller sizes.
- **Labels:** Used for form labels, input fields, and other UI elements that require concise text. The color is set to a mid-tone neutral to ensure it is legible without competing with primary content.
- **Footnote:** Used for supplementary information, disclaimers, or less critical content. The color is a lighter neutral to visually differentiate it from the main body text while still maintaining readability.

### Iconography

- **`icon-action`**: A set of 16x16 glyph icons that identify labels and actions. The default implementation is a monochromatic line icon in `{colors.neutral-40}` to create a subtle, low-contrast element that does not compete with the primary product tabs for attention. These icons are used for small, inline actions such as search, edit, delete, or more options and can be placed as a prefix or suffix for buttons, inputs, and badges. When used in buttons and badges the icons must match the text color of the component, and when used in inputs the icons must be `{colors.neutral-40}` to create a subtle, low-contrast element that does not compete with the primary product tabs for attention.

- **`icon-standard`**: Is a 32x32 rounded rectangle, 4px `{spacing.xxs}` padding, with glyph icon centered vertically and horizontal in the left over space. They are used for larger, standalone icons that represent the object entities used within the system as defined by Salesforce. For instance an opportunity is represented by a crown icon. The default implementation is a monochromatic filled icon in `{colors.on-primary}` on a `{colors.primary}` background with `{rounded.sm}` 4px radius to create a strong visual presence and clear contrast, however, salesforce uses an array of colors for background rectangle need to be WCAG accessible for a white icon. These icons are typically used in container headers or cards to visually relate the object referenced within the contents of the container.

## Layout & Spacing

The layout follows a **Fluid Grid** model for mobile devices and a max width of 1400px on desktop. The 1400px max width allows for generous side gutters on desktop while ensuring content remains comfortably readable.

### Spacing System

The spacing system is based on a consistent 4px increment scale, with a base unit of 16px. This allows for a harmonious rhythm across the design, with clear guidelines for padding, margins, and gaps between elements. The spacing tokens are designed to be flexible and adaptable, providing a range of options for different use cases while maintaining a cohesive visual language.

- **Base unit**: 16px.
- **Tokens (front matter)**: `{spacing.xxxs}` (2px) · `{spacing.xxs}` (4px) · `{spacing.xs}` (8px) · `{spacing.sm}` (12px) · `{spacing.md}` (16px) · `{spacing.lg}` (24px) · `{spacing.xl}` (32px) · `{spacing.xxl}` (48px).
- Section interior padding: `{spacing.xxl}` (16px) on block sections.
- Card & Container interior padding: `{spacing.sm}` (12px) on cards and containers.
- Form input padding: 6px vertical · `{spacing.sm}` (12px) horizontal.
- Button padding: `{spacing.md}` (16px) horizontal for buttons, while the vertical height is determined by the fonts line-height.
- Universal rhythm constant: `{spacing.lg}` (28px) — the vertical gap between major content sections.

### Grid & Container

The grid system is based on a 12-column system with gutters of `{spacing.gutter}` (16px). Each section is intended to be a self-contained row within the grid, with content blocks that can span multiple columns as needed. As such the 12-column grid can be divided into multiple layouts depending on the content needs. The row follows a flex-box model with the content blocks as flex items that can grow and shrink to fill the available space. The grid is designed to be flexible and adaptable, allowing for a variety of content arrangements while maintaining a consistent structure across the site and will wrap to a single column on mobile devices.

- **12-column section** — A single column that spans the entire width of the content area, used for full-width sections such as hero banners, data tables, or any content that benefits from maximum horizontal space.
- **8/4 split** — A common layout for pages with a primary content area and a secondary sidebar. The primary content takes up 8 columns, while the sidebar occupies 4 columns. This is ideal for blog posts, documentation pages, or any layout where the main content needs to be emphasized while still providing space for related links or additional information in the sidebar (this can be reversed to a 4/8 split).
- **6/6 split** — A balanced layout for pages that require equal emphasis on two content areas, such as a comparison page or a dual-feature showcase.
- **4/4/4 split** — A three-column layout that allows for multiple content blocks to be displayed side by side, such as a feature highlights, data metric cards, or a team member showcase
- **3/3/3/3 split** — A four-column layout for displaying a larger number of content blocks in a compact space, such as a services overview, a portfolio gallery, or a set of testimonials.
- **2/8/2 split** — A layout that emphasizes a central content area while providing narrow side columns for navigation, forms, or supplementary information.

### Whitespace Philosophy

Layouts are relatively tight, with a focus on efficient use of space while still allowing for breathing room around content. Whitespace is used strategically to create a sense of order and hierarchy, with larger gaps `{spacing.lg}` (28px) reserved for major content sections and creating separation, while smaller gaps `{spacing.md}` (16px) used for grouping related elements together.

## Elevation & Depth

The system is shadow-light by design — using a border-based approach to container most elements in a flat design. Shadow is reserved for elements on top of the surface like cards and modals. This makes the rare actual shadow (e.g., a floating template card hovering over the canvas) feel like an exception worth noticing.

| Level | Treatment | Use |
| --- | --- | --- |
| 0 (flat) | 1px `{colors.hairline}` border on `{colors.canvas}` | section containers, panels, datatables, etc. |
| 1 (elevation) | Subtle drop shadow approx 0px 2px 2px 0px rgba(0, 0, 0, 0.1) | Floating cards, dropdown menus, popovers (toast) |
| 2 (elevation change) | Emphasis drop shadow 0px 4px 4px 0px rgba(0, 0, 0, 0.16) | Layered onto the level-1 elevation to show change is emphasis, for instance a selectable card container transistion from layer-1 to layer-2 |
| 3 (modal) | Stronger shadow of 0px -1px 3px 0px rgba(24, 24, 24, 0.01), 0 1px 2px -5px rgba(24, 24, 24, 0.04), 0 2px 5px -5px rgba(24, 24, 24, 0.04), 0 4px 12px -5px rgba(24, 24, 24, 0.03), 0 12px 15px -5px rgba(24, 24, 24, 0.06) + `{colors.overlay-scrim}` behind | Video / image lightbox overlays |

## Shapes

The shape language is defined by **Architectural Sharpness**. All interactive elements, containers, and inputs utilize a minimal **4px corner radius**. This provides just enough softness to feel modern while maintaining a rigid, engineered aesthetic. The only exception is the chips, which are fully rounded to create a distinct visual difference, appearing as "attributes" attached to the content.

### Border Radius Scale

| Token | Value | Use |
| --- | --- | --- |
| `{rounded.none}` | 0px | Full-width containers (no corner rounding) |
| `{rounded.sm}` | 4px | All interactive elements; cards, buttons, containers, and inputs |
| `{rounded.full}` | 9999px / 50% | Circular chips for attaching descriptive attribute or data points to content |

## Components

### Buttons

The button padding is designed to create a comfortable clickable area while maintaining a compact appearance. The horizontal padding is set to `{spacing.md}` (16px) to provide enough space for the text and any optional icons, while the vertical height is determined by the line-height of the body typography (20px) to ensure proper alignment and readability. The icons can be added to the left or right of the text with a gap of 8px `{spacing.xxs}`. The icons must 16x16 pixels so they vertically aligned with the text and do NOT add to the vertical spacing which is determined by text the line-height set in `{typography.body}` style.

- **Primary Button (`button-brand`)**: Used for primary actions that require high emphasis. It features a solid background of the primary color with white text, and a hover state that darkens the background to provide clear feedback.
- **Primary Outline Button (`button-brand-outline`)**: Used for secondary actions that still require emphasis but are not the main call to action. It has a white background with a primary color border and text, with a hover state that adds a subtle background color and darkens the text and border for feedback.
- **Neutral Button (`button-neutral`)**: Used for all other interactions that do not require emphasis, such as tertiary action in a list item. It has a white background with primary color text and a strong border `{colors.border-strong}`, and a hover state that darkens the text and adds a subtle background color for feedback.

## Do's and Don'ts

### Do

- Reserve `{colors.primary}` for genuine primary CTAs and selected states (e.g., `pricing-tab-selected`). Don't use it as a decorative accent.
- Keep type in **Peridot PE Variable** at variable weights — pick from 300, 400, 600, 700 to express hierarchy. Avoid intermediate weights outside this set.
- Keep the page at **white canvas** with a single layer of subtle border (`{colors.border}`) to define sections and containers. Avoid using background colors on the page or section level.
- Pair `button-brand` and `button-brand-outline` in `container-footers` whenever a section needs both a primary action and secondary action.
- Use the `button-neutral` for all other interactions.

### Don't

- Don't introduce a second accent color; every "click me" signal is `{colors.primary}`.
- Don't add shadows to buttons, or text — shadow is reserved for elements on top of the surface like cards and modals.
- Don't use gradients as decorative backgrounds, this is SaaS product for professionals.
- Don't introduce unnecessary animations for UI elements.
- Don't set body copy at weight 500 — Body is always 400; strong inline is 600; display is 700.
- Don't mix radii grammars — use `{rounded.sm}` for all elements and containers. The only exception is chips which are `{rounded.full}` to create a distinct visual difference, appearing as "attributes" attached to the content.
