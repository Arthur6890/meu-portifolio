---
name: Arthur Ramos
description: The career as a shipping log; graphite ground, one hot-pink action colour, one lane colour per job.
colors:
  graphite: "#15171a"
  graphite-surface: "#1e2125"
  hairline: "#2e3238"
  bone-ink: "#eceae4"
  ash-mute: "#9a9890"
  signal-pink: "#ff4f9a"
  lane-cit: "#ff4f9a"
  lane-qive: "#6ea8fe"
  lane-flash: "#5fd4a0"
  lane-uwa: "#f2c94c"
  lane-ufmg: "#c792ea"
typography:
  display:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(3.25rem, 6vw, 5.25rem)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.005em"
    fontVariation: "'wdth' 70"
  display-contact:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(3rem, 11vw, 9rem)"
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 75"
  headline:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.9rem, 4vw, 2.75rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.6rem, 3vw, 2.2rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  figure:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.35rem, 2.2vw, 1.9rem)"
    fontWeight: 800
    lineHeight: 1.1
    fontVariation: "'wdth' 72"
  lede:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.1rem, 1.5vw, 1.25rem)"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "0.9rem"
    fontWeight: 600
    lineHeight: 1.4
rounded:
  none: "0"
  dot: "50%"
spacing:
  page: "clamp(1.25rem, 5vw, 4rem)"
  measure: "38rem"
  gap-sm: "0.75rem"
  gap-md: "1rem"
  gap-lg: "2.5rem"
  section: "clamp(5rem, 14vh, 9rem)"
components:
  button-primary:
    backgroundColor: "{colors.signal-pink}"
    textColor: "{colors.graphite}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 1.4rem"
    height: "3.25rem"
  button-primary-hover:
    backgroundColor: "#ff6fac"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.bone-ink}"
    rounded: "{rounded.none}"
    padding: "0 1.4rem"
    height: "3.25rem"
  button-secondary-hover:
    textColor: "{colors.signal-pink}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.bone-ink}"
    rounded: "{rounded.none}"
    padding: "0.6rem 1.1rem"
  card-shipped:
    backgroundColor: "{colors.graphite-surface}"
    textColor: "{colors.bone-ink}"
    rounded: "{rounded.none}"
    padding: "0.9rem 1rem 1rem"
  badge-available:
    backgroundColor: "{colors.graphite-surface}"
    textColor: "{colors.bone-ink}"
    rounded: "{rounded.none}"
    padding: "0.6rem 0.9rem"
  badge-live:
    backgroundColor: "{colors.signal-pink}"
    textColor: "{colors.graphite}"
    rounded: "{rounded.none}"
    padding: "0.3rem 0.6rem"
  chip-stack:
    backgroundColor: "{colors.graphite-surface}"
    textColor: "{colors.bone-ink}"
    rounded: "{rounded.none}"
    padding: "0.4rem 0.85rem 0.4rem 0.4rem"
  nav-link:
    textColor: "{colors.ash-mute}"
    height: "2.75rem"
    padding: "0 0.6rem"
  nav-link-hover:
    textColor: "{colors.bone-ink}"
---

# Design System: Arthur Ramos

## Overview

**Creative North Star: "The Shipping Log"**

The site reads like a release log. Every job is a lane running in parallel on one time axis, and every project is a shipped release. The ground is a quiet graphite, the type is bone-white Archivo, and one hot pink marks the single thing to do or the thing that is happening now. Everything else is neutral, so the pink and the employer lanes carry the meaning.

Density is calm and editorial: wide section padding, a sticky section title in a narrow left column, content in a wide right column. Forms are square and drawn with hairlines; nothing floats on a shadow. Depth comes from one fixed WebGL particle cloud behind the content. In the hero it forms the employer lanes, coloured per job and scaled to each job's dates; further down the page it morphs into a field, a wave and an @ sign, then sits quietly behind the text.

The system rejects the giant-name-plus-glowing-sphere developer hero: the motion encodes the career rather than decorating it.

