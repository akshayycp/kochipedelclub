# Kochi Padel Club — Complete Website Source

A responsive, padel-only club website concept using the supplied Kochi Padel Club logo and brand palette.

## Brand direction
- Deep green: #01523F
- Dark charcoal: #0C1014
- White: #F7F8F5
- Display type: Barlow Condensed
- Body type: DM Sans

## Features
- Full-viewport photographic hero
- Sticky-style navigation and mobile menu
- GSAP entrance / scroll reveal animations
- ScrollTrigger parallax sections
- Lenis smooth scrolling
- Animated marquee typography
- Responsive desktop and mobile layouts
- Padel-only content and imagery

## Run
Extract the ZIP and open `index.html` in a modern browser. Internet access is required for Google Fonts, GSAP, Lenis and externally hosted padel photography.

## Before publishing
The photos are external padel image references and should be replaced with Kochi Padel Club's own licensed photographs for the final live website. Confirm the club's real facilities, coaching, memberships, booking details, official contact details and current event dates before publishing. The supplied Instagram and Hudle links are included.

## Files
- index.html
- style.css
- script.js
- assets/kochi-padel-club-logo.png

## Contrast update
All text on deep-green background areas (navigation CTA, marquee, manifesto, tournament CTA and join section) has been changed to white for improved readability.

## Marquee and cursor update
- The green ticker uses two identical content groups and a seamless 50% translate loop, so it continuously repeats without a blank gap.
- Desktop fine-pointer devices show a white cursor dot and a smooth trailing ring, with a hover response over links and buttons. Touch devices retain the normal pointer behavior.
\n## Continuous marquee correction\nThe ticker now contains four identical groups and translates by exactly one quarter of the track width per loop. This keeps the full viewport populated even when one text sequence is narrower than the screen, with no visible blank interval.\n

## Image repair
Replaced the two previously unreliable service-card image URLs and all three gallery image URLs with five distinct Padel photos hosted by Pexels. No image is repeated between these five positions.

Image references:
- Service / Improve: https://images.pexels.com/photos/35248472/pexels-photo-35248472.jpeg?cs=srgb&dl=pexels-anhelina-vasylyk-734724285-35248472.jpg&fm=jpg
- Service / Community: https://images.pexels.com/photos/35248383/pexels-photo-35248383.jpeg?cs=srgb&dl=pexels-anhelina-vasylyk-734724285-35248383.jpg&fm=jpg
- Gallery 01: https://images.pexels.com/photos/37978999/pexels-photo-37978999.jpeg?cs=srgb&dl=pexels-ivanhdz-37978999.jpg&fm=jpg
- Gallery 02: https://images.pexels.com/photos/35248327/pexels-photo-35248327.jpeg?cs=srgb&dl=pexels-anhelina-vasylyk-734724285-35248327.jpg&fm=jpg
- Gallery 03: https://images.pexels.com/photos/35248261/pexels-photo-35248261.jpeg?cs=srgb&dl=pexels-anhelina-vasylyk-734724285-35248261.jpg&fm=jpg

The Pexels pages identify these photos as free stock. Confirm the current Pexels license terms and creator credit requirements before commercial publication. For the final Kochi Padel Club site, replace stock photos with club-owned or properly licensed brand photography.

## Fully local image fix
The service and gallery image backgrounds now use local JPEG files inside `assets/`. These five distinct padel photographs are bundled in the ZIP, so those cards do not rely on remote Pexels image hosts and should display when `index.html` is opened from the extracted folder.
Keep the `assets` folder alongside `index.html` and `style.css`; do not move the files individually.

## Typography spacing refinement
Adjusted display heading line-heights, line gaps, letter spacing, hero eyebrow spacing and section label line-height to improve readability and avoid tightly stacked text. Removed a literal escaped newline from the HTML head.

## Experience section: three visible images
The three experience cards now use actual local `<img>` elements rather than CSS background images. The desktop layout is explicitly three equal columns, tablet two columns and mobile one column. This ensures all three padel images appear side by side on desktop.

## Final three-column correction
The experience section now explicitly keeps three columns at all viewport widths. Earlier tablet/mobile media rules were changing it to two columns at widths below 800px, which is why only two cards appeared in the user's screenshot. The three local image assets and all three service cards remain in the same row.

## Experience image alignment correction
All three experience cards are pinned to the same top alignment with zero top margin/offset and equal square image dimensions. Removed the per-card reveal transform that could stagger cards vertically; the cards now fade in together without changing their vertical position.

## Gallery equal-image layout
The three gallery images now use a consistent 4:3 aspect ratio, equal column widths, identical image heights, and shared top alignment. Removed staggered vertical offsets and reveal transforms from gallery cards. Desktop/tablet show three aligned columns; narrow mobile screens stack the cards while preserving equal image proportions.

## Gallery image sizing final correction
Fixed the selector mismatch: the gallery section is class-based (`.gallery`), not id-based (`#gallery`). All three gallery cards now use equal-width grid columns and identical 4:3 image boxes with cover cropping. Replaced the middle gallery crop, which contained a collage seam, with a clean distinct local padel action photo.

## Hero bottom alignment
Lifted the hero bottom copy and circular scroll cue together so both sit clearly above the green ticker. Their vertical alignment is centered and the text remains fully visible instead of being covered by the ticker.
