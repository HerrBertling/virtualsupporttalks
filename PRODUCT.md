# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: people who want someone to talk to and look for a conversation partner (a "Redezeit" appointment). Most arrive seeking help, on a phone, and need a calm, quick path to a coach. (Confirmed.)

Secondary audiences exist (coaches and volunteers, supporters, media and network partners) but are not the first concern of design. (Inferred from the routes and content: coach search, network/partner pages, blog.)

## Product Purpose

Redezeit connects people seeking a conversation with coaches, who are refugees. Visitors find a coach by language, gender and tags, then ask for an appointment. The site also holds the project's story, blog, network and partner pages. Success means a visitor who needs to talk reaches a coach without friction. (Core purpose from the project docs; success measure inferred.)

## Positioning

Conversations with coaches who share a visitor's language and often their experience of displacement, offered in German, English, Russian and Ukrainian. (Inferred from the language filter and the four locales; to be confirmed.)

## Operating Context

- Content lives in Contentful and is edited by non-developers. Pages are assembled from reusable content blocks, so any block may sit anywhere on a page.
- Four locales (de, en, ru, uk) with URL prefixes. Cyrillic text must be as well set as Latin text, and translated texts run longer than German or English ones.
- Notices such as longer wait times are placed by editors, with optional time windows, using the timed content and info box blocks.
- Tracking (Google Tag Manager, Brevo) runs only after cookie consent.

## Capabilities and Constraints

- Coach directory with filters by language, gender and tags; contact by an email template per locale.
- Editors, not developers, change the content. Anything a design needs must be expressible as a Contentful block.
- Stack and hosting are already fixed (Remix on Netlify, Tailwind, Contentful); see CLAUDE.md.

## Brand Commitments

- Informal "du" address everywhere: friendly and direct, never formal or corporate. (Confirmed.)
- Existing identity: the green `#9cc317` family, ink `#001221`, Poppins for headlines and Roboto for text, soft rounded shapes. These are in `tailwind.config.js`. (Existing implementation; recorded as evidence, not as a new decision.)

## Evidence on Hand

Real coach profiles, testimonials, blog posts and partner pages in Contentful; an existing site at www.virtualsupporttalks.de. No usage data or research was supplied. Do not invent statistics, testimonials or waiting times.

## Product Principles

1. Calm over urgency: no pressure tactics and nothing that blocks the path to a conversation.
2. The way to a coach is always the shortest path on the page, especially on a phone.
3. All four languages are equal. A design that works only in German or English is unfinished.
4. Speak like a friendly person, using "du", not like an institution.
5. Editors stay in control: design choices must work as Contentful blocks, not as one-off code.

## Accessibility & Inclusion

Meet WCAG AA as a requirement: contrast, visible focus, keyboard use and screen readers. Visitors may be stressed, on small screens, reading in a second language, and may use assistive technology. (Confirmed.)
