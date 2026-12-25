# DESIGN.md — Aresa E Films

Single source of truth for the look. Components use tokens only. A one-off
`p-[13px]`, `text-[17px]` or `rounded-[7px]` is a bug.

## Ground rules

- Dark, warm ground. One accent. No second accent colour.
- Type-led. No stock photography, no generated images. Real stills and a
  portrait are the only images that belong here, added when Aresa supplies them.
- System font stack. No Google Fonts, no third-party requests, no cookies.
- Mobile first. Base styles are the 360px phone layout.

## Tokens (in `styles.css` under `:root`)

| Token | Value | Use |
| --- | --- | --- |
| Space base | 4px: 4, 8, 12, 16, 24, 32, 48, 64 | gaps, padding, section spacing |
| Section pad | 64px phone, 96px desktop | between major sections |
| Display type | `clamp(32px, 7.2vw, 62px)` | h1, pixel bounds only |
| Heading type | `clamp(26px, 4.6vw, 38px)` | h2 |
| Body | 17px, line-height 1.6 | paragraphs |
| Meta | 13px | dates, chips, footer |
| Radius | 8 small, 16 cards, 9999 pills | three and no others |
| Touch target | 44px min (56px for contact rows) | buttons, links |
| Accent | `#e3a857` warm gold | primary CTA + one highlight |
| Ink | `#101012` ground, `#16161a` alt | backgrounds |
| Text | `#f2efe9` body, `#a9a49b` muted | contrast over dark |
| Border | `rgba(242,239,233,0.1)` | 1px hairlines |
| Shadow | one elevation, cards only | `0 12px 32px rgba(0,0,0,.35)` |
| Breakpoints | 360 base, 640, 768, 1024 | |

## Hierarchy

- One `h1` per page. Sections use `h2`, cards `h3`. Never skip a level.
- One primary action per screen. Secondary links are ghost buttons or text.
- Left-aligned text. Centred only for short headings and the footer.
- Body text at least 15px on phones. 13px only for meta lines.

## Visual check, every change

1. Render at 320, 360, 768 and 1280.
2. Screenshot each section at 360 and 1280.
3. Check alignment, whitespace, hierarchy, mobile fit, no overlap or clipping.
4. Run `responsive-check.mjs` for overflow and clipping.
5. Fix before showing anyone.

## Copy rules

- British spelling. One idea per sentence. No em dashes or semicolons in
  marketing copy. No AI template phrasing. Run the Anti-Slop Pass before ship.
- Never invent an award, credit or fact. Everything traces to a public source.