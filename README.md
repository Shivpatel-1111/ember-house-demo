# The Ember House — Boutique Restaurant & Hotel

A premium, static, multi-page website for a fictional boutique restaurant and hotel in Alibaug, India. Built with semantic HTML5, hand-written CSS3 (no framework), and vanilla JavaScript ES6+.

## Structure

```
the-ember-house/
├── index.html        Home — hero, about, dining, menu highlights, rooms, amenities,
│                      chef's story, experiences, galleries, offers, reviews,
│                      reservation form, location, contact, footer
├── restaurant.html    Restaurant detail — dining rooms, philosophy, chef's story
├── menu.html          Full menu — Starters, Indian, Continental, Main Course,
│                      Desserts, Beverages (tabbed)
├── rooms.html         Rooms & Suites — filterable room cards + booking modal
├── gallery.html        Filterable masonry gallery with lightbox
├── contact.html       Contact form, info cards, embedded map
├── css/
│   └── style.css      Design tokens, layout, components, animations
├── js/
│   └── main.js         Navigation, scroll reveal, tabs, filters, lightbox,
│                        carousel, forms, booking modal, ember particle canvas
├── assets/
│   └── favicon.svg
└── README.md
```

## Design

- **Palette:** deep burgundy, cream, warm gold, dark brown, soft beige
- **Type:** Cormorant Garamond (display serif), Marcellus (accent/eyebrow), Jost (body)
- **Icons:** Lucide (via CDN)
- **Signature motif:** a glowing "ember" dot used in eyebrows, dividers and a subtle
  animated particle field in the hero — a nod to the coal-fired hearth the kitchen
  is built around.

## Interactions

- Sticky header with scroll state + mobile slide-down navigation
- Scroll-triggered reveal animations (respects `prefers-reduced-motion`)
- Menu category tabs (menu.html)
- Room type filtering (rooms.html)
- Gallery category filtering + keyboard-navigable lightbox (gallery.html)
- Room booking modal with simulated submission (rooms.html)
- Reservation and contact forms with simulated success states
- Testimonial carousel with autoplay, dots and arrows
- Back-to-top button

## Notes

- All imagery is sourced from Unsplash via hot-linked URLs for demo purposes —
  replace with licensed, on-property photography before production use.
- Forms are front-end only (no backend); submissions show a success state but are
  not sent anywhere. Wire up to your booking/CRM system before going live.
- Google Fonts and the Lucide icon library are loaded from public CDNs — for a
  fully offline build, self-host `css/fonts/` and `js/lucide.min.js`.
- Fully responsive from mobile (360px) through desktop; no horizontal scrolling.
