# Design

## Locked Professional Personal Contract (2026-07-29)

This is an **English-first** professional and personal website. English owns the default document language, metadata, and navigation; Chinese is a complete user-selected translation that never competes with the default entry path.

The approved homepage order is **introduction → work experience → projects → education → outside work → contact**. The first layer is designed for fast scanning, with a deliberate **60/40 positioning** between professional evidence and personal context. The homepage uses headings, direct descriptions, headline metrics, and links. Education details belong in Education, and reporting notes belong with their figures on detail pages. Detail pages omit repeated subtitles, captions, and background notes. Keep dates, source labels, and captions that identify work, along with analysis and chart-reading guidance.

### Information architecture

- Work Experience opens with the active SUU Tutoring Center case. Each main experience row pairs the organization and role with responsibilities, results, and a detail link.
- Projects are four editorial links. Microloud leads with an explicit in-development status and the supplied official logo preview; campus, hotel and visual work retain their approved images. The second-layer routes are `projects/microloud.html`, `projects/campus-campaign.html`, `projects/hotel-jazz.html`, and `projects/visual-work.html`.
- Education presents one verified SUU entry, August 2027 graduation, Business Analytics minor, SUU GPA and selected coursework. Selected coursework lists Data Management alongside the other relevant courses. A collapsed native disclosure contains eight SUU competency credentials and their public verification links. No unverified enrollment start date or completed-course claim.
- The **asymmetric Outside Work** gateway uses one large Music track and a filled supporting column for Photography and Places, with one route to `outside-work.html`.
- Contact is neutral and limited to email and LinkedIn.

## Theme and tokens

The authored visual baseline remains **Gallery in the Dark**: warm black surfaces, bone-white text, restrained ember accents, film grain, fine rules, and a subtle pointer spotlight. The complementary light system remains preserved in the local source but is temporarily unavailable on the public site. Public routes force dark mode, ignore stored light preferences without erasing them, and expose no theme switch. English remains the first-visit language fallback.

Shared color, effect, type, spacing, motion, and width values come from `tokens.css`; render CSS does not introduce route-local palettes or raw color values. Layout, content, language, and motion contracts stay identical between themes, while navigation translucency, media treatment, overlays, dialog backdrops, and ambient effects consume theme-aware semantic tokens.

The accent is reserved for focus, evidence numbers, and a small number of interaction cues. Contrast remains functional at small sizes. Noto Serif SC is used for titles and headings in both languages. The homepage and detail pages share section and item heading styles. Body copy and navigation use Noto Sans SC. Fragment Mono is reserved for evidence numbers.

## Layout

The main content width is approximately 1240px, with fluid gutters and section spacing. Wide screens use intentionally uneven tracks for the introduction, Work Experience, teaching media, project links, and Outside Work. The **wide-screen balance rule** is that every track uses `minmax(0, …)` plus a bounded media/supporting column so no accidental right-side void appears at large widths.

The introduction stacks at `42rem` and below, placing the copy above a smaller, centered portrait. Work Experience, project, and Outside Work tracks stack at `60rem` and below. Compact navigation replaces the full navigation at `60rem` and below or on coarse pointers. Primary touch targets are at least 44px, and headings and grid children are protected from horizontal overflow.

Full-image project and outside-work previews use **natural-ratio media** with intrinsic width and height attributes and `height:auto`. The supplied Microloud logo uses a static 3:2 crop of its square source in the shared project-preview track and detail hero. The image supplies the blue backdrop. The introduction uses the original portrait WebP in a static 10:11 crop, with softened edges where intersecting masks are supported.

The Music and Photography routes use image-integrated editorial heroes. Music owns a performance photograph and Photography owns `the_strip`. Theme-aware layered scrims protect the type without flattening the image; mobile views use intentional focal positions. Photography thumbnails use consistent 4:3 landscape and 3:4 portrait frames, while the enlarge dialog always presents the full natural-ratio source. The `Photography` hero title remains on one line at supported widths.

Navigation uses one restrained frosted material across the homepage and detail routes: a theme-aware soft page-color surface, 12px localized blur, modest backdrop saturation, and a fine lower rule. Image-led heroes use a lighter 36% top protection scrim so the photograph remains visible through the glass. The scrolled state switches to the denser theme surface without adding a shadow or another visual layer.

Outside Work exposure follows the photograph rather than a uniform preset. Photography remains dark and atmospheric. Music uses a moderately brighter performance treatment. Travel uses a separate compact title band above an untreated Bryce Canyon bench photograph, with a wide desktop crop and a 4:3 mobile crop. The homepage Travel gateway continues to use its existing Bryce Canyon asset.

The Photography gallery is a route-specific full-width composition. Its title and short introduction share one horizontal ruled band; the image sequence begins below at the full content width. Landscapes span the row, portraits use two equal columns, and all media collapses to one column on small screens.

## Motion

