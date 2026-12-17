# Trawos — marketing website

The public site for **Trawos**, the employee attendance platform whose admin
app lives in `qube-space-login/checkin-app` and whose mobile client lives in
`Native/checkin-app`.

Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · GSAP 3 (ScrollTrigger
+ SplitText) · self-hosted Inter.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint
```

## Design system

Colours, type, spacing and radii come from `design-system/BRAND.md` in the
checkin-app repo — the **Trawos** palette (brand orange `#ef6c00`, warm
off-white `#FBF9F7`, dark presence panel `#241E19`), *not* the legacy
"Nocturne" palette still live in the web admin app. Everything is declared once
as Tailwind v4 theme variables at the top of `app/globals.css`; there are no
raw hex values in component files except two intentional one-offs (the device
bezel gradient and the geofence map's paper-map greys).

Two brand rules are carried over deliberately:

- **Primary buttons are never filled orange.** The design system reserves solid
  fill for dark panels only, so the site's primary CTA uses the dark ink fill
  and the secondary is an orange outline.
- **The logo** (`components/Logo.tsx`) is drawn from the master files in
  `../trawos-logo/svg` and uses `currentColor` for its dark parts so it inverts
  on dark sections. Use `Wordmark` where the name should show, and `Logo` for
  the T alone (with `small` at 32px or below); never put the two side by side.
  The build-in animation (`logo-draw` keyframes) is used only in the hero, the
  closing CTA, sign-in and checkout — never in the header, which remounts.

## Where to edit things

| You want to change | File |
|---|---|
| Prices, plan contents, plan order | `lib/pricing.ts` |
| Section copy, personas, FAQ | `lib/content.ts` |
| The "More in the box" capabilities | `FEATURES` in `lib/content.ts` |
| Colours, type scale, radii, animation keyframes | `app/globals.css` |
| Nav links and footer columns | `components/SiteHeader.tsx`, `components/SiteFooter.tsx` |
| Where demo requests go | `app/api/demo/route.ts` |

`lib/pricing.ts` is the single source for the pricing section. The "save 20%"
badge on the billing toggle is **computed** from the monthly/annual figures, so
changing a price updates the badge automatically — don't hard-code it.

## Product visuals

Every product screen on this site is a **live, animated recreation built in
HTML and CSS** — not a screenshot and not a video file. They live in
`components/mock/`:

| Component | Recreates |
|---|---|
| `PhoneScreens.tsx` | The five mobile screens: PIN entry, geofence check, hold-to-confirm + presence photo, the dark live-presence card, and the grouped timesheet |
| `SelfServiceMock.tsx` | The employee's own screen (month, leave balances, the settings they control) plus the push-notification stack |
| `FeatureMocks.tsx` | Geofence radius editor on an abstract street grid, and the travel-reimbursement breakdown |
| `AdminDashboardMock.tsx` | `/admin/dashboard` — sidebar, stat tiles, live presence table with Live/Offline badges |
| `AdminPanels.tsx` | Leave approvals, shift library, field visit trail, overtime + payroll export |
| `PhoneFrame.tsx`, `BrowserFrame.tsx` | Device and browser chrome |

This was a deliberate choice over screenshots: they stay sharp at any density,
animate (the PIN types itself, the hold ring fills, the geofence locks on, rows
flash as they ping), never go stale when the app's UI changes colour, and add
no image weight. They are labelled on the page as recreations rather than
photographs.

**To swap in real captures later**, replace the mock component's body with an
`<Image>` — the frames (`PhoneFrame`, `BrowserFrame`) take arbitrary children,
so the device chrome and layout keep working. For a real screen recording, drop
an MP4 in `public/` and put a muted, autoplaying, `playsInline` `<video>` inside
the same wrapper the mock currently occupies.

### A note on the kiosk

Earlier versions of this site led with kiosk mode — a shared tablet by the door.
That has been removed from the marketing site entirely: the section, the mockup,
the pricing bullet, two FAQ answers, the hero copy, the footer link and the
SEO/Open Graph descriptions. The positioning is now phone-first, with the
capabilities in `FEATURES` taking the space it used to occupy.

The kiosk still exists in the product (`/kiosk` in the checkin-app repo). If it
is ever brought back into the marketing story, it belongs as a third entry in
`SURFACES` plus a mockup — not as the lead.

## Motion

`components/MotionProvider.tsx` registers GSAP once and drives every reveal on
the site from data attributes, which is what lets most sections stay server
components:

```html
<div data-reveal="up|fade|left|right|scale|clip|words|lines"
     data-reveal-delay="0.1"
     data-reveal-group data-reveal-stagger="0.07"
     data-parallax="-40">
```

- `words` / `lines` split the element with GSAP SplitText and rise the pieces in.
- `data-reveal-group` staggers an element's direct children instead of the element.
- `data-parallax` is a scrubbed Y drift in px.

### Four rules that exist because breaking them caused real bugs

A marketing page with invisible content is worse than one with no animation, so
the reveal engine is built to fail towards "visible, not animated".

1. **`reveal-armed` is rendered by the server, never added by a script.** It is
   what keeps reveal targets hidden before GSAP takes over, so there is no flash
   of un-animated content. An inline script that added it to `<html>` produced a
   hydration mismatch on `className`, because React had already rendered that
   attribute. The inline script now only *removes* it, after 2.6s, as a failsafe
   for the case where the motion bundle never runs — that fires long after
   hydration, so React has stopped diffing. Don't remove the timeout, and don't
   move the class back into a script.

2. **Never `once: true` on a reveal ScrollTrigger.** `once` makes ScrollTrigger
   kill itself from inside the toggle callback, which can land before the tween
   is released. Use `toggleActions: "play none none none"` — same play-once
   behaviour, nothing to race.

3. **Never `gsap.from()` / `fromTo()` for a reveal.** A `from` tween keeps
   re-asserting its start values, so any invalidate, refresh or teardown can
   park the element at `opacity: 0` with no tween left alive to fix it. That
   silently hid all six persona cards in "Who it's for" — the section shipped
   with its heading visible and its content invisible. Stage with `gsap.set()`
   and animate forward with `gsap.to()`: a forward tween's last write is always
   the visible state. Each tween also ends with `clearProps`, handing the element
   back to CSS so nothing keeps `will-change` on 40 nodes and Tailwind's hover
   transforms aren't fighting an inline `transform`. `data-revealed` is set the
   moment GSAP takes ownership, which switches the CSS hiding rule off for that
   element so `clearProps` can't snap it back to hidden. The one remaining
   `fromTo` is the parallax drift, which is safe because it's scrubbed —
   continuously driven by scroll position, so it can't be stranded.

4. **Deep links are landed manually.** Opening `/#pricing` directly does not
   work on its own: the browser runs its hash scroll during the streaming parse
   while the document is still much shorter than its final height, and any smooth
   scroll still in flight is then cancelled outright by `ScrollTrigger.refresh()`
   — which stranded the reader about 1300px down a 12000px page. `MotionProvider`
   therefore jumps to the target itself once layout has settled, with one
   correction pass 400ms later, and skips the whole thing if the reader has
   already started scrolling. That last check reads a flag set by the inline
   script rather than a React effect, because the first flick of a trackpad
   happens before hydration.

**Reduced motion is honoured throughout.** `prefers-reduced-motion: reduce`
skips GSAP entirely, un-hides everything, and neutralises the CSS keyframe
animations. The pinned how-it-works sequence still works — it just doesn't
animate. Deep-link landing still runs.

### Regression checks worth re-running after touching motion

There is no test suite, but these are the checks that caught every bug above,
and they're quick to redo by hand in a browser:

- Scroll the whole page slowly, then in large jumps, then press **End** from the
  top. No `[data-reveal]` element (or child of a `[data-reveal-group]`) should
  be left at `opacity: 0`.
- Open `/#pricing`, `/#who-its-for`, `/#admin` and `/#demo` as fresh loads. Each
  should land with the section top 96px below the viewport top, matching
  `scroll-mt-24`, with nothing in view still hidden.
- Load `/#pricing` and immediately scroll. You should not be yanked to pricing.
- Check the console for hydration warnings, with and without reduced motion.
- Disable JavaScript entirely. Every section must still be readable.

The how-it-works device column uses CSS `position: sticky` rather than
ScrollTrigger pinning. It's simpler, doesn't fight the browser's scroll
anchoring, and degrades to a normal stacked layout on narrow screens. The phone
is sized `min(19rem, max(16rem, 33vh))` so it can never overflow a short laptop
viewport while pinned.

## The demo form

`app/api/demo/route.ts` validates submissions and returns 200, but **does not
deliver the lead anywhere yet**. Before going live, wire it to one of: an email
provider (Resend / SES), your CRM, a Google Sheet webhook, or the Prisma client
from the checkin-app repo. The file has the options listed inline. Read any
credentials from `process.env`.

## Fonts

Inter is self-hosted from `app/fonts/` via `next/font/local` rather than
`next/font/google`. That removes a third-party request from every page load,
keeps the site building and rendering on networks where `fonts.googleapis.com`
is unreachable, and is one less domain to justify in a privacy review. The two
`.woff2` files are the variable `opsz` build of Inter (latin and latin-ext)
taken from `@fontsource-variable/inter`; to update, copy fresh files in and keep
the same names.

## Deploying

Vercel is the path of least resistance — import the repo, no environment
variables needed for the site as it stands. Set a real `SITE_URL` in
`app/layout.tsx` (`metadataBase`) before launch so Open Graph URLs resolve, and
add an OG image at `app/opengraph-image.png` (1200×630) when you have one.

## Known gaps

- No OG/Twitter share image yet — social previews will fall back to text only.
- Legal pages (privacy, terms, DPA) are linked in the footer but not written.
- The demo form does not deliver anywhere (see above).
- Sign-in links point at `#demo` rather than the real app URL.
