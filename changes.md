# Client Change Analysis - Implemented

Status: all approved client changes have been implemented and checked.

Final verification:
- Replaced old logo/brand assets and visible brand wording with `Biolivier for Gifts` / `Biolivier` where appropriate.
- Changed visible `Education` wording to `Life Coaching` while keeping the existing `/education` route to avoid disturbing core routing.
- Removed old `HABibi/Habibi`, `healing/heal`, `therapy/therapeutic`, `health`, old school-program wording, and old portrait prices from scanned source/public client-facing surfaces.
- Converted and used supplied HEIC/HEIF/JPG/PNG replacement images where they matched the client notes.
- Ran `npm.cmd run lint` successfully.
- Ran `npm.cmd run build` successfully.

Implementation note:
- `/education` remains the current route and `school-program` remains the internal form value only. Visible labels, emails, metadata, nav/footer, admin labels, and copy now use life-coaching/brand-safe wording.

Primary references:
- Client PDF: `assets-reference/Habibi website.pdf`
- Extracted marked screenshot: `assets-reference/pdf-analysis/pdf-image-01-obj7-1454x2500.png`
- Full second-pass PDF extraction: `assets-reference/pdf-analysis/all-images/`
- Full second-pass contact sheet: `assets-reference/pdf-analysis/all-images-contact-sheet.png`
- Replacement image folder: `assets-reference/Images for website/`
- Replacement logo: `assets-reference/Images for website/new-logo.png`

## 1. Replace old logo and brand wording

Problem:
- The marked screenshot crosses out the current round `HABIBI HEALING` logo.
- Client text says the logo is liked, but the site must say `Biolivier for Gifts`.
- Existing website logo references still point to `public/assets/logo/habibi_logo.png` and related logo files.

Solution:
- Replace the visible logo used in desktop nav, mobile nav, footer, metadata/OG image, and favicon/logo variants with the supplied `new-logo.png`.
- Ensure visible brand wording says `Biolivier for Gifts` where the site name appears.
- Do not use any logo image that contains `Habibi Healing`.

Image references:
- Use: `assets-reference/Images for website/new-logo.png`
- Current target assets likely affected:
  - `public/assets/logo/habibi_logo.png`
  - `public/assets/logo/logo-primary.png`
  - `public/assets/logo/logo-white.png`
  - `public/assets/logo/logo-wordmark.png`
  - `public/assets/logo/logo-icon.png`

Likely code references:
- `src/components/layout/SiteNav.tsx`
- `src/components/layout/MobileNavDrawer.tsx`
- `src/components/layout/SiteFooter.tsx`
- `src/app/layout.tsx`

Approval note:
- Need approval whether the brand should be exactly `Biolivier for Gifts` everywhere, or only inside the logo.

## 2. Change "Education" to "Life Coaching"

Problem:
- The marked screenshot crosses out the nav label `Education` and the client wrote `life coaching`.
- Client text says: "Please change any mention of education to life coaching."
- Existing site has visible and metadata references to `Education`, `education`, `programmes`, school learning, and route `/education`.

Solution:
- Replace visible `Education` labels with `Life Coaching`.
- Update page title/metadata and section copy on the current education page so it presents as life coaching, not education.
- Low-risk implementation should keep the existing `/education` route unless you approve a route rename to `/life-coaching`.
- If route rename is approved, also update sitemap, nav links, footer links, CTA links, and any imports/file paths tied to the old route.

Image references:
- Marked screenshot: `assets-reference/pdf-analysis/pdf-image-01-obj7-1454x2500.png`
- Possible life-coaching/education replacement images in folder:
  - `assets-reference/Images for website/School.heic`
  - `assets-reference/Images for website/IMG_7078.PNG`
  - `assets-reference/Images for website/IMG_7079.PNG`

Likely code references:
- `src/components/layout/SiteNav.tsx`
- `src/components/layout/SiteFooter.tsx`
- `src/app/(marketing)/education/page.tsx`
- `src/components/education/ProgramsGrid.tsx`
- `src/components/education/CredentialBlock.tsx`
- `src/app/sitemap.ts`
- `src/lib/email.ts`

Approval note:
- Need approval whether to rename the URL from `/education` to `/life-coaching`, or only change visible text while keeping the current route.

## 3. Remove "Healing" and "Heal" mentions for legal reasons

