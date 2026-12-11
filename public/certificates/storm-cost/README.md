# Publishing StormCost certificates

StormCost has 42 individual certificates. Participant names, team ranks, and
permanent page IDs are maintained in `src/data/stormCost.ts`.

Approved PDFs and their JPG previews are stored in Vercel Blob under
`certificates/storm-cost/`. Do not add them to this directory. The website
preserves existing `/certificates/storm-cost/<filename>.pdf` and `.jpg` links.

See [certificate storage and releases](../../../docs/certificate-storage.md)
for upload, verification, manifest, and deployment steps.

Confirm each recipient's preferred name and keep the permanent `username`
unchanged. Render previews from approved PDFs in a local production folder:

```sh
bash scripts/render-certificate-previews.sh /path/to/approved-pdfs
```

Upload both files and update `src/data/certificateFiles.json` after verifying
them. A missing manifest entry must continue to show the unavailable state.
Check preview, open, download, and teammate links before sharing a release.
