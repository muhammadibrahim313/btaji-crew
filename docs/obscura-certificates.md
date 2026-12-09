# OBSCURA results and certificate preparation

Routes:
- `/competitions/obscura`: overall awards, research write-up appreciation and searchable eligible teams/members.
- `/competitions/obscura/certificates/:participantId`: individual certificate page, currently coming soon.

Data lives in `src/data/obscuraRoster.json`. Permanent participant IDs use the submitted project ID plus member identifier. Do not change these IDs if a person's spelling or team name changes. `privateRank` is Kaggle rank; `awardPlace` is the judged overall award. In particular, private rank 5 receives the third-place award and private rank 3 receives participation. Each third-place teammate has a separate record and URL.

The eligibility roster contains 48 confirmed project matches and 64 registered members, not the entire Kaggle leaderboard. A missing personal name is null; do not publish a handle as a confirmed person's name. Source contacts, private email logs, source PDFs and certificate production files stay outside the repository. Update names only from approved source records or participant confirmation.

## Certificate publication is closed

`obscuraCertificatesReleased` is false. No OBSCURA certificate PDFs or JPGs have been copied into `public/` or source assets. Certificate pages render only a coming-soon message, with no preview/open/download links.

A frontend flag does NOT protect static files. Do not add PDFs, JPGs, ZIPs or combined bundles anywhere in the deployed public directory before the organizer authorizes release. Do not expose the local production folder through Vite's filesystem settings.

After final approval, publish individual files as `public/certificates/obscura/<participantId>.pdf` plus matching `.jpg` preview. Enable release only once the approved files and matching names are ready. Both files must be present in the build for the UI to offer access. Rebuild, run checks and verify the live deployment only after an explicitly requested push/publication. Do not alter StormCost files or permanent URLs.
