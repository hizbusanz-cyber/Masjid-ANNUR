# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

delegated: static HTML, CSS, and JavaScript. The project has no existing application scaffold, and a buildless site keeps hosting flexible and runtime requests low.

## Users

Primary users are Muslim travelers who open the site from a phone while traveling through Punung. They need to confirm the mosque location, facilities, prayer times, and route. Local congregants also check prayer times and contact the takmir about donations.

## Product Purpose

Help travelers find Masjid AN NUR in Dusun Kendal, Desa Wareng, Kecamatan Punung, Kabupaten Pacitan, and decide whether to stop for prayer or rest. Success means a visitor can understand the location and facilities, see the day's prayer times, and open directions.

## Capabilities and Constraints

- One location, with an address, map, and Google Maps directions link.
- The user-supplied Google Maps place resolves to `-8.1175112, 110.9956094` and lists the same Kendal, Wareng, Punung address as the PRD.
- Indonesian content, a daily prayer schedule, facilities, contact and donation information, and a photo gallery.
- Prayer times are stored locally by year from the MyQuran API for Kabupaten Pacitan. MyQuran is a third-party service; the PRD says its prayer data comes from Kemenag Bimas Islam. Cross-checking against an official Kemenag schedule remains open.
- No online donations, bank account, news, events, blog, or other services in version one.
- The takmir contact number, domain, hosting provider, CMS, and analytics approval remain open. Do not invent values or configure analytics before approval.
- The design must work on a 360 px phone viewport and on larger screens. Ordinary text needs 4.5:1 contrast, touch targets about 44 px, and every photo needs alt text.

## Brand Commitments

Keep the Masjid AN NUR name and supplied logo. Use the logo's green and yellow and the supplied mosque photographs. Do not use photographs from the internet. Keep public copy direct and factual, in Indonesian.

## Evidence on Hand

- Product requirements: [PRD/PRD Website Masjid AN NUR.md](./PRD/PRD%20Website%20Masjid%20AN%20NUR.md).
- Logo and seven mosque photographs: [assets/](./assets/).
- Photo rights still need confirmation before public launch.
- No confirmed phone number, domain, hosting account, CMS, or approved analytics account.

## Product Principles

- Put location and today's prayer times within quick reach.
- Use real mosque information and photos; do not add invented proof or claims.
- Keep the first visit useful on a phone and on a weak connection.
- Leave unavailable contact and setup details clearly unresolved.

## Accessibility & Inclusion

Support keyboard navigation, visible focus, text zoom, readable contrast, and touch targets of about 44 px. Present the schedule's loading, empty, and error states in text.
