# EcoSpark for Kids · clickable prototype

Static site (no build step). Cloudflare Pages: framework preset None, build command empty, output folder `/`.

- Kid app: `/?start=kid`
- Parent zone: `/?start=parent`
- First launch: `/?start=launch`
- Admin (web): `/admin` (also `/?start=admin`)

Prototype settings (persona, states, open choices, proposals, reset) live in the floating button. Grown-up PIN: 1234. Grown-up code for build steps: 2580 (set in family setup, changed in Account). Deploys on every push to main.

19 Nov update (client feedback of 18 Nov, Batches 34 to 37): tab bar Garden · Shed · Scan · Builds · Learn; tap your name for Who's playing (switch player, Grown-ups and sign out); Tell Sprout in the header and on the camera; Next flower bubble without a number; "That's not right" gives the scan back; camera off goes to the parent's Camera screen; grown-up step locked until the grown-up code; +10 sparks at You made it and +10 more on approval; the parent's idea waits on the Garden; each Learn material opens its own path; bedtime goodbye; parent: terms and privacy pages in setup, grown-up code, edit or remove a child, a worry shows first, safety team page, bedtime, Account camera and code rows.

6 Dec update (client reviews of 29 Nov, Batches 38 to 40, validated by Dahaba): Kid header V3 (Me chip with Hannah's badge and sparks, "Need help?" pill that also reads the screen); Me sheet (who's playing, who can see); child first run once per child (FR1 to FR3); one Continue card, the first that applies (1 to 7); the weekly theme as a glowing robin (This week sheet); what happened to each item (asked after sending, and again next visit); approve in person with the grown-up code (AI1 to AI4); Try it now with Hannah's idea pinned (TI1 to TI3); grown-up code lockout after 5 tries (GB3d, parent push PZ2b); Forgot PIN (FP1 to FP4); one name per Learn step, "coming soon" for a missing step, "See tin can builds" filtered; Maya (10) sees the 9 to 12 words; "I feel sad or scared" goes to the safety team, not the parent. Parent: photo wording, screen time per child, Not this time with nothing picked, "Your idea is on its way". Admin: Materials, Unlocked by and age bands on builds, words per band, still image picked from the GIF, History and restore, Duplicate, In the pilot funnel, item suitability, theme states and child preview, split counts, urgent wellbeing report, one Settings page (age bands, scans, rewards, reports, photos, alerts, team).

8 Dec update (Batch 41, Alassane's review): Add a build picks the starting item from Materials (no photo); the finished build picture is uploaded or generated with AI in the app style (generate, check, generate again, use it); builds can have any number of steps, and the kid app's step bar follows the count.

9 Dec update (Batch 42, Ben's request): Watch it first plays the build preview with Sprout's lines (pause, then watch again); after a scan, "Watch [build] first" opens the preview in a sheet; Add a build has a Build preview field (the build's GIF).

The admin is a separate page (`admin.html`, `css/admin.css`, `js/admin-*.js`) built from the WIP page "Web — Admin" (Batches 28 to 33). Its settings button (bottom left) switches persona, first sign-in, empty lists, offline, load errors and session expiry. Build data comes from the Build It content (27 builds); step stills are in `assets/builds`. "Preview in the app" frames the real kid app (`index.html?embed=1`).

Built from the Figma files "EcoSpark — DS" and "EcoSpark • WIP" (Mobile — Kid app, Mobile — Parent zone). Sprout animation is generated from the Figma motion data (`css/sprout.css`).
