# SJS website review

The initial redesign review was November 24, 2026. The December 8 cutover review confirmed that production currently publishes `sjs-org` from `beta:/` and keeps `safejourneysanctum.org`. The launch runbook covers moving the reviewed Astro source into `sjs-org/main` and preserving the live branch for rollback. [Launch runbook](LAUNCH.md)

## November redesign and December cutover preparation

- Volunteering leads the homepage and the persistent desktop/tablet navigation. On small phones, the first homepage button and menu provide the same path. Organizers retain a direct homepage action; donations remain in the menu and footer.
- The team portrait replaces the dark outreach photo on the homepage. It keeps its full portrait proportions, so faces are not cropped to fit a landscape frame. The Cosmic recap adds daytime and nighttime sanctuary photos with responsive WebP sizes, lazy loading, captions and descriptive alt text.
- Humanizer reviewed all 17 content pages (14 page routes and three articles), plus shared navigation and copy. Most current page copy was already direct. Edits address the three articles, five dense FAQ answers, and the homepage. No content page was omitted. Original dates, names, links, attendance, service boundaries and training claims remain. Getter’s future-event sentence is explicitly historical.
- Contact has a visible email address next to its inquiry options.
- npm and SHA-pinned Actions now have weekly Dependabot checks. npm minor/patch version updates are grouped, security updates have a separate group, and major npm releases stay separate. Actions are grouped. No blanket major-version ignore or automatic merge is configured.
- Astro moves from 5 to 7.4.13 and the checker to 0.9.12. Tailwind 3 remains through the existing PostCSS pipeline; the obsolete Astro Tailwind integration is removed. Node 24 is declared for local/CI consistency. Compatible transitive updates accompany the upgrade.
- The initial locked install reported 27 dependency vulnerabilities (two critical). The updated install/audit reports zero. Counts describe the installed dependency graph, not proof that the public static site was exploitable. GitHub Pages serves generated files, while build tools still process repository content and images.
- The production sitemap lists canonical content pages and excludes legacy redirects. Production robots.txt advertises it; staging continues to expose page-level noindex and does not advertise a sitemap.
- CI tests both root and `/sjs-staging/` URLs. `sjs-org` builds production last, and `sjs-staging` builds staging last. A production release requires an approved manual dispatch on `main`.

## Dependabot and repository settings

The staging configuration monitors npm and GitHub Actions on Mondays at 09:00 America/Chicago. Version PR limits are five for npm and three for Actions, with separate GitHub limits for security PRs. Staging npm and Actions update jobs ran on December 7, 2026.

Verify that `sjs-org` has the dependency graph, Dependabot alerts and security updates enabled after the migration. Require `Website release gate` on its `main` branch before merging. Verify that update jobs run and their PRs reach the release gate after cutover.

Sources: [Dependabot options](https://docs.github.com/en/code-security/reference/supply-chain-security/dependabot-options-reference), [Astro 6 migration](https://docs.astro.build/en/guides/upgrade-to/v6/), [Astro 7 migration](https://docs.astro.build/en/guides/upgrade-to/v7/).

## Photo review

The owner approved public use of the Cosmic Kinection and Nocturnal Valley photos, including identifiable people and required credits, during this review. Keep a record of that approval with the media sources.

The shared Cosmic Kinection album includes a team portrait for recruiting, a daylight interior that shows how the space is set up, and photos of the lit tent for the event recap. The earlier check found no GPS EXIF tags in the raw Cosmic files.

The new selection uses existing repository files, so the website does not depend on Google Photos sharing links. The album also has broader festival scenes and resting attendees. Those add less to the volunteer journey; keep the public gallery focused on the team and the space. Album contributor names do not by themselves establish photographer credit.

Drive search found `Cosmic Kinection 2026` and its `CK 2026 Media` subfolder, but returned no accessible files inside the media folder. No Nocturnal Valley photos were returned by the event-name image search or the event operations folder listing. No guest logs or volunteer response sheets were read. The owner confirmed that no Nocturnal Valley album link is available, so this update uses the approved Cosmic Kinection images.

For a later addition, choose a Nocturnal exterior with legible SJS signage and one approved team/setup image. A short recap should give confirmed dates, location, actual coverage and what volunteers learned. Do not infer coverage or attendance from album dates. Keep the Cosmic service dates at June 4 through the morning of June 7 even though the album includes June 8 uploads.

## Remaining opportunities

| Priority | Work | Reason |
| --- | --- | --- |
| Completed | Published age 21+, typical six-to-eight-hour shifts, a two-hour structured training course and HTA application review committee follow-up | Gives applicants the confirmed commitment and follow-up owner |
| Before launch | Confirm donation steps on HTA and check a receipt with the donation owner | Both CTAs lead to the HTA homepage, which showed no giving link or instructions in this review |
| Before launch | Review resource, testing and escalation copy with the service lead | Editorial review does not validate operational or clinical protocols |
| Before launch | Check the legacy routes, Atom feed, article images, and custom 404 on Pages | The production sitemap and feed establish the public routes and compatibility paths to verify |
| Before launch | Recheck current event dates, inbox delivery, photo credits and training availability | Avoids stale launch content or broken follow-up |
| Later | Consolidate overlapping About/Model/Why SJS and Impact/News pages if usage supports it | Fewer destinations may be easier to maintain; current routes remain available |
| Later | Add a short Nocturnal Valley recap and selected photos | Brings the field notes beyond June without inventing impact numbers |
| Later | Add a direct HTA donation URL and confirmed public social accounts | Removes extra steps once the destinations are approved |
| Later | Consider Tailwind 4 separately | It is not needed to validate this design; it changes the CSS toolchain |

## Validation record

The November redesign passed `SITE_DEPLOYMENT=production npm run test:ci` with 40 Chromium checks per build and zero type-check findings. Both builds validated 17 content pages and three article redirects. The npm audit after the dependency update reported zero vulnerabilities. The live staging revision `0d8c13b45006990c7435d00908b0f376c3bee0c0` passed the release gate and deployed on December 3, 2026. Record fresh results for the migration SHA before cutover. [Staging CI run](https://github.com/HeartlandTranspersonalAlliance/sjs-staging/actions/runs/47216396280)

The upgrade uses Astro 7.4.13, updates its type checker and Node types, and removes the incompatible `@astrojs/tailwind` integration. Tailwind 3 continues through the existing PostCSS configuration. Node 24 matches CI. No production server adapter or dynamic runtime was added.

The current HTA volunteer form was opened and its SJS description checked without submitting data. No production deploy, DNS change, application, email or donation was made during validation. Follow `LAUNCH.md` for the migration. Keep the exact tested commit as the release candidate; a later content or dependency change requires relevant checks again.