Problem:
- Client text says to remove any mention of `healing` for legal reasons.
- The old logo contains `HABIBI HEALING`.
- Existing site copy contains visible phrases like:
  - `Where art and animals bring healing.`
  - `Create. Connect. Heal.`
  - `Well-being & Healing`
  - footer tagline ending with `Healing`
- Metadata and descriptions also contain `healing`.

Solution:
- Remove visible and metadata uses of `healing`, `heal`, and `Habibi Healing`.
- Replace with safer wording such as `well-being`, `connection`, `growth`, `calm`, `creativity`, or `life coaching`.
- Review related legal-sensitive words like `therapy` and `animal-assisted therapy`; keep or replace only after approval because the client specifically mentioned `healing`, but the same legal concern may apply.

Image references:
- Marked screenshot: `assets-reference/pdf-analysis/pdf-image-01-obj7-1454x2500.png`
- New logo without healing wording: `assets-reference/Images for website/new-logo.png`

Likely code references:
- `src/app/(marketing)/page.tsx`
- `src/components/layout/SiteFooter.tsx`
- `src/app/layout.tsx`
- `src/app/(marketing)/workshops/page.tsx`
- `src/components/sections/BrandValuesStrip.tsx`
- `src/components/about/MissionStatement.tsx`
- `src/components/about/BioSection.tsx`
- `src/lib/email.ts`

Approval note:
- Need approval whether to remove only exact `healing/heal` wording, or also soften `therapy`, `health`, and medical-style claims.

## 4. Update homepage hero branding and tagline

Problem:
- The marked screenshot shows homepage hero text under the nav.
- The current hero says `Welcome to HABibi` and `Where art and animals bring healing.`
- The handwritten note appears to suggest changing the message toward `the gifts of nature`.
- The full-page marked screenshot also notes that `HABibi` should become/represent `Biolivier for Gifts`; it mentions HAB as human-animal bond and crosses out older wording.

Solution:
- Change hero title/brand from `Welcome to HABibi` to approved `Biolivier for Gifts` wording.
- Remove the healing subtitle.
- Suggested safer subtitle: `Nature-based life coaching, art, and wellbeing gifts.`
- Alternative if you want closer to the handwritten note: `The gifts of nature, made personal.`
- Rewrite any homepage explanatory copy around `HABibi` so it no longer reads as `Habibi Healing` branding and instead explains `Biolivier for Gifts` / nature-based life coaching / human-animal bond in a legally safer way.

Image references:
- Marked screenshot: `assets-reference/pdf-analysis/pdf-image-01-obj7-1454x2500.png`
- Full marked homepage screenshot: `assets-reference/pdf-analysis/all-images/03-obj14-1406x2500-DCTDecode.jpg`
- Current hero background remains separate unless client requested an image change.

Likely code references:
- `src/app/(marketing)/page.tsx`
- `src/app/layout.tsx`

Approval note:
- Need approval on the exact homepage hero title and subtitle before implementation.

## 5. Update homepage "Find Your Path" cards

Problem:
- The marked `Find Your Path` screenshot has card-by-card notes.
- `HABibi for Homes` is marked `Perfect`.
- `Shop the Collection` is marked `Perfect`.
- `HABibi for Children & Teens` has `Coming soon`, `education` crossed out, and `coaching` written in.
- `HABibi for Health & Growth` has `Coming soon`, old workshop/animal-therapy/heal wording crossed out, and new wording about free workshops when purchasing a creative arts kit.

Solution:
- Preserve the Homes and Shop cards except for global logo/brand/legal wording.
- Change the Children & Teens card to life-coaching language and add a clear `Coming soon` status.
- Change the Health/Growth/Workshops card to a creative-arts-kit/free-workshop offer and remove healing/therapy phrasing.
- Suggested wording from the handwriting: `Free workshops when you purchase a creative arts kit. These sessions balance self expression and acceptance through life coaching.`

Image references:
- Marked screenshot: `assets-reference/pdf-analysis/all-images/04-obj19-1406x2500-DCTDecode.jpg`

Likely code references:
- `src/components/sections/PillarCards.tsx`
- `src/components/sections/BrandValuesStrip.tsx`

Approval note:
- Need approval whether `Coming soon` should be a badge, part of the title, or replacement CTA text.

## 6. Update portrait hero/gallery imagery for legal reasons

Problem:
- Portrait page screenshot is marked `Lovely` / `Perfect`, but another note points at the portrait artwork gallery and says: `We need to use my art for legal reasons`.
- The current hero/gallery-style portrait imagery appears generated/placeholder-like in places.

