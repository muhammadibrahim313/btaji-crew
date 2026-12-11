# OBSCURA certificates

Organizer-authorized release on 10 December 2026. The roster has 49 eligible teams and 65 registered people. This release contains 64 individual certificates: six achievement, one research write-up appreciation and 57 participation. The unnamed tungdeptrai07 recipient is excluded and has no PDF or JPG.

Routes:
- `/competitions/obscura`: overall awards and searchable team/member list.
- `/competitions/obscura/certificates/:participantId`: individual preview, open and PDF download actions.

Public data lives in `src/data/obscuraRoster.json`. Preserve permanent participant IDs when names change. `privateRank` is Kaggle rank; `awardPlace` is the judged award: private rank 5 receives third place, private rank 3 receives participation. Each third-place teammate has their own certificate.

Approved files are paired in Vercel Blob as `certificates/obscura/<participantId>.pdf` and `.jpg`. Downloads require both assets. The website preserves the original `/certificates/obscura/` URLs through a rewrite. See [certificate storage](certificate-storage.md) for uploads and release steps. Source contacts, private email logs, submitted reports, local production records and combined bundles stay outside this repository.

Swethan and D. Lidiya use names explicitly approved by the organizer. Nguyen Vo Duy Tuan's email resolves his report/leaderboard match. He is separate from tungdeptrai07.

Run `npm test`, `npm run build` and TypeScript checks after changes. Keep StormCost and all existing certificate URLs working.
