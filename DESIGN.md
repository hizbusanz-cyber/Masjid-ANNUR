---
name: Masjid AN NUR
description: A bright, welcome-first information page for one real mosque.
colors:
  green: "#0D5C3D"
  green-deep: "#073E2A"
  yellow: "#FFF000"
  cream: "#F2F6ED"
  paper: "#FFFFFF"
  ink: "#14251C"
  muted: "#496356"
  line: "#D3DDD5"
typography:
  display:
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontWeight: 780
    letterSpacing: "-0.035em"
  body:
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "1rem"
    lineHeight: 1.6
rounded:
  small: "0.375rem"
  panel: "1rem"
  filter: "999px"
spacing:
  page-gutter: "clamp(1.15rem, 4vw, 4rem)"
  section: "clamp(3.5rem, 7vw, 6.5rem)"
  compact: "0.75rem"
  regular: "1rem"
  open: "1.5rem"
components:
  route-action:
    backgroundColor: "{colors.yellow}"
    textColor: "{colors.green-deep}"
    rounded: "{rounded.small}"
    height: "48px"
  navigation:
    textColor: "{colors.green-deep}"
    hover: "underline"
  prayer-card:
    backgroundColor: "{colors.green-deep}"
    textColor: "{colors.paper}"
    accentColor: "{colors.yellow}"
    rounded: "{rounded.panel}"
---

# Design System: Masjid AN NUR

## North Star

**The Mosque Welcome**

Visitors arrive with a practical question and often use a phone in daylight. The page opens with the mosque name, a real photograph, and a route action. The next reading path moves through a short profile, today's prayer times, facilities, location, donation contact, and gallery.

## Visual Direction

The supplied logo establishes the green and yellow identity. Green frames the major sections, yellow marks the route action and the next prayer time, and pale cream keeps the page easy to read in daylight. Real mosque photographs carry the visual story, so the layout does not depend on decorative illustrations.

The reference design's main gesture is a welcome-first split hero, followed by compact access links and clearly separated content sections. The build keeps that flow, but uses the site's existing copy and assets without inventing agenda, event, or donor information.

## Dials

- ENERGY: 2, a clear welcome with a strong green field and yellow action.
- RHYTHM: 3, the hero, profile, schedule, facilities, location, donation, and gallery use visibly different compositions.
- MOTION: 1, short control feedback only.

## Palette

- Green `#0D5C3D`: major section surfaces, navigation text, and primary structure.
- Deep green `#073E2A`: footer, schedule emphasis, and high-contrast text.
- Logo yellow `#FFF000`: route action, next-prayer time, and donation band.
- Cream `#F2F6ED`: page ground.
- Paper `#FFFFFF`: data panels and open content surfaces.
- Ink `#14251C`: ordinary text.
- Muted green `#496356`: secondary text.
- Line `#D3DDD5`: separators and map frame.

## Typography

Use the system sans-serif stack for quick rendering and familiar phone reading. Headings use weight and scale with restrained negative tracking. No extra font request is added to the page.

## Layout

The header stays quiet above a split hero. Four linked access items follow the hero without becoming a card grid. The profile uses a photograph and text. The schedule uses a green title band, a next-prayer card, and a compact time panel. Facilities use a photographed banner and a labeled list. Location, donation, and gallery each receive a distinct composition.

## Components

- Route action: yellow fill, deep green text, 48px minimum height.
- Primary navigation: plain links, with a labeled menu on narrow screens.
- Quick links: one horizontal access strip with real destinations.
- Prayer card: deep green panel with a yellow next-prayer time.
- Facility list: labeled rows with authored line icons.
- Gallery filters: small pill controls for real photo categories.
- Map: a reserved iframe area with a visible directions fallback.

## Do

- Use the supplied logo and mosque photographs.
- Keep public copy factual and in Indonesian.
- Label prayer data as third-party MyQuran API data.
- Keep phone contact unresolved until the takmir confirms it.

## Don't

- Do not add outside photographs or invented people.
- Do not invent agenda, event, testimonial, or donation claims.
- Do not add analytics before approval.