Solution:
- Preserve the portraits page layout/copy that is marked positive.
- Replace any generated/placeholder portrait artwork images with the client's actual supplied artwork.
- Use named files from `assets-reference/Images for website/` wherever the current subject/card name matches.

Image references:
- Marked positive portrait screenshot: `assets-reference/pdf-analysis/all-images/05-obj24-1406x2500-DCTDecode.jpg`
- Legal image replacement note: `assets-reference/pdf-analysis/all-images/06-obj27-1406x2500-DCTDecode.jpg`
- Repeated actual-artwork note: `assets-reference/pdf-analysis/all-images/08-obj35-1406x2500-DCTDecode.jpg`
- Supplied portrait files:
  - `assets-reference/Images for website/Henry`
  - `assets-reference/Images for website/Grisette.heic`
  - `assets-reference/Images for website/Carlos.heic`
  - `assets-reference/Images for website/Leen.HEIC`
  - `assets-reference/Images for website/Stevie.heic`
  - `assets-reference/Images for website/Black and white.JPG`
  - `assets-reference/Images for website/Big boy.HEIC`
  - `assets-reference/Images for website/IMG_9173.HEIC`
  - `assets-reference/Images for website/Pepinot.HEIC`

Likely code/assets references:
- `public/assets/portraits/`
- `src/app/(marketing)/portraits/page.tsx`
- `src/components/portraits/SimplePortraitCaseStudies.tsx`
- `src/components/portraits/RemembranceSection.tsx`
- `src/components/portraits/SomethingSpecialSection.tsx`

Approval note:
- This is a required client/legal change, not just a design preference.

## 7. Update portrait package prices and payment-plan note

Problem:
- The portrait pricing screenshot crosses out:
  - `QAR 750`
  - `QAR 1,000`
- Handwritten replacement prices are:
  - `QAR 2000`
  - `QAR 3000`
- The screenshot also says: `Payment plans are available upon request`.

Solution:
- Change `A4 Graphite Sketch` starting price to `QAR 2000`.
- Change `A4 Colour` starting price to `QAR 3000`.
- Add a payment-plan note near the portrait pricing cards.
- Keep `A3 & Custom` as `Quote on request` unless client says otherwise.

Image references:
- Marked pricing screenshot: `assets-reference/pdf-analysis/all-images/07-obj30-1406x2500-DCTDecode.jpg`

Likely code references:
- `src/components/portraits/SimplePortraitSection.tsx`
- `src/components/portraits/ProcessNote.tsx`
- `src/components/portraits/PricingTierCard.tsx` if a note slot/style is needed.

Approval note:
- Need approval on price formatting: `QAR 2000` exactly as handwritten, or `QAR 2,000` for site readability.

## 8. Update life-coaching page hero and intro copy

Problem:
- The current education page hero says `Learning Through Connection`.
- The marked screenshot writes `coaching` over the hero/title area and crosses out `therapy quails`.
- In the body text, old learning/education/therapy terms need to become coaching language.
- The note `brilliance` appears near the intro, so the positive child-strengths concept should remain.

Solution:
- Change the page framing from education/learning to life coaching/coaching through connection.
- Remove `therapy quails` phrasing.
- Preserve the supportive copy about each child's strengths/brilliance, but rewrite it without education/healing/therapy claims.

Image references:
- Marked life-coaching hero/intro screenshot: `assets-reference/pdf-analysis/all-images/15-obj81-1406x2500-DCTDecode.jpg`

Likely code references:
- `src/app/(marketing)/education/page.tsx`
- `src/components/education/CredentialBlock.tsx`
- `src/components/education/ProgramsGrid.tsx`

Approval note:
- Need approval on exact page title: likely `Coaching Through Connection` or `Life Coaching Through Connection`.

## 9. Update life-coaching program grid copy and images

Problem:
- The program-grid screenshot says `Use my own images`.
- It also says: `Miss Claire works with schools and families to set goals and measure progress`.
- A botanical/program image is crossed out with `Take out this one`.
- Reading & Writing is marked to change `programme` to `coaching`.
- Moving Up is marked `Perfect`.

Solution:
- Replace generated/program images with supplied client images.
- Remove the crossed botanical image from the grid or replace it with a matching client-supplied image.
- Change programme/program copy to coaching copy.
- Add/retain a sentence that Miss Claire works with schools and families to set goals and measure progress.
- Preserve Moving Up content where possible, except for global brand/legal wording.

