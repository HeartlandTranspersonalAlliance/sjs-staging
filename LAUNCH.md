# SJS validation and launch

Copy the approved Astro source from `HeartlandTranspersonalAlliance/sjs-staging` into `HeartlandTranspersonalAlliance/sjs-org` to replace Minimal Mistakes. Keep the custom domain and HTTPS in `sjs-org`. [Public staging preview](https://heartlandtranspersonalalliance.github.io/sjs-staging/) · [Live production site](https://safejourneysanctum.org/)

On December 8, 2026, GitHub Pages reported the live production source as `sjs-org` branch `beta`, path `/`, with HTTPS enforced. The last successful deployment and the `beta` tip both pointed to `bfddf745009fcc8c930942c0b72a28130a412d53`. The separate `main` branch pointed to `42ac74dc2a1507820f40ff7367c877672459904a` and had no required checks. The production `github-pages` environment permits `beta` and `main`. Recheck and record these settings and refs before the migration PR. [Production Pages settings](https://api.github.com/repos/HeartlandTranspersonalAlliance/sjs-org/pages) · [Latest branch build](https://api.github.com/repos/HeartlandTranspersonalAlliance/sjs-org/pages/builds/latest)

## Validate the release candidate

Use Node 24 (at least 24.13.0), matching CI.

```sh
npm ci
npm audit
npm run test:ci
```

The default sequence tests the production root build, then the staging subpath build. The final `dist` is the tested staging artifact. To rehearse the production release, run:

```sh
SITE_DEPLOYMENT=production npm run test:ci
```

This tests staging first and production last, leaving the tested root-path artifact in `dist`. Both sequences run type checking, link/anchor/image/metadata/sitemap validation, Chromium accessibility checks on every content page, keyboard navigation, the volunteer journey, JavaScript-disabled navigation, 320px/900px/1200px/1201px widths and a 1280×320 viewport. The web server uses `--ignore-lock` to remain in the foreground under Astro 7.

Use these commands to check or preview one target locally.

- `npm run build && npm run validate` for the custom-domain build.
- `npm run build:staging` for the `/sjs-staging/` build, including validation and removal of the generated CNAME.
- `npm run preview -- --ignore-lock --host 127.0.0.1 --port 4321` for the root-path preview after a production build.
- `npm run preview -- --ignore-lock --host 127.0.0.1 --port 4321 --base /sjs-staging/` for the subpath preview after a staging build.

Staging content pages have `noindex, follow`, and the staging build removes `dist/CNAME`. The production build keeps root paths, indexable content pages, the configured production canonical origin and a `robots.txt` that advertises the root sitemap.

## Finish before launch

- [ ] Review the homepage, volunteer flow, organizer information and gallery with the SJS owner.
- [x] Publish the confirmed volunteer details on `/volunteer/` and the FAQ, including age 21 or older, typical six-to-eight-hour shifts, a two-hour structured training course, and follow-up by HTA’s application review committee.
- [ ] Have the HTA application owner verify delivery and expected follow-up through an authorized test. The public volunteer form opens successfully.
- [ ] Have the inbox owner verify that `info@safejourneysanctum.org` receives general and partnership inquiries and confirm who monitors it.
- [ ] Have the HTA donation owner confirm the one-time and monthly giving URL, SJS designation, and receipt steps. The preview directs donors to the SJS inbox for giving instructions and links to HTA for organization information.
- [ ] Have the service lead review testing, consent, privacy, emergency-escalation and resource information. Confirm external resource destinations and current availability.
- [ ] Confirm upcoming dates or keep the explicit “No upcoming dates are confirmed” notice.
- [ ] Record photo permission and photographer credits for the selected Cosmic images.
- [ ] Verify the routes in the [legacy URL checks](#legacy-url-checks) against both builds and the live preview. Have the owner confirm any additional campaign or download links from outside the old site.
- [ ] Check public preview on an actual phone and keyboard, including reduced motion, menu scrolling, menu focus/Escape behavior, direct URLs, internal navigation and photo crops. Review the Chromium accessibility evidence; include a Safari/Firefox spot check before launch.
- [ ] Verify Dependabot alerts and security updates in repository settings. Staging npm and Actions update jobs ran successfully on December 7, 2026. Check that the production configuration works after copying the source.
- [ ] Run the complete validation sequence on the final commit. Record its SHA, audit result, CI URL and the owner’s release decision. Complete the application, inbox, donation, service and photo checks before changing Pages settings.

## Legacy URL checks

- Keep `/`, `/about/`, `/model/`, `/faq/`, `/volunteer/`, `/news/`, `/contact/` and `/events/`. Test `/getter/` and `/welcome-to-safe-journey-sanctum/` with JavaScript disabled. Static Pages serves the aliases as HTML refresh pages with fallback links to the canonical articles. The unlisted 2050 draft paths returned 404 on production.
- Verify `/why-sjs/` lands on `/organizers/#services` and `/impact/` lands on `/news/#event-recaps` with JavaScript disabled. The aliases have fallback links and are excluded from the sitemap.
- Serve Atom at `/feed.xml` and retain the existing absolute entry IDs for Getter and the welcome article. Keep the news pages as canonical entry links and use the updated article content. [Legacy sitemap](https://safejourneysanctum.org/sitemap.xml) · [Legacy Atom feed](https://safejourneysanctum.org/feed.xml)
- Check the legacy image URLs used by the old site and feed. Under `/assets/images/`, verify `sjslogo.png`, `petition-banner.jpg`, `abstract-home.png`, `blog/getter-group.jpg`, `blog/dale-patrick.jpg` and the three `blog/getter-poster` variants.
- Test an unknown URL on public Pages. It should return HTTP 404 and offer links to recover. Verify the custom page and legacy article aliases are absent from the canonical sitemap.

## Update the staging preview

Open a PR to `sjs-staging/main` and wait for `Website release gate`. A push to staging main starts the validated Pages deployment. Check the public homepage, volunteer application destination, organizer page, contact actions, donation destination, resources, gallery, feed, article aliases and custom 404. Preserve the staging `github-pages` environment’s main-only protection.

The workflow maps the full staging and production repository names to their respective artifacts and fails for an unconfigured repository. Both repositories validate pull requests and pushes to main. Production publishes from an approved manual dispatch on main.

## Replace Minimal Mistakes in sjs-org

1. Record the production Pages settings, latest successful release SHA, `beta` and `main` SHAs, environment and branch rules, and current DNS. Keep the verified Jekyll `beta:/` source available through the rollback window. If the live configuration has changed, reconcile the plan before continuing.
2. In an isolated `sjs-org` branch off `main`, replace the Jekyll source with the approved Astro source. Copy the tracked site source, public assets, configs, manifests, validation scripts, browser tests, Dependabot config and Actions workflow. Remove obsolete Jekyll source from the migration branch. Keep repository history and `beta` intact.
3. Open a migration PR against `sjs-org/main`. Inspect the replacement diff, and run `SITE_DEPLOYMENT=production npm run test:ci` in the migration checkout to inspect its root-path artifact locally. After GitHub reports `Website release gate` on the PR, require the check in production branch protection before merging. Keep both `main` and `beta` permitted in the production `github-pages` environment through cutover and rollback.
4. Merge the approved PR while `beta:/` still serves production. Wait for the merged main SHA to pass `Website release gate`. Confirm that exact full SHA as the release candidate.
5. During the release window, switch production Pages from branch publishing to GitHub Actions. Keep the repository custom domain at `safejourneysanctum.org`, HTTPS enforced and existing DNS, including verification and mail records. In `sjs-org`, run **Website CI** manually on `main` and enter the approved full SHA in `release_sha`. The run validates and uploads the production artifact, then checks that `main` still points at the approved commit before deploying.
6. Wait for Pages to report a successful deployment for the approved SHA. Smoke-test the live apex, `www` redirect, homepage, volunteer, organizer, contact, donation, resources, gallery and [legacy URLs](#legacy-url-checks). Confirm HTTPS, root asset paths, production canonicals, indexable content pages and the production robots/sitemap. Record the deployment run and smoke-test result.
7. Submit the production sitemap to Search Console if the organization uses it. Watch application and inbox delivery and broken URLs after release. Keep staging on its preview URL with noindex.

See GitHub’s Pages guides for the settings and publishing options. [Custom-domain management](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) · [Publishing with a custom Actions workflow](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)

## Rollback

If deployment fails or a release-critical route, action, or indexing check fails, cancel pending production deployment runs and restore production Pages to **Deploy from a branch → `beta` → `/ (root)`**. Confirm `beta` still points to the captured live release SHA before switching. Preserve the custom domain, HTTPS and DNS. Wait for the successful branch build, then verify the public homepage, volunteer/contact routes, article URLs and feed. Record the restored build SHA and result. Fix or revert the Astro changes on `main` through a separate PR before another cutover attempt.

## Content constraints

- Keep “nonordinary states” intentionally undefined.
- Use “We prioritize no touch whenever possible.” as the published policy wording.
- Fentanyl reagent testing is an active additional service.
- HTA handles donations for SJS. Confirm the one-time and monthly giving options and the direct destination with HTA before launch.
- Groups, organizations and communities can request Narcan and opioid overdose response, CPR or peer support training. Describe the training by topic.
- Integration circles accept inquiries about availability.
- Cosmic Kinection coverage was 24/7 from June 4 through the morning of June 7, 2026, in Astral Valley. Album upload dates do not extend those service hours.
