# Soul Adventures website

Static site (no build step) for a trek and tour operator in Tapovan, Rishikesh.
Open `index.html`, or host the folder on GitHub Pages, Netlify or similar.

## Before going live
1. In `data.js`, fill in WhatsApp, phone, email, Instagram and registration number.
2. Add prices, and remove any trek, trip or activity you do not run.
3. Check every duration, altitude, season and rafting grade against your own routes.
4. Confirm the claims (small groups, first-aid kit, oximeter, briefings, waste carry-back) match what your team really does.
5. Publish written cancellation, refund, privacy and liability terms.

6. Check the day-by-day plans in `data.js`; they are typical outlines, not your confirmed itineraries.

## Pictures
Everything in `images/` is AI-made and the footer says so. Replace each with your own photo under the
same file name (`.webp`), then update the footer line in `index.html`.
Pictures are cached for 7 days, so a new file name shows up sooner than a replaced file.

## Worth adding next
- Your own photos and short videos.
- Inclusions, exclusions and a packing list for each trek.
- Fixed departure dates with seats left.
- Real guest reviews and a Google Business Profile with map.
- Guide profiles and certifications.
- Online advance payment (for example Razorpay or UPI).
- Blog posts for search, such as "best winter treks from Rishikesh".
- Gear rental, group and corporate packages, yoga plus trek combos.

## When you change the design or code
In `index.html`, raise the `?v=` number on `styles.css`, `data.js` and `script.js`, so returning
visitors never see a new page with an old design.