Image references:
- Marked program-grid screenshot 1: `assets-reference/pdf-analysis/all-images/16-obj88-1406x2500-DCTDecode.jpg`
- Marked program-grid screenshot 2: `assets-reference/pdf-analysis/all-images/17-obj95-1406x2500-DCTDecode.jpg`
- Possible supplied replacements:
  - `assets-reference/Images for website/School.heic`
  - `assets-reference/Images for website/IMG_7078.PNG`
  - `assets-reference/Images for website/IMG_7079.PNG`
  - `assets-reference/Images for website/IMG_6788.heic`

Likely code/assets references:
- `public/assets/education/`
- `src/components/education/ProgramsGrid.tsx`
- `src/app/(marketing)/education/page.tsx`

Approval note:
- Need approval whether to keep four program cards or remove the crossed botanical/art card entirely.

## 10. Update Miss Claire credentials copy

Problem:
- The `Meet Miss Claire` credential section has handwritten changes.
- `inclusive education` is crossed out and `success` is written nearby.
- Another line around professional support appears marked; exact replacement text is not fully readable from the PDF image.
- The legal-healing concern also affects this section because it contains professional/therapy-style wording.

Solution:
- Rewrite the credential section from inclusive-education framing to life-coaching/success-coaching framing.
- Remove or soften therapy/medical claims where they overlap with the legal concern.
- Keep factual credentials only if still appropriate and approved.
- Do not guess the unclear handwritten word; ask/confirm if exact wording is required.

Image references:
- Marked credentials screenshot: `assets-reference/pdf-analysis/all-images/18-obj100-1406x2500-DCTDecode.jpg`

Likely code references:
- `src/components/education/CredentialBlock.tsx`
- `src/components/about/BioSection.tsx`

Approval note:
- Need approval on whether Claire's formal education credentials should remain visible, since the client asked to remove mentions of education generally.

## 11. Update workshop page offer and legal wording

Problem:
- The workshop hero still says `HABIBI FOR HEALTH & GROWTH` and `Create. Connect. Heal.`
- The homepage card note says workshops should be framed as free workshops when purchasing a creative arts kit.
- Existing workshop copy includes reflection/breathing/self-expression language that may need legal-safe wording.

Solution:
- Remove `Health`, `Heal`, and healing-style claims from workshop page headings and metadata.
- Reframe workshops around creative arts kits, self-expression, balance, acceptance, and life coaching.
- Preserve workshop cards/layout unless the client approves a deeper content restructure.

Image references:
- Clean workshop hero extracted from PDF: `assets-reference/pdf-analysis/all-images/19-obj103-1338x693-FlateDecode.png`
- Workshop card extracted from PDF: `assets-reference/pdf-analysis/all-images/21-obj107-1051x1665-FlateDecode.png`
- Animal portrait workshop extracted from PDF: `assets-reference/pdf-analysis/all-images/22-obj112-1029x2353-FlateDecode.png`
- Homepage card workshop note: `assets-reference/pdf-analysis/all-images/04-obj19-1406x2500-DCTDecode.jpg`

Likely code references:
- `src/app/(marketing)/workshops/page.tsx`
- `src/components/workshops/WorkshopsSection.tsx`
- `public/assets/workshops/`

Approval note:
- Need approval whether workshops remain a standalone paid/service page or become a kit-purchase bonus/free-offer page.

## 12. Replace supplied product and merchandise images

Problem:
- Client supplied a folder of named replacement images.
- Some current web assets already look like converted/cropped versions of these files, but the source-of-truth folder should be used for final matching.

Solution:
- Use the named replacement images for matching product/merchandise visuals.
- Convert images to browser-safe JPG/PNG/WebP when needed, then update public assets and image references without changing shop logic.
- Keep existing layout/components; only replace image assets and product text where needed.

Image mapping to verify before implementation:
- `Sophie mug.jpg` -> Sophie mug image and/or shop mug product.
- `Sophie cushion.jpg` -> Sophie cushion image and/or home/cushion product.
- `Sophie Canvas.jpg` -> Sophie canvas case-study image.
- `Falcon tote bag.jpg` -> falcon tote/carry bag image and/or tote product.
- `Falcon iPhone.jpg` -> falcon phone case image.
- `Falcon drink.jpg` -> falcon water bottle/drink image.
- `Cat planner.jpg` -> planner/journal product image.
- `Card.jpg` -> greeting card product image.

