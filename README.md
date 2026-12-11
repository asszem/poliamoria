# Jealousy guide

Run `./run-local.sh` from the repository root, then open
<http://127.0.0.1:8000/>. The script requires Node.js and Python 3. It builds
the site into `dist/` and serves it on loopback. Run `node scripts/build.mjs`
after editing to refresh the output while the server is running.

The site uses Hungarian copy from the
[content specification](docs/specification/feltekenyseg-weboldal-tartalmi-specifikacio.md).
Edit the section fragments in `src/sections/` or the content records in
`src/data/`. The build generates the homepage at `dist/index.html` and puts
each topic in its own directory, such as `dist/exercises/index.html`.

## Release

GitHub Pages publishes `dist/` through the manually triggered Pages workflow.
Select GitHub Actions as the Pages source before the first deployment.

With GitHub CLI installed and authenticated, run `./deploy.sh` to dispatch
the workflow for the current branch, or `./deploy.sh <branch>` to select
another branch. The workflow deploys the version already pushed to GitHub.
Follow the run in the repository's Actions tab.

Before each publication, recheck the resource links and the audience, hours,
and contact channels for the support providers against their official pages.
Record the actual review date in the footer. The last review was
December 10, 2026. All public HTTPS links returned HTTP 200 on that date.

The Hungarian imprint in `src/sections/11-imprint.html` contains the contact
details approved by the site owner. The deployment workflow checks that the
imprint fragment exists before publishing.

## Guide flow and exercise suggestions

Run `node scripts/build.mjs` followed by `node tests/guide-build.test.mjs`
for the guide build regression checks.

`configuration/journey.json` sets the chapter order and labels for the menus,
homepage start link, and previous/next links. The build rejects duplicate or unknown
chapter IDs and empty labels. Keep existing section IDs stable for bookmarks.

`configuration/exercise-actions.json` pairs exercises with suggested next steps.
For text fields, provide one suggestion per field in the order defined in
`src/data/exercises.json`. For emotion choices, use the displayed emotion labels
as keys. The build checks that every answer field and emotion choice has a
suggestion. The exercise page builds and copies the plan locally in the browser,
using the last filled prompt per exercise and up to two selected emotions as
action priorities. Answers are transient.