**Key Characteristics:**
- Graphite ground, bone ink, one hot-pink action colour.
- Five lane colours that only say which job something belongs to.
- Square corners and 1px hairline borders everywhere.
- Condensed Archivo (wdth 70 to 75, weight 800) for display and figures; Archivo is the only typeface.
- Particle lanes as a time axis in the hero, morphing per section.

## Colors

Near-monochrome warm graphite with one saturated pink and a small, coded set of lane hues.

### Primary
- **Signal Pink** (`signal-pink`): the one action and "now" colour. Primary button fill, the "Live" badge, the availability and "now" dots, link underlines, every hover border, the focus ring and text selection.

### Secondary
- **Lane colours** (`lane-cit`, `lane-qive`, `lane-flash`, `lane-uwa`, `lane-ufmg`): one per employer or school. They appear only as job identity: the particle streams and their vertical labels, the lane key swatches, the timeline dots and the employer name in each job title. CIT SENAI's lane shares the Signal Pink value because it is the current job.

### Neutral
- **Graphite** (`graphite`): page background; also the text colour on pink fills and the ring around timeline dots.
- **Graphite Surface** (`graphite-surface`): the one raised tone, for project cards, the availability badge, stack chips and screenshot frames.
- **Hairline** (`hairline`): every border and divider, including section rules and the timeline spine.
- **Bone Ink** (`bone-ink`): headings, body copy and the secondary button outline.
- **Ash Mute** (`ash-mute`): supporting copy, dates, labels, nav links at rest, the timeline progress line.

### Named Rules
**The One Signal Rule.** Signal Pink is reserved for action and "now". If something is pink, it is clickable, focused, live or current; never use it for decoration.

**The Lane Means Job Rule.** A lane colour may appear only on something that belongs to that job. Never use a lane colour for a button, a link, a section accent or a status.

## Typography

**Display Font:** Archivo, loaded with the width (wdth) axis, falling back to system-ui
**Body Font:** Archivo
**Label/Mono Font:** none; Archivo with tabular figures for dates and the time axis

**Character:** one family doing all the work. The width axis gives the display lines a compressed, poster-like weight, while body copy stays at normal width for reading.

### Hierarchy
- **Display** (800, clamp(3.25rem, 6vw, 5.25rem), 0.92, wdth 70): the hero headline only.
- **Display Contact** (800, clamp(3rem, 11vw, 9rem), 0.9, wdth 75): the closing "Let's talk" line.
- **Headline** (700, clamp(1.9rem, 4vw, 2.75rem), 1.1, -0.025em, normal width): section titles, sticky in the left column on desktop.
- **Title** (700, clamp(1.6rem, 3vw, 2.2rem), 1.1): project names. Card names in the hero use 800 at wdth 75 (1.2rem, featured clamp(1.6rem, 2.6vw, 2.25rem)).
- **Figure** (800, clamp(1.35rem, 2.2vw, 1.9rem), wdth 72): hero stats.
- **Lede** (400, clamp(1.1rem, 1.5vw, 1.25rem), 1.6): the hero intro and About opening, max 34ch in the hero.
- **Body** (400, 1.0625rem, 1.6): running copy, kept to a 38rem measure.
- **Label** (600, 0.85 to 0.95rem): dates, tags, nav, stat captions, mostly in Ash Mute. Never uppercase, never tracked out.

### Named Rules
**The Squeeze For Display Rule.** Only display lines and numbers are condensed (wdth 70 to 75, weight 800). Reading text and section headlines stay at normal width.

**The Tabular Time Rule.** Dates, periods and the time-axis labels use tabular figures.

## Layout

One shared grid. The page gutter is `page` on both sides. Sections are separated by a hairline top border and `section` vertical padding. From 960px a section is two columns (minmax(12rem, 1fr) and 3fr, 4rem apart) with the section title sticky at 7rem from the top; below that it is one column. Every grid column uses minmax(0, …) so wide screenshots cannot push past the viewport.

The hero fills the viewport (100svh). On desktop it is three columns: the text column (up to 33rem), an 8rem lanes column holding the particle lanes and their labels, and the shipped-work column (one featured card across, two minis below). On phones the hero stacks as one column, the lanes column is hidden, and the shipped work comes before the stats and the lane key.

Projects alternate image side on desktop (1.35fr to 1fr). Projects without a screenshot become a single hairline-boxed text block.