Likely code/assets references:
- `public/assets/shop/`
- `public/assets/portraits/case-sophie-2.png`
- `public/assets/portraits/case-sophie-3.png`
- `public/assets/portraits/case-sophie-4.png`
- `public/assets/portraits/case-closestfriend-2.png`
- `public/assets/portraits/case-closestfriend-3.png`
- `public/assets/portraits/case-closestfriend-4.png`
- `src/db/seed.ts`
- `src/db/update-images.ts`
- `src/components/portraits/SomethingSpecialSection.tsx`

Approval note:
- Need approval whether shop product names/descriptions should also be changed to match these client image names, or image replacement only.

## 13. Replace supplied portrait images

Problem:
- Client supplied named portrait files that should match current portrait case studies.
- Several are HEIC files, which browsers generally cannot display directly and local tooling could not render in this sandbox.

Solution:
- Convert HEIC portrait references to JPG/PNG/WebP before using them on the site.
- Replace only portrait imagery and alt text where the supplied file name clearly matches the existing portrait/card name.
- Do not change portrait section layout or pricing/core component logic.

Image mapping to verify before implementation:
- `Henry` -> Henry portrait card.
- `Grisette.heic` -> Grisette portrait card.
- `Carlos.heic` -> Carlos remembrance card.
- `Leen.HEIC` -> Leen remembrance card.
- `Stevie.heic` -> Stevie remembrance card.
- `Black and white.JPG` -> Black & White portrait card.
- `Big boy.HEIC` -> likely additional portrait/reference image, exact target needs visual confirmation.
- `IMG_9173.HEIC` -> exact target needs visual confirmation.
- `Pepinot.HEIC` -> exact target needs visual confirmation.

Likely code/assets references:
- `public/assets/portraits/`
- `src/components/portraits/SimplePortraitCaseStudies.tsx`
- `src/components/portraits/RemembranceSection.tsx`
- `src/components/portraits/SomethingSpecialSection.tsx`

Approval note:
- Need approval for any file whose name does not clearly match a current card title.

## 14. Replace supplied life-coaching / workshop support images

Problem:
- Client supplied likely support images for the current education/life-coaching and workshop areas.
- Current site has generated/placeholder-style images in `public/assets/education/` and `public/assets/workshops/`.

Solution:
- Use the supplied named images where they match current section purpose.
- Keep sections and components stable; only update images and visible copy required by the client change.

Image mapping to verify before implementation:
- `School.heic` -> life-coaching/children page image, likely replacing education hero or school-related image.
- `IMG_7078.PNG` -> child sketch/reference image, likely workshop or programme support image.
- `IMG_7079.PNG` -> child sketch/reference image, likely workshop or programme support image.
- `IMG_6788.heic` -> exact target needs visual confirmation.

Likely code/assets references:
- `public/assets/education/`
- `public/assets/workshops/`
- `src/app/(marketing)/education/page.tsx`
- `src/components/education/ProgramsGrid.tsx`
- `src/components/workshops/WorkshopsSection.tsx`

Approval note:
- Need approval on whether the old education page becomes a life-coaching page with the same layout, or whether some education programme cards should be removed.

## 15. Final cross-check after approved implementation

Problem:
- The requested branding change can leave missed text in metadata, emails, alt text, footer, admin labels, sitemap, or generated seed content.

Solution:
- After implementation, run a full text scan for:
  - `Education`
  - `education`
  - `Healing`
  - `healing`
  - `Heal`
  - `heal`
  - `Habibi Healing`
  - `HABibi`
- Review browser-visible pages for broken images, distorted logos, or layout shifts.
- Run project validation after code changes.

Implementation boundary:
- Do not modify database schema, auth, booking, cart logic, admin workflows, or core components unless directly required for the client-visible text/image replacements.

## Resolved implementation decisions

1. Visible brand scope: old `HABibi/Habibi` wording was replaced with `Biolivier for Gifts` or shorter `Biolivier` labels where the layout needed a compact label.
2. Route scope: `/education` was kept as the existing route; visible labels and copy now say `Life Coaching`.
3. Legal scope: `healing/heal`, `therapy/therapeutic`, and `health` wording was removed or softened in source/public client-facing surfaces.
4. Product scope: supplied product images and matching product names/descriptions were updated.
5. HEIC handling: supplied HEIC/HEIF images were converted to browser-safe public assets before use.