The introduction, Work Experience heading, and lead case use a static presentation. The **dark-gallery motion** uses observer-driven reveals farther down the page, pointer spotlight, and transform-based progress. Film grain is a static texture. The spotlight moves a fixed 840px raster area by transform, avoiding a viewport-sized repaint on pointer movement. Revealed content releases permanent layer hints and identity transforms. Scroll work is batched into animation frames, with document-height reads and progress updates skipped when the progress indicator is disabled. Project links reveal an underline on interaction. Media stays legible throughout.

The document starts with `no-js`, so content is visible without JavaScript. When IntersectionObserver is unavailable, all reveal content is exposed immediately. `prefers-reduced-motion: reduce`, narrow screens, and coarse pointers suppress spatial transforms, spotlight, and nonessential transitions while keeping all content visible.

## Component contracts

- **Homepage introduction (2026-11-18)** pairs a serif name and sans-serif introduction on the left with the original portrait on the right. The name leads, followed by the marketing and communication focus, a short first-person description and one amber link to Work Experience. The legacy `#about` anchor lands on the introduction copy.
- **Work Experience** lists three experience rows in reverse chronology, beginning with SUU Tutoring Center Lead Marketing and Media, followed by Vertex and YUYO. SUU shows cumulative account totals since September 2026 (76.8K views, 26K reach, 2.8K interactions), with the profile snapshot checked November 11, 2026, and research on tutoring awareness and barriers. Vertex shows 793K views, 3,548 upvotes and the 406K top post. YUYO shows 476 creators contacted, 45 collaborations and 8 paid partnerships. The rows use natural-ratio media and a branded placeholder for YUYO. A collapsed Earlier experience record contains the May 2026 interpreting/TA role and February-May 2025 Domino's role.
- **Tutoring Center detail:** official Lead Marketing and Media title; Overview, What I do, cumulative results since September 2026, Tools, Gallery and Key learnings. Four current metric cards show 76.8K views, 26K reach, 2.8K interactions and approximately 80% non-follower views, sourced to the current resume and live LinkedIn profile checked November 11, 2026. A collapsed history keeps the September-October and September 1-28 reporting windows separate, including the earlier platform split. Account totals do not become personal causal uplift or bookings. Duties retain staff approval before publishing and include campus promotions and a survey on tutoring awareness and barriers, with findings presented to center leadership. No older response count is attached to the new survey wording. The existing four screenshot reserves remain labeled and collapsed. The shared compact navigation and 96px anchor offset remain.
- **Interpreting and Teaching Assistant detail:** a concise bilingual route documenting Professor Sharon Lyman's SUU English writing program at Wuhan Polytechnic University in May 2026, bilingual classroom support and Excel records for 200+ students. Context, classroom support, course operations, communication learning and two supplied images remain. The role and professor name are confirmed by the current public LinkedIn profile.
- **YUYO detail:** the serif headline wraps at word boundaries. Its column gets more space on desktop, and the headline and summary stack at 60rem and below.
- **Project index:** four linked editorial rows, stable class-based translation selectors, and route actions at an 11px minimum. Microloud has no fabricated product screenshot.
- **Microloud detail:** bilingual page with the supplied official logo in the existing left hero track, explaining the artist-budget problem, current positioning/channel/content work and a measurement plan. Status is in development; there are no invented users, acquisition results or finished AI features. Mobile navigation uses the shared compact menu with a 96px anchor offset.
- **Education ledger** shows one SUU entry with the graduation date. A separate tools paragraph lists applied Python, R, and Excel skills alongside Google Analytics and Meta Business Suite. The credential disclosure starts closed and preserves names, dates and verification links when the language changes.
- **Outside Work gateway:** three unequal entries in one link, with Music dominant, Photography supportive, and Places text-led.
- **Travel journal:** 25 photographs across one cover and seven place chapters, with short observations and captions. A sticky desktop text index becomes a native place selector on mobile. Chapter images retain intrinsic natural ratios, and native enlargement shows the full image. English-first copy, captions, alt text, and controls have complete Chinese translations. The original place ledger stays collapsed at the bottom. Responsive WebPs provide 480px, 960px, and 1800px sources, with chapter images loaded lazily. The route inherits the existing gallery fonts and shared tokens without adding a palette.
- **Homepage compact navigation** uses a native Sections disclosure for Work, Outside work, and Contact. The EN and 中文 controls sit beside it. The sans-serif Mukun Sun wordmark links to the top where space permits.
- **Contact:** “Get in touch.” and direct email and LinkedIn actions.

- **Bilingual repeated copy:** one translation selector may own multiple matching nodes; language application updates every match, so repeated actions such as both internship links remain synchronized.

Avoid decorative side rails, gradient text, generic glass cards, equal-size icon-card grids, repeated navigation labels inside every section, fabricated imagery, and text overflow.

English prose uses half-width punctuation and straight quotation marks. Chinese prose uses full-width punctuation with `“……”` and `‘……’` where quotation marks are required.