The header is fixed and translucent (graphite at 72% with a 12px blur). On phones the nav wraps to a second header row that scrolls horizontally with its scrollbar hidden; from 960px it joins the single header row.

## Elevation & Depth

No shadows. Surfaces are flat and separated by hairlines and one tonal step (graphite to graphite surface). The only depth is the fixed WebGL particle cloud behind all content (additive blending, z-index 0), whose opacity drops where it sits behind body text (lanes 0.5, field 0.22, wave 0.3, @ 0.55; 60% of that on phones).

### Named Rules
**The Flat Paper Rule.** Nothing casts a shadow. To separate, use a hairline or the surface tone. The only box-shadows in the build are the halo around the "now" dot and the graphite ring that cuts timeline dots out of the spine.

**The Still Lanes Rule.** With reduced motion the particles render once in each section's shape and do not flow, drift or follow the pointer; smooth scroll and CSS transitions are switched off.

## Shapes

Square corners on every control, card, badge, chip and frame (0 radius). Borders are 1px hairlines; the hero buttons use a 2px border. The only round shapes are the small status and timeline dots (50%). Lane markers are thin bars: 3px swatches in the lane key, 1px lines for the timeline spine and list dashes.

## Components

### Buttons
Blunt, square and heavy.
- **Shape:** square (0 radius), 3.25rem tall, weight 800.
- **Primary:** Signal Pink fill with graphite text; on hover the fill lightens 18% toward white.
- **Secondary:** transparent with a 2px bone-ink outline; on hover the outline and text turn pink.
- **Outline (header résumé, contact links):** 1px hairline box with bone text; on hover the border turns pink.
- **Focus:** a 2px Signal Pink outline offset 3px, global for every focusable element.

### Chips
- **Stack chip:** graphite surface, hairline border, square, with a 1.75rem brand logo on the left. Static, not interactive.
- **Availability badge:** graphite surface, hairline border, bold label led by a pink dot.
- **Live badge:** solid pink with graphite bold text, only on a project that is live now.

### Cards / Containers
- **Corner Style:** square (0).
- **Background:** graphite surface.
- **Shadow Strategy:** none (see Elevation & Depth).
- **Border:** 1px hairline; turns pink on hover for linked cards.
- **Internal Padding:** 0.9rem 1rem 1rem under a top-cropped screenshot; 2rem for text-only project boxes.

### Navigation
Ash Mute links at 0.95rem that brighten to bone on hover. Every nav link and the language switch is at least 2.75rem (44px) tall. On phones the nav is a horizontally scrolling second header row.

### Experience Timeline (signature)
A 1px hairline spine with a mute progress line drawn over it as you scroll. Each job has a 9px dot in its lane colour, a tabular date column (11rem from 720px), and the employer name set in its lane colour inside the job title.

### Hero Lanes (signature)
Five vertical particle streams, 28px apart, one per job in lane colours. Each stream's length is that job's span on a shared time axis from "Now" at the top to the start year at the bottom. Vertical lane-coloured labels sit just right of each stream. Work flows down each lane and wraps. Hidden on phones.

## Do's and Don'ts

### Do:
- **Do** keep Signal Pink for actions, hovers, focus and "now" only.
- **Do** colour something with a lane hue only when it belongs to that job.
- **Do** keep every corner square and every border a 1px hairline (2px only on the hero buttons).
- **Do** set display lines and figures in Archivo 800 at wdth 70 to 75; keep reading text at normal width.
- **Do** make every tap target at least 44px on mobile.
- **Do** hide the hero lanes on phones and let the shipped work lead.
- **Do** keep the particle cloud static under reduced motion.

### Don't:
- **Don't** put eyebrows or kicker lines above headings, and don't use boxed kicker tags. Context lines such as a project's tag go below the name, in plain mute text.
- **Don't** add a second typeface; Archivo is the only one.
- **Don't** use shadows or rounded corners on cards, buttons or chips.
- **Don't** use a lane colour as a general accent, and don't add a second action colour.
- **Don't** use a glowing sphere or decorative 3D; the particles must encode something (jobs, then a section shape).
