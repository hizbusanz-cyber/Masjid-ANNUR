---
name: Masjid AN NUR
description: A clear, daylight-readable arrival point for one real mosque.
colors:
  pine: "#10593B"
  pine-deep: "#0B432D"
  sun: "#FFF000"
  plaster: "#F5F7F3"
  paper: "#FFFFFF"
  ink: "#14251C"
  muted: "#3E5549"
  pale-on-pine: "#EFF6F0"
typography:
  display:
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "clamp(2.75rem, 6vw, 5.25rem)"
    fontWeight: 760
    lineHeight: 0.98
    letterSpacing: "-0.035em"
  body:
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  small: "0.375rem"
  photo: "1rem"
spacing:
  page-gutter: "clamp(1.15rem, 4vw, 4rem)"
  section: "clamp(3.6rem, 7vw, 6.75rem)"
  compact: "0.75rem"
  regular: "1rem"
  open: "1.5rem"
components:
  route-action:
    backgroundColor: "{colors.sun}"
    textColor: "{colors.pine-deep}"
    rounded: "{rounded.small}"
    padding: "0.7rem 1rem"
    height: "48px"
  location-action:
    backgroundColor: "{colors.pine}"
    textColor: "{colors.paper}"
    rounded: "{rounded.small}"
    padding: "0.7rem 1rem"
    height: "48px"
  timetable:
    backgroundColor: "{colors.pine}"
    textColor: "{colors.paper}"
    rounded: "{rounded.photo}"
    padding: "clamp(1.35rem, 3vw, 2.3rem)"
---

# Design System: Masjid AN NUR

<!-- impeccable:design-map -->
Name: Masjid AN NUR
Colors: pine #10593B, pine-deep #0B432D, sun #FFF000, plaster #F5F7F3, paper #FFFFFF, ink #14251C, muted #3E5549, pale-on-pine #EFF6F0
Fonts: system-ui (display, body)
Type sizes: display clamp(2.75rem, 6vw, 5.25rem), body 1rem
Spacing: page-gutter clamp(1.15rem, 4vw, 4rem), section clamp(3.6rem, 7vw, 6.75rem), compact 0.75rem, regular 1rem, open 1.5rem
Radius: small 0.375rem, photo 1rem
North Star: "The Arrival Threshold"
Don't:
- Don't add outside photographs, invented numbers, testimonials, or donation claims.
- Don't publish an unconfirmed takmir phone number or bank account.
- Don't add Google Analytics before the takmir approves it.
Do:
- Do use the supplied logo and mosque photographs.
- Do keep public content in Indonesian and tied to the PRD.
- Do label the prayer data as a third-party MyQuran API source.
- Do keep phone contact and setup decisions open until the takmir confirms them.
Components (9): Route action, Location action, Navigation, Prayer timetable, Facility list, Gallery, Primary navigation, Facility row, Menu toggle
Full: .impeccable/design-full.md (read a section when you need its detail)
