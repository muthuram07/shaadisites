# ShaadiSites application audit

## Executive summary

**Status: builds and renders locally; not yet production-verified.** The application is a React 19/TypeScript single-page portfolio built with Vite, Tailwind CSS, Framer Motion, and a lazy-loaded Three.js hero. The production build passes. Browser checks at 320, 360, 375, 390, 430, 768, 1024, and 1440 CSS pixels found no document-level horizontal scrollbar. This is encouraging for mobile layouts, but it does not replace testing on physical phones, browsers, and assistive technologies.

No confirmed critical/blocking defect was found in the checks performed. The contact details previously listed as placeholders have now been replaced with user-supplied WhatsApp, email, and Instagram details. Remaining follow-ups include keyboard accessibility and validation of external destinations.

## Criticality guide

- **Critical** — confirmed outage, data loss, or severe security/privacy impact.
- **High** — blocks or misdirects an important customer journey, or needs resolution before launch.
- **Medium** — meaningful usability, accessibility, compatibility, or maintainability concern.
- **Low** — polish, discoverability, or non-blocking optimization.

## Findings

### High

#### AUD-01 — Contact details were placeholders (resolved)

The original configuration used an unverified WhatsApp number and placeholder email/social details. The WhatsApp number, email, and Instagram handle/URL are now populated from the details supplied by the user, and the footer links to each destination.

**Impact:** Before this update, customers could be misdirected or unable to use the advertised contact routes.

**Verification:** Confirmed the configured WhatsApp URL and the email and Instagram link targets in the local app. External delivery, account ownership, and profile availability were not tested.

### Medium

#### AUD-02 — Occasion tabs do not move keyboard focus with selection

The occasions control uses tab semantics and arrow-key selection, but the key handler changes the selected index without focusing the newly selected tab. The former tab becomes `tabIndex=-1` while focus may remain there.

**Impact:** Keyboard and screen-reader users can see a different occasion selected while focus remains on the old tab, making continued navigation confusing.

**Evidence:** A browser keyboard probe moved selection from Weddings to Engagements on ArrowRight while focus remained on Weddings.

**Recommended action:** Implement the tab pattern consistently: move focus when arrow keys change selection, support Home/End if desired, and verify focus/selection announcements with a keyboard and screen reader.

#### AUD-03 — Mobile navigation does not contain keyboard focus

Opening the mobile menu locks page scrolling and supports Escape, but it does not move focus into the menu or keep Tab/Shift+Tab inside it. Focus can reach page controls behind the full-screen menu.

**Impact:** Keyboard users can lose track of navigation and interact with obscured content.

**Evidence:** With the menu open, Shift+Tab moved focus to a link outside the menu.

**Recommended action:** Move focus to the first menu item when opening, contain focus while open, and restore focus to the menu button when closing. Verify Escape and touch behavior at narrow widths.

#### AUD-04 — Brief-copy action removed (resolved)

The contact section no longer offers “Copy Celebration Brief”; the follow-up simplification removed the clipboard interaction and its related state. Customers use the WhatsApp action to send their enquiry.

#### AUD-05 — Mobile and low-end device performance is not fully validated

The hero mounts a Three.js/WebGL scene after idle, and the page includes scroll-linked and continuously animated effects. The code reduces some work for small screens and reduced-motion preferences, but no physical low-end device, battery, thermal, or sustained frame-rate test was performed.

**Impact:** On older phones or devices without WebGL, the hero may stutter, consume excess battery, or rely on its fallback artwork.

**Recommended action:** Test on representative Android/iOS devices with WebGL enabled/disabled and reduced motion enabled. Measure startup and scroll responsiveness; retain a verified static fallback and avoid unnecessary animation while off-screen.

#### AUD-06 — No automated test or lint scripts are defined

`package.json` exposes development, build, and preview scripts; it does not define test or lint commands. The production build provides TypeScript/build validation but does not exercise browser interactions.

**Impact:** Regressions in the lead flow, responsive menu, tabs, or reduced-motion behavior are not caught automatically.

**Recommended action:** Add focused browser/component checks for the contact brief, mobile menu, occasions keyboard behavior, and mobile overflow as product requirements are agreed.

### Low

#### AUD-07 — Social-sharing metadata is incomplete

The document has a title, description, Open Graph title/description/type, and a Twitter card type, but no `og:image`, `og:url`, or Twitter description/image.

**Impact:** Shared links may have incomplete or inconsistent previews across messaging and social platforms.

**Recommended action:** Add the canonical production URL and a tested, publicly reachable social-preview image after the production domain and artwork are finalized.

#### AUD-08 — External sample destinations and production deployment are unverified

The invitation catalogue links to three external demo sites. This review checked local rendering/build behavior, not the availability, SSL, content, or mobile behavior of those destinations. No production deployment/domain was supplied for verification.

**Impact:** A demo link could be unavailable or behave differently from the portfolio page.

**Recommended action:** Check each published demo URL and the deployed site from outside the local development server before launch.

## Mobile/responsive checks

| Viewport width | Document horizontal overflow | Notes |
| ---: | :--- | :--- |
| 320 px | None observed | Small-phone breakpoint |
| 360 px | None observed | Small-phone breakpoint |
| 375 px | None observed | Common phone width |
| 390 px | None observed | Common phone width |
| 430 px | None observed | Large phone width |
| 768 px | None observed | Tablet / navigation breakpoint |
| 1024 px | None observed | Small desktop breakpoint |
| 1440 px | None observed | Desktop |

The document viewport width remained equal to its scrollable width at all tested sizes. Some decorative or animated elements intentionally extend outside their immediate boxes and are clipped; the browser did not expose a page-level horizontal scrollbar. Mobile menu visibility was also checked at phone/tablet widths. These are browser-emulated viewport checks, not certification for every aspect ratio, browser chrome/safe-area combination, or device.

## Validation performed

- `npm run build` — **passed** (TypeScript project build and Vite production bundle).
- Local browser loaded the application at `http://127.0.0.1:5173/`; no JavaScript page errors were observed during the sampled load.
- Updated logo loaded successfully in all six rendered instances checked; favicon points to the new PNG.
- At 390 px, page document width matched viewport width. Keyboard probes confirmed the occasions-tab focus mismatch and mobile-menu focus escape described above.
- Document-level horizontal overflow checked at the eight widths listed above — **none observed**.
- Verified that the local WhatsApp link is generated from the current configuration; did **not** send a message or verify ownership of the destination.
- Did not verify external demo-site uptime, production hosting, actual device performance, accessibility with assistive technology, or business contact ownership.

## Changes made alongside this audit

- Replaced the previous lotus mark with the supplied wedding monogram wherever the app displays its brand mark, including the header, footer, intro, invitation previews, and favicon.
- Removed the contact-section live invitation preview and clipboard action; the enquiry form now leads directly to WhatsApp.
- Kept a transparent 256 × 300 px app asset (`public/shaadisites-logo.png`) instead of serving the 2 MB original image at small logo sizes.
