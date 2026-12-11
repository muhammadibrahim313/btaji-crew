# Certificate storage and completed releases

Certificate PDFs and JPG previews live in the public Vercel Blob store
`btaji-certificates` (`store_UAfwBCKVAcWE2TQH`), owned by the BTAJI website team.
They are no longer packaged into each website deployment.

`vercel.json` proxies `/certificates/:path*` to the matching Blob path before
the React Router fallback. Existing participant pages, PDF links, previews,
and same-origin download links stay unchanged. No Blob credential belongs in
browser code. `src/data/certificateFiles.json` lists the verified uploads;
StormCost checks this manifest before advertising an available certificate.

For a new certificate, upload both the approved PDF and JPG to the matching
Blob paths, verify their content and hashes, then update the manifest and the
relevant competition data. Do not overwrite an existing certificate casually:
published files use long cache lifetimes. A replacement requires a deliberate
cache/version migration.

## Release workflow

Automatic Git deployments are disabled with `git.deploymentEnabled: false`.
Commit and push individual logical changes as needed. These pushes do not
publish a website release. After completing a release, run `npm test` and
`npm run build`, verify the linked team/project with `vercel project inspect`,
then explicitly deploy the tested code with the Vercel CLI. Verify production
routes and certificate delivery after the release. Remove superseded
deployments after verification when no rollback history is wanted.

Migration backups, original asset hashes, upload verification, and deployment
cleanup records are saved locally outside this repository at
`/Users/pl/Documents/ChatGPT/OBSCURA/output/storage-migration-2026-12-11/`.
Git history also retains the original certificate files. Never commit `.env`
files or `.vercel` credentials.
